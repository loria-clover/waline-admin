# Waline 评论后台

一个好看、好用的 [Waline](https://waline.js.org/) 评论管理后台，替代官方后台。单文件静态应用，零构建、零依赖，手机和 PC 都好用。

![license](https://img.shields.io/badge/license-MIT-green)

## 截图

默认主题「晨台」：

![晨台 PC](docs/screenshots/morning-desktop.png)

![晨台手机](docs/screenshots/morning-mobile.png)

其他主题示例（暖纸四叶草 / 枝线）：

![暖纸四叶草](docs/screenshots/paper-desktop.png)

![枝线](docs/screenshots/branch-desktop.png)

在线演示：https://loria-comment-admin.vercel.app/?demo=1 （底部可切换全部 8 套主题）

## 为什么做这个

Waline 官方后台能用，但不好看、不好用：移动端挤、筛选弱、没有数据概览。这个后台把评论管理当作「收件箱分拣」来做：先看待处理，再逐条回复/审核。

## 功能

- **概览仪表盘**：总评论 / 今日 / 待审核 / 垃圾 / 友链申请 / 未回复，近 7 天趋势，文章维度统计，待处理清单
- **评论管理**：按状态筛选（全部/已通过/待审核/垃圾/友链申请）、关键词搜索、按文章筛选、只看未回复、分页
- **操作**：回复（以管理员身份）、编辑、删除、通过 / 标记垃圾 / 退回待审、置顶 / 取消置顶
- **批量操作**：多选后批量通过 / 垃圾 / 删除
- **友链申请识别**：`/links/` 页面的评论自动高亮并单独筛选
- **未回复提醒**：已通过但博主还没回复的评论自动标记
- **评论者列表**：按人聚合次数、最近评论、主页链接
- **导出**：当前筛选结果导出 JSON / CSV
- **8 套主题**（结构/布局各异，不只是配色）：晨台（参考 oil-ui 案例「全球财务 · 跨境结算工作台」：浅灰画布、白卡、黑色胶囊导航、青柠强调、待处理浅青柠面板（深色模式才深））/ 枝线（参考 oil-ui 案例「Oil Git」：近白、衬线大标题、鼠尾草绿分段导航、等宽元信息、发丝线行列表）/ 暖纸四叶草（手记式居中单栏、文楷、大留白）/ 收件箱（邮件式左导航+紧凑行）/ 瞭望台（深色侧边栏仪表盘）/ 深夜（毛玻璃顶栏暗金）/ 账台（蓝图格纸数据台）/ 油油（粗边框贴纸感）。右上角切换，localStorage 记忆，`config.defaultTheme` 设默认，`?theme=branch` 可直达；**演示模式 `?demo=1` 底部有醒目的「风格切换」菜单**，可逐个切换预览全部主题。案例仅作风格参考，未使用其代码/素材：https://oil-ui-gallery.vercel.app/works/oil-git/live/index.html 与 https://oil-ui-gallery.vercel.app/works/global-settlement/live/index.html
- **顶栏**：左 logo+标题，右主题切换（手机端收进设置）+ 刷新图标按钮 + 头像下拉菜单（个人设置 / 深浅色切换 / 退出），不再堆胶囊按钮
- **个人设置页**：头像 URL / 昵称 / 邮箱 / 主页、修改密码（先验当前密码）、默认主题、深浅色、serverURL 设置
- **深色模式**、响应式布局（手机 / PC）、演示模式 `?demo=1`

## 快速开始

1. 把 `config.example.js` 复制为 `config.js`，填你的 Waline 服务地址：

```js
window.WALINE_ADMIN_CONFIG = {
  serverURL: 'https://your-waline.example.com', // Waline 服务端地址
  siteName: 'My Blog',
  siteURL: 'https://example.com',
  adminNick: 'Admin',
  adminMail: 'admin@example.com',
  titleMap: { '/links/': '友链页', '/about/': '关于' } // 路径 -> 显示名，可选
};
```

也可以不改配置：打开后台后在登录页填写服务地址，或用 URL 参数 `?server=https://your-waline.example.com`。

2. 把 `index.html` + `config.js` 部署到任意静态托管（Vercel / Cloudflare Pages / GitHub Pages / Nginx 均可）。

3. **重要**：在 Waline 服务端的 `SECURE_DOMAINS` 环境变量里加入后台的域名，否则 API 会返回 403。例如：

```
SECURE_DOMAINS=example.com,admin.example.com
```

改完重新部署 Waline 服务端生效。

4. 打开后台，用 Waline 管理员账号（邮箱 + 密码）登录。

## 本地预览

```bash
npx serve .        # 或 python3 -m http.server
# 打开 http://localhost:3000/?demo=1 看演示数据
```

注意：本地预览连真实 Waline 时，`localhost` 也要加进 `SECURE_DOMAINS`（Waline 默认允许 localhost）。

## 技术说明

- 纯静态单页应用，`index.html` 一个文件，无构建步骤
- 直连 Waline REST API：`POST /api/token` 登录，`GET /api/comment?type=list&status=...` 列表，
  `PUT/DELETE /api/comment/:id` 审核/置顶/编辑/删除，`POST /api/comment` 回复
- Token 存在浏览器 localStorage，不经过任何第三方服务器
- 时间按 Asia/Singapore 显示（可在代码里改 `timeZone`）

## 路线图

- [ ] 评论导入/导出（Waline 格式）
- [ ] 用户管理（封禁/改角色）
- [ ] 多站点切换
- [ ] PWA

## License

MIT
