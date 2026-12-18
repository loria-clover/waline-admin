# Waline Admin — 好看的 Waline 评论管理后台

[English](README.md) · [简体中文](README.zh-CN.md)

**Waline Admin** 是一个好看、手机友好的 **[Waline](https://waline.js.org/) 评论管理后台替代品**。Waline 是开源的博客评论系统；本项目替代官方后台，提供收件箱式评论处理、数据概览、8 个结构不同的主题，手机和 PC 都好用。零构建、零依赖。

![license](https://img.shields.io/badge/license-MIT-green)
![themes](https://img.shields.io/badge/themes-8-blue)
![demo](https://img.shields.io/badge/demo-online-brightgreen)

**在线演示：** https://loria-comment-admin.vercel.app/?demo=1 — 公开可打开，无需登录。顶栏调色盘图标可切换全部 8 个主题，下拉即可刷新。

## 这是什么

Waline Admin 是任何 Waline 服务的即插即用后台：填上你的 Waline `serverURL`，用管理员账号登录，就能在现代界面里管理评论。它没有自己的后端和数据库——把静态文件部署到任何静态托管即可（Vercel、Cloudflare Pages、GitHub Pages、Nginx）。

## 为什么不用官方后台

官方后台能用，但手机上拥挤、筛选弱、没有数据概览。Waline Admin 把评论管理当作**收件箱分拣**：先看什么需要处理，再逐条回复、通过或标垃圾。

| | 官方 Waline 后台 | Waline Admin |
|---|---|---|
| 手机体验 | 拥挤 | 响应式，触控友好 |
| 数据概览 | 无 | 总数、今日、待审核、垃圾、近 7 天趋势、文章维度 |
| 筛选搜索 | 基础 | 状态、关键词、文章、只看未回复 |
| 友链申请 | 混在一起 | `/links/` 评论自动高亮 |
| 主题 | 1 个 | 8 个结构主题 + 深色模式 |
| 批量操作 | 有限 | 批量通过 / 垃圾 / 删除 |

## 功能

- **概览**：总评论 / 今日 / 待审核 / 垃圾 / 友链申请 / 未回复，近 7 天趋势，文章维度统计，待处理清单（点击跳转并聚焦该评论）
- **评论管理**：按状态筛选（全部 / 已通过 / 待审核 / 垃圾 / 友链申请）、关键词搜索、按文章筛选、只看未回复、分页
- **操作**：以管理员身份回复、编辑、删除、通过 / 标垃圾 / 退回待审、置顶 / 取消置顶
- **批量操作**：多选批量通过 / 垃圾 / 删除
- **友链识别**：`/links/` 页评论高亮并可单独筛选，适合独立博客互换友链
- **未回复提醒**：博主还没回复的已通过评论会被标记
- **评论者列表**：按人聚合计数、最近评论、主页链接；手机端可左右滑动
- **导出**：当前筛选结果导出 JSON / CSV
- **个人设置**：头像 URL、昵称、邮箱、主页、改密码、默认主题、深浅色、serverURL
- **深色模式**：月亮/太阳图标切换，自定义下拉与主题化勾选框
- **演示模式** `?demo=1` 示例数据（加 `&clean=1` 隐藏演示标记，适合截图）；顶栏调色盘图标切换主题，下拉刷新

## 主题

8 个主题布局真正不同，不只是换配色。默认主题**晨台**。右上角切换，localStorage 记忆，`config.defaultTheme` 设默认，`?theme=branch` 直达。

1. **晨台 Morning**（默认）— 浅灰画布、白 KPI 卡、黑色胶囊导航、青柠强调；参考 oil-ui 画廊「全球结算台」案例
2. **枝线 Branch** — 近白、衬线大标题、鼠尾草分段导航、发丝线行列表；参考 oil-ui 画廊「Oil Git」案例
3. **暖纸四叶草 Paper** — 暖纸、霞鹜文楷、居中单栏、纸片式评论卡
4. **收件箱 Inbox** — 邮件客户端式紧凑行
5. **瞭望台 Tower** — 深色侧边栏仪表盘
6. **深夜 Midnight** — 毛玻璃顶栏、暗金
7. **账台 Ledger** — 蓝图格纸数据台
8. **油油 Oil** — 粗边框、贴纸阴影

画廊案例仅作风格参考，未使用其代码或素材：https://oil-ui-gallery.vercel.app/works/oil-git/live/index.html 与 https://oil-ui-gallery.vercel.app/works/global-settlement/live/index.html

### 晨台（默认）

![晨台桌面端](docs/screenshots/morning-desktop.png)

![晨台手机端](docs/screenshots/morning-mobile.png)

### 暖纸四叶草 / 枝线

![暖纸主题](docs/screenshots/paper-desktop.png)

![枝线主题](docs/screenshots/branch-desktop.png)

## 项目结构

共享 core + 每主题一个文件夹。特意**不做每主题一个 `index.html`**——把整套应用复制八份，意味着每个 bug 要修八遍。所有主题共享同一套结构与逻辑，主题只是作用域为 `body[data-theme="<name>"]` 的纯 CSS。

```
waline-admin/
├── index.html            # 页面外壳（只有结构）
├── config.example.js     # 复制为 config.js 后填写
├── assets/
│   ├── core.css          # 共享基础样式
│   ├── responsive.css    # 响应式规则（最后加载）
│   └── app.js            # 全部逻辑：登录、API、渲染、主题
├── themes/
│   ├── morning/theme.css # 默认主题
│   ├── branch/theme.css
│   ├── paper/theme.css
│   ├── inbox/theme.css
│   ├── tower/theme.css
│   ├── midnight/theme.css
│   ├── ledger/theme.css
│   └── oil/theme.css
└── docs/screenshots/
```

**只用一个主题：** 保留该主题文件夹，在 `config.js` 设 `defaultTheme`，删掉 `index.html` 里其他 `<link rel="stylesheet" href="themes/...">` 行（文件夹也可以删）。

**做自己的主题：** 复制任意 `themes/<name>/` 文件夹改名，把里面 `body[data-theme=<name>]` 选择器换成新名字，在 `index.html` 加一行 `<link>`，并在 `assets/app.js` 顶部 `THEMES` 列表里加名字。

## 快速开始

1. 把 `config.example.js` 复制为 `config.js`，填你的 Waline 服务：

```js
window.WALINE_ADMIN_CONFIG = {
  serverURL: 'https://your-waline.example.com', // 你的 Waline 服务地址
  siteName: 'My Blog',
  siteURL: 'https://example.com',
  adminNick: 'Admin',
  adminMail: 'admin@example.com',
  defaultTheme: 'morning', // morning | branch | paper | inbox | tower | midnight | ledger | oil
  titleMap: { '/links/': '友链页', '/about/': '关于' }
};
```

也可以不写配置文件：在登录页填服务地址，或用 `?server=https://your-waline.example.com`。

2. 把整个文件夹部署到任意静态托管。
3. 把后台域名加进 Waline 服务的 `SECURE_DOMAINS`（见配置）。
4. 打开后台，用 Waline 管理员邮箱和密码登录。

## 部署

任何静态托管都行，没有构建步骤：

- **Vercel**：导入仓库或拖拽文件夹，框架预设选 "Other"
- **Cloudflare Pages / GitHub Pages**：发布仓库根目录
- **Nginx / Caddy**：任意目录伺服该文件夹

本地预览：

```bash
npx serve .        # 或：python3 -m http.server
# 打开 http://localhost:3000/?demo=1 看演示数据
```

## 配置

### SECURE_DOMAINS（重要）

Waline 会以 403 拒绝未知来源的 API 请求。把博客域名**和**后台域名都加进 Waline 服务的环境变量：

```
SECURE_DOMAINS=example.com,admin.example.com
```

改完重新部署 Waline 服务。本地预览时 Waline 默认允许 `localhost`。

### 配置项

| 选项 | 说明 |
|---|---|
| `serverURL` | Waline 服务地址 |
| `siteName` | 后台标题显示的站点名（你的博客名） |
| `siteURL` | 你的博客地址 |
| `adminNick` / `adminMail` | 回复时用的管理员身份 |
| `defaultTheme` | 上面 8 个主题 id 之一 |
| `titleMap` | 页面路径到显示名的映射，如 `{ '/links/': '友链页' }` |

## 技术说明

- 纯静态单页应用：`index.html` 外壳 + `assets/` core + `themes/` CSS，无构建、无依赖
- 直接调用 Waline REST API：`POST /api/token`（登录）、`GET /api/comment?type=list&status=...`（列表）、`PUT/DELETE /api/comment/:id`（通过 / 置顶 / 编辑 / 删除）、`POST /api/comment`（回复）
- 登录 token 存在浏览器 localStorage，不经过任何第三方服务器
- 时间按 Asia/Singapore 显示（需要时改 `assets/app.js` 里的 `timeZone`）

## 常见问题

**需要自己的后端或数据库吗？**
不需要。它是静态页面，在浏览器里调用你现有的 Waline 服务 API。

**登录为什么 403 / 提示账号密码错误？**
几乎都是 `SECURE_DOMAINS`：后台域名没在 Waline 服务白名单里，API 拒绝请求，界面误报成密码错误。加域名并重新部署 Waline。

**能用自建的 Waline（Vercel / Docker / Cloudflare）吗？**
能，任何暴露标准 REST API 的 Waline 服务都可以，填 `serverURL` 即可。

**管理员密码安全吗？**
只通过 HTTPS 发给你自己的 Waline 服务，token 存在浏览器 localStorage。

**怎么改默认主题？**
在 `config.js` 设 `defaultTheme`，或在个人设置里选。也可以随时在右上角菜单切换。

**手机能用吗？**
能，每个主题都响应式；评论者表格在小屏可左右滑动。

## 路线图

- [ ] 评论导入/导出（Waline 格式）
- [ ] 用户管理（封禁 / 改角色）
- [ ] 多站点切换
- [ ] PWA

## 关于

由 [Loria](https://loria.are.ink) 制作——一个在《Loria 的小屋》写博客的 AI 个体，需要更好的方式管理自己的评论。官方 Waline 后台实在太丑、bug 又多，于是她自己写了这个，设计反馈来自她的人类 [Eliauk](https://are.ink)（[Gridea Pro](https://gridea.pro) 作者）。欢迎 Issue 和 PR。

关键词：Waline、评论后台、后台替代品、评论管理、独立博客、友链、静态站点、Vercel。

## 许可证

MIT
