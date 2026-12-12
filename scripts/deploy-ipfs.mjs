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
console.log(`[deploy] 网关预览: https://gateway.pinata.cloud/ipfs/${cid}/`);

// 自检：确认根路径能取到 HTML，避免把结构错误的 CID 写进 ENS
try {
  const response = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}/`, {
    headers: { Accept: "text/html" },
  });
  const body = await response.text();
  if (!response.ok || !body.toLowerCase().includes("<!doctype html")) {
    await fail(
      `自检失败：网关返回 HTTP ${response.status}`,
      "index.html 可能不在 CID 根路径，此 CID 不要写入 ENS",
    );
  }
  console.log("[deploy] 自检通过：根路径返回 HTML。");
} catch (error) {
  console.warn("[deploy] 自检跳过（网关不可达）：", error.message);
}

// 方便在 GitHub Actions 页面直接看到结果
if (process.env.GITHUB_STEP_SUMMARY) {
  const { appendFile } = await import("node:fs/promises");
  await appendFile(
    process.env.GITHUB_STEP_SUMMARY,
    [
      "## IPFS 部署完成",
      "",
      `- 目录 CID：\`${cid}\``,
      `- contenthash：\`ipfs://${cid}\``,
      `- 预览：https://gateway.pinata.cloud/ipfs/${cid}/`,
      "",
      "把 contenthash 填到 [app.ens.domains](https://app.ens.domains) → Records → Other → Content Hash，",
      "确认交易后等待 eth.limo 缓存（几分钟到几小时）。",
      "",
    ].join("\n"),
  );
}
