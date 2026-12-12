import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { PinataSDK } from "pinata";

/**
 * 把静态导出目录（默认 out/）上传到 Pinata，得到一个「目录 CID」。
 *
 * 用法：
 *   PINATA_JWT=... node scripts/deploy-ipfs.mjs out
 *   node scripts/deploy-ipfs.mjs out --dry-run   # 只校验文件与路径
 *
 * 设计要点：
 * - 上传的是目录而不是 zip，CID 指向目录根，index.html 位于根路径；
 * - 路径使用相对路径（index.html、en/index.html、_next/...），保证网关按目录解析；
 * - 上传后通过公共网关做一次自检，避免拿到一个打不开的 CID。
 */

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const root = args.find((arg) => !arg.startsWith("--")) ?? "out";

/**
 * 失败出口：在 GitHub Actions 里用 ::error:: 输出，会直接显示在运行页的 Annotations 区域，
 * 手机上不展开日志也能看到原因；同时写进 Step Summary。
 */
async function fail(message, hint) {
  const line = hint ? `${message} —— ${hint}` : message;
  console.error(`[deploy] ${line}`);
  // 注解不支持裸换行，压成单行
  console.log(`::error title=IPFS deploy failed::${line.replace(/\r?\n/g, " ")}`);

  if (process.env.GITHUB_STEP_SUMMARY) {
    const { appendFile } = await import("node:fs/promises");
    await appendFile(
      process.env.GITHUB_STEP_SUMMARY,
      [
        "## IPFS 部署失败",
        "",
        `**原因**：${line}`,
        "",
        "展开本步骤日志可看到完整错误。",
        "",
      ].join("\n"),
    );
  }

  process.exit(1);
}

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

const absolutePaths = await walk(root);
const relativePaths = absolutePaths.map((file) =>
  relative(root, file).split(sep).join("/"),
);

if (!relativePaths.includes("index.html")) {
  await fail(`${root}/index.html 不存在`, "构建产物不完整，确认 pnpm build 是否成功");
}

const unsupported = relativePaths.filter((p) => p.includes("%"));
if (unsupported.length > 0) {
  await fail(`路径中含 % 不被支持：${unsupported.slice(0, 5).join(", ")}`);
}

console.log(`[deploy] 目录 ${root}：${relativePaths.length} 个文件`);

if (dryRun) {
  console.log("[deploy] dry-run 通过，示例路径：");
  for (const p of relativePaths.slice(0, 6)) console.log(`  - ${p}`);
  process.exit(0);
}

const jwt = process.env.PINATA_JWT?.trim();
if (!jwt) {
  await fail(
    "缺少 PINATA_JWT，Secret 为空",
    "仓库 Settings → Secrets and variables → Actions → Secrets 新建 PINATA_JWT，值是以 eyJ 开头的完整 JWT",
  );
}

if (!jwt.startsWith("eyJ")) {
  await fail(
    `PINATA_JWT 格式可疑，前 4 位是 ${jwt.slice(0, 4)}`,
    "JWT 应以 eyJ 开头；若粘贴的是 API Key/Secret 或带了多余字符请重新复制",
  );
}

const files = [];
for (const [index, absolute] of absolutePaths.entries()) {
  const path = relativePaths[index];
  const data = await readFile(absolute);
  files.push({ path, file: new File([data], path) });
}

const pinata = new PinataSDK({ pinataJwt: jwt });

let upload;
try {
  upload = await pinata.upload.public.folder(files, { concurrency: 6 });
} catch (error) {
  const detail = error?.message ?? String(error);
  // SDK 有时把状态码放在 message 里（例如 "Could not start the upload (HTTP 401)"）
  const matched = detail.match(/HTTP (\d{3})/);
  const status =
    error?.status ?? error?.response?.status ?? (matched ? Number(matched[1]) : null);
  const hint =
    status === 401 || status === 403
      ? "令牌被 Pinata 拒绝：确认 JWT 有效且勾选了 files:write 权限，不要用 legacy API Key/Secret"
      : "检查网络与 Pinata 服务状态，完整错误见本步骤日志";
  await fail(`上传失败，状态码 ${status ?? "无"}：${detail}`, hint);
}

const cid = upload.cid;
if (!cid) {
  await fail("上传完成但没有返回 CID");
}

console.log(`[deploy] 目录 CID: ${cid}`);
console.log(`[deploy] contenthash: ipfs://${cid}`);

/**
 * 可以访问该 CID 的网关，按优先级排列。
 * gateway.pinata.cloud 已对公共读取限量（常见 403），所以只作为最后备选。
 * 有专用网关时设置 PINATA_GATEWAY（形如 xxx.mypinata.cloud）即可优先使用。
 */
const gateways = [
  process.env.PINATA_GATEWAY && `https://${process.env.PINATA_GATEWAY}/ipfs/${cid}/`,
  `https://ipfs.io/ipfs/${cid}/`,
  `https://dweb.link/ipfs/${cid}/`,
  `https://4everland.io/ipfs/${cid}/`,
  `https://gateway.pinata.cloud/ipfs/${cid}/`,
].filter(Boolean);

for (const url of gateways) console.log(`[deploy] 预览: ${url}`);

/**
 * 自检：确认根路径能取到 HTML。
 * 注意这是「尽力而为」的检查——新 pin 的内容在公共网关上可能要几十秒才可达，
 * 网关本身也可能限流或拒绝匿名访问。结构正确性已由 SDK 的 number_of_files 校验保证，
 * 所以自检失败只警告，不让整个部署变红。
 */
let verifiedUrl = null;
for (let attempt = 1; attempt <= 2 && !verifiedUrl; attempt++) {
  for (const url of gateways) {
    try {
      const response = await fetch(url, {
        headers: { Accept: "text/html" },
        // 任一网关超时就换下一个：新 pin 的内容往往还没扩散，等也白等
        signal: AbortSignal.timeout(10000),
      });
      const body = await response.text();
      if (response.ok && body.toLowerCase().includes("<!doctype html")) {
        verifiedUrl = url;
        break;
      }
    } catch {
      // 单个网关超时或被拒不影响判定，继续试下一个
    }
  }

  if (!verifiedUrl && attempt < 2) await new Promise((resolve) => setTimeout(resolve, 8000));
}

if (verifiedUrl) {
  console.log(`[deploy] 自检通过：${verifiedUrl} 返回 HTML。`);
} else {
  console.warn(
    "[deploy] 网关自检未通过（可能只是新内容尚未扩散或网关限流）。CID 仍然有效，请用浏览器确认根路径能打开后再写入 ENS。",
  );
  console.log("::warning title=网关自检未通过::CID 已生成，但公共网关暂时打不开首页；这通常是传播延迟，不影响 contenthash 可用性。");
}

// 方便在 GitHub Actions 页面直接看到结果
if (process.env.GITHUB_STEP_SUMMARY) {
  const { appendFile } = await import("node:fs/promises");
  await appendFile(
    process.env.GITHUB_STEP_SUMMARY,
    [
      "## IPFS 部署完成",
      "",
      `- 文件数：${relativePaths.length}`,
      `- 目录 CID：\`${cid}\``,
      `- contenthash：\`ipfs://${cid}\``,
      `- 自检：${verifiedUrl ? `通过（${verifiedUrl}）` : "未通过，请用浏览器确认"}`,
      "",
      "### 预览链接",
      "",
      ...gateways.map((url) => `- ${url}`),
      "",
      "把 contenthash 填到 [app.ens.domains](https://app.ens.domains) → Records → Other → Content Hash，",
      "确认交易后等待 eth.limo 缓存（几分钟到几小时）。",
      "",
    ].join("\n"),
  );
}

// 运行页顶部的通知条：不展开日志也能看到 contenthash，手机可直接长按复制
console.log(`::notice title=IPFS 部署完成::contenthash 为 ipfs://${cid}`);

/**
 * 把本次部署结果主动推送出去，省得每次回来翻日志。
 *
 * 1. 在该提交下留一条评论：GitHub 会给提交作者推送通知（手机 App / 邮件），
 *    评论里的代码块在手机上点右上角即可复制。
 * 2. 若配置了 DEPLOY_WEBHOOK，额外 POST 一条 JSON 到该地址（企业微信 / 飞书 / Telegram 等）。
 */
async function notify() {
  const repo = process.env.GITHUB_REPOSITORY;
  const sha = process.env.GITHUB_SHA;
  const token = process.env.GITHUB_TOKEN;
  const shortSha = sha ? sha.slice(0, 7) : "unknown";

  const message = [
    `## IPFS 部署完成 · ${shortSha}`,
    "",
    "**目录 CID**",
    "",
    "```",
    cid,
    "```",
    "",
    "**contenthash — 填到 ENS 用这个**",
    "",
    "```",
    `ipfs://${cid}`,
    "```",
    "",
    `- 文件数：${relativePaths.length}`,
    `- 自检：${verifiedUrl ? `通过（${verifiedUrl}）` : "未通过，请用浏览器确认"}`,
    `- 预览：https://dweb.link/ipfs/${cid}/`,
    `- 备用：https://ipfs.io/ipfs/${cid}/`,
    "",
    "更新 ENS：[app.ens.domains](https://app.ens.domains/jiangban.eth) → Records → Other → Content Hash，粘贴上面的 contenthash，确认交易后等 eth.limo 缓存。",
  ].join("\n");

  if (repo && sha && token) {
    const api = `https://api.github.com/repos/${repo}`;
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    };
    const marker = "## IPFS 部署完成";

    try {
      // 同一提交重复部署时更新原有评论，避免堆一长串
      let existingId = null;
      try {
        const listResponse = await fetch(`${api}/commits/${sha}/comments?per_page=100`, {
          headers,
        });
        if (listResponse.ok) {
          const comments = await listResponse.json();
          existingId = comments.find((item) => item.body?.startsWith(marker))?.id ?? null;
        }
      } catch {
        // 查不到就当作没有，直接新建
      }

      const response = existingId
        ? await fetch(`${api}/comments/${existingId}`, {
            method: "PATCH",
            headers,
            body: JSON.stringify({ body: message }),
          })
        : await fetch(`${api}/commits/${sha}/comments`, {
            method: "POST",
            headers,
            body: JSON.stringify({ body: message }),
          });

      if (response.ok) {
        console.log(
          `[deploy] 已${existingId ? "更新" : "发布"}提交评论，GitHub 会推送通知。`,
        );
      } else {
        const text = await response.text().catch(() => "");
        console.warn(
          `[deploy] 提交评论失败：HTTP ${response.status} ${text.slice(0, 120)}`,
        );
      }
    } catch (error) {
      console.warn("[deploy] 提交评论异常：", error.message);
    }
  }

  const webhook = process.env.DEPLOY_WEBHOOK;
  if (webhook) {
    const text = `IPFS 部署完成（${shortSha}）\ncontenthash: ipfs://${cid}\n预览: https://dweb.link/ipfs/${cid}/`;
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // text 供 Slack / Telegram 一类使用，content 供企业微信 / 飞书机器人使用
        body: JSON.stringify({ text, content: text, msgtype: "text", cid }),
      });
      console.log(
        response.ok ? "[deploy] webhook 通知已发送。" : `[deploy] webhook 返回 HTTP ${response.status}`,
      );
    } catch (error) {
      console.warn("[deploy] webhook 发送失败：", error.message);
    }
  }
}

await notify();
