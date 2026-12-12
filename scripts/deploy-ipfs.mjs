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
  console.error(`[deploy] ${root}/index.html 不存在，请先执行构建（pnpm build）。`);
  process.exit(1);
}

const unsupported = relativePaths.filter((p) => p.includes("%"));
if (unsupported.length > 0) {
  console.error("[deploy] Pinata 暂不支持包含 % 的路径：", unsupported.slice(0, 5));
  process.exit(1);
}

console.log(`[deploy] 目录 ${root}：${relativePaths.length} 个文件`);

if (dryRun) {
  console.log("[deploy] dry-run 通过，示例路径：");
  for (const p of relativePaths.slice(0, 6)) console.log(`  - ${p}`);
  process.exit(0);
}

const jwt = process.env.PINATA_JWT;
if (!jwt) {
  console.error(
    "[deploy] 缺少 PINATA_JWT。请在 https://app.pinata.cloud/developers/api-keys 创建 JWT，并设置为环境变量或仓库 Secret。",
  );
  process.exit(1);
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
  console.error("[deploy] 上传失败：", error?.message ?? String(error));
  if (error?.status === 401 || error?.status === 403) {
    console.error("[deploy] 令牌被拒绝，请检查 PINATA_JWT 是否有效、是否有 files:write 权限。");
  }
  process.exit(1);
}

const cid = upload.cid;
if (!cid) {
  console.error("[deploy] 上传完成但没有返回 CID。");
  process.exit(1);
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
    console.error(
      `[deploy] 自检失败：HTTP ${response.status}，可能目录结构不符合预期（index.html 不在根路径）。`,
    );
    process.exit(1);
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
