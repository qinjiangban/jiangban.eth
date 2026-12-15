# Web3 Decentralized Personal Linktree

这是一个极简、现代化的 Web3 个人主页模板，旨在帮助开发者和创作者建立自己的去中心化数字身份。该项目采用了类似 Link3 的 UI 风格，并且从底层架构上完全适配去中心化存储和解析网络。

本项目不需要后端服务器，不需要数据库，可以作为纯静态文件永久托管在 IPFS 或 Arweave 上，并通过 ENS（以太坊域名系统）进行解析访问。

## 🌟 核心特性

- **纯静态架构**：基于 Next.js 静态导出（Static Export），零服务器依赖。
- **Web3 原生**：天生支持部署至 IPFS/Filecoin/Arweave 等去中心化存储网络。
- **ENS 友好**：完美配合 `.eth` 域名及 ENS 官方的 `.limo`  Web2 网关。
- **现代化 UI**：采用 Tailwind CSS 构建，提供流畅的动画、渐变背景和极简的卡片式设计。
- **开箱即用**：预置了多款 Web2 和 Web3 常见社交平台的图标映射，支持二维码弹窗展示（如微信）。

## 🏗️ 技术栈

- **框架**: Next.js (App Router), React
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **图标**: 自定义本地 SVG/Image（支持任意自定义图标）

## 🚀 本地开发

首先，安装依赖：

```bash
pnpm install
# 或者
npm install
# 或者
yarn install
```

然后，启动本地开发服务器：

```bash
pnpm dev
# 或者
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 即可查看结果。中文页位于 `/`，英文页位于 `/en`。

构建静态站点：

```bash
pnpm build
# 产物输出到 out/ 目录
```

预览构建产物（纯静态导出，不使用 `next start`，需要任意静态文件服务器）：

```bash
pnpm start
# 等价于 npx --yes serve@latest out，默认监听 http://localhost:3000
```

> 本项目配置了 `output: 'export'`，产物是纯静态文件，`next start` 不适用（会直接报错退出）。
> `pnpm start` 通过 `serve` 预览 `out/` 目录；首次运行会按提示下载 `serve`，之后走 npx 缓存。
> 也可以用任何其他静态服务器，例如 `npx http-server out` 或 `python -m http.server`（需切到 out 目录）。

> 提示：部分受限沙箱环境无法为构建 worker 创建子进程（`spawn EPERM`）。此时可用 `NEXT_SKIP_TYPECHECK=1 NEXT_BUILD_WORKER_THREADS=1 pnpm build` 跳过构建期类型检查并改用 worker 线程，再单独执行 `pnpm exec tsc --noEmit` 校验类型；正常 CI / 本地环境无需设置这两个变量。

## 🌐 中英双语（中文优先）

- **中文为默认语言**，位于根路径 `/`，输出 `<html lang="zh-CN">`。
- **英文翻译**位于 `/en` 前缀下，输出 `<html lang="en">`。
- 顶部导航栏右侧提供中英切换按钮，切换时保持当前页面（例如 `/experience` ↔ `/en/experience`），并输出 `hrefLang` 提示。
- 采用「每种语言独立静态 URL」的方案（而不是同一 URL 用客户端替换文案）：每个页面在构建期完整渲染中文或英文 HTML，并配合 canonical、hreflang、Open Graph、`sitemap.xml` 与 JSON-LD 结构化数据，兼顾 SEO 与 AEO（AI 搜索引擎 / Agent 抓取）。
- 站点额外生成 `/sitemap.xml`、`/robots.txt`（显式放行主流 AI 爬虫）；`/llms.txt`、`/agent.json` 中同时声明中英文入口。
- 专有名词（`Jiangban Qin`、`jiangban.eth` 等）与外部媒体链接在任何语言下都保持不变，仅界面与正文文案做翻译。

### 文案与翻译文件

| 位置 | 说明 |
| --- | --- |
| `src/lib/i18n/config.ts` | 语言类型、URL 前缀、`localizePath`、hreflang 配置 |
| `src/lib/i18n/messages.ts` | 导航、页头等全站通用文案 |
| `src/lib/i18n/metadata.ts` | 每个页面的中英文 title / description、canonical 与 hreflang |
| `src/lib/i18n/content/*.ts` | 各页面的双语正文内容 |
| `src/lib/i18n/content/types.ts` | `LocalizedText` / `LocalizedList` / `pick` 等双语工具类型 |
| `src/app/(zh)`、`src/app/(en)` | 中英文两棵路由树，各自拥有根布局与 `<html lang>` |

## 🛠️ 定制您的专属主页

本模板被设计为极易修改：

1. **修改个人信息**: 编辑 `src/components/home/Profile.tsx`，替换您的名称、头衔和简介。
2. **替换头像**: 将您的头像图片命名为 `avatar.png` (或修改扩展名)，并放置在 `public/` 目录下。
3. **更新社交链接**: 编辑 `src/components/home/SocialLogo.tsx` 和 `src/components/home/SocialLinks.tsx` 中的 `links` 数组，更新为您自己的链接和图标。
4. **自定义图标**: 您可以将任何社交平台的 Logo 存放在 `public/logo/` 目录下，并在组件中通过 `Image` 组件引入。
5. **修改主题色**: 在 `src/app/globals.css` 中修改 `--color-brand` 和背景渐变颜色。
6. **修改双语文案**: 中文 / 英文页面正文分别位于 `src/lib/i18n/content/` 下的内容文件，新增页面时同步在 `src/app/(zh)` 与 `src/app/(en)/en` 中创建对应路由。

## 📦 去中心化部署指南

本项目已被配置为纯静态输出（`output: 'export'`），可部署到任何 IPFS 固定服务。当前方案是 **Pinata + GitHub Actions**：

- 4EVERLAND 控制台已不可用（`dashboard.4everland.org` 返回 404），不再作为推荐路径。
- Fleek Hosting 已于 2026-01-31 停止服务，也不要用旧教程里的 Fleek 流程。

### 使用 Pinata 部署至 IPFS（自动）

1. 在 [Pinata](https://app.pinata.cloud/developers/api-keys) 创建 API Key，拿到 **JWT**。
2. 在 GitHub 仓库 `Settings → Secrets and variables → Actions` 添加 `PINATA_JWT`。
3. 推送到 `main` 分支，工作流 `.github/workflows/deploy-ipfs.yml` 会自动：
   - 安装依赖并执行 `pnpm build`；
   - 用 `scripts/deploy-ipfs.mjs` 把 `out/` 作为**目录**上传到 Pinata；
   - 输出目录 CID、`ipfs://<cid>` 和网关预览链接，并做一次根路径自检。
4. 在 Actions 运行摘要里复制 **contenthash**（`ipfs://<cid>`）。

### 手动部署（不走 CI）

```bash
pnpm build
PINATA_JWT=你的JWT pnpm deploy:ipfs
```

只想检查文件结构、不上传时：

```bash
node scripts/deploy-ipfs.mjs out --dry-run
```

### 配置 ENS 域名 (例如 `yourname.eth.limo`)

1. 打开 [app.ens.domains](https://app.ens.domains)，进入你的 ENS 名称。
2. **Records → Edit Records → Other → Content Hash**。
3. 填入 `ipfs://<cid>`（必须带 `ipfs://` 前缀）。
4. 用 Manager 钱包确认交易，等待上链。
5. 访问 `https://yourname.eth.limo`；首次或更新后可能需要等待网关缓存。

> **IPFS 部署注意事项（重要）**：
>
> - 本项目已在 `next.config.ts` 中设置 `trailingSlash: true`。IPFS 网关（包括 `.eth.limo`）按「目录 + `index.html`」解析 URL，**不会**像 Vercel/Netlify 那样把 `/en` 映射到 `en.html`。因此 `/en`、`/experience` 等页面必须导出为 `en/index.html`、`experience/index.html` 这种目录结构才能通过网关访问；站内链接也因此统一带结尾斜杠（如 `/en/experience/`）。
> - **每次重新部署后 IPFS CID 都会变化**，必须重新到 app.ens.domains 更新 Content Hash，否则 `.eth.limo` 仍指向旧版本。
> - 更新 Content Hash 后，`.limo` 网关可能有几分钟到几小时的缓存，页面未生效时先等待再排查。
> - 单一固定点有丢失风险：建议同时在第二个服务（如 Filebase）固定同一 CID，避免某家服务清理内容后站点直接打不开。
> - 本地预览构建产物请用 `pnpm start`（内部是 `npx serve out`）；静态导出模式不支持 `next start`。

### GitHub Pages 同步部署（备用入口）

同一份 `out/` 产物也会发布到 GitHub Pages 用户站 <https://qinjiangban.github.io>，不依赖 IPFS 网关，内容与 `jiangban.eth.limo` 一致。工作流 `.github/workflows/deploy-pages.yml` 在 push `main` 时与 IPFS 部署并行触发。

首次配置：

1. 新建公开仓库 `qinjiangban/qinjiangban.github.io`（**仓库名必须与用户名完全一致**才会挂在根路径；建在其他仓库名下时地址会变成 `qinjiangban.github.io/<仓库名>/`）。
2. 该仓库 `Settings → Pages → Source` 选 **Deploy from a branch**，分支 `main`，目录 `/ (root)`，保存。
3. 在 [Fine-grained tokens](https://github.com/settings/personal-access-tokens/new) 创建 PAT：Repository access 只选 `qinjiangban.github.io`，Repository permissions 勾 **Contents: Read and write**。
4. 在 `jiangban.eth` 仓库 `Settings → Secrets and variables → Actions → Secrets` 新建 `PAGES_DEPLOY_TOKEN`，粘贴上一步的 token。

工作流会把 `out/` 连同 `.nojekyll` 强制推送到 `qinjiangban.github.io` 仓库的 `main` 分支，由 GitHub Pages 自动发布。因为部署在根路径，不需要 `basePath`，构建配置与 IPFS 版本完全相同。

## 📄 许可证

Apache License 2.0 - 欢迎自由分发、修改和使用。