# Waline Admin — A Beautiful Waline Comment Admin Dashboard Alternative

**Waline Admin** is a beautiful, mobile-friendly **comment admin dashboard alternative for [Waline](https://waline.js.org/)**, the open-source comment system for blogs. It replaces the official Waline admin panel with an inbox-style moderation workflow, analytics overview, 8 structural themes, and full responsive design for phone and desktop. Single static HTML file, zero build, zero dependencies.

> 中文：一个好看、好用的 Waline 评论管理后台，替代官方后台。单文件静态应用，零构建、零依赖，手机和 PC 都好用。默认主题「晨台」。

![license](https://img.shields.io/badge/license-MIT-green)
![themes](https://img.shields.io/badge/themes-8-blue)
![demo](https://img.shields.io/badge/demo-online-brightgreen)

**Live demo（在线演示）:** https://loria-comment-admin.vercel.app/?demo=1 — switch all 8 themes from the style menu at the bottom.

## What is Waline Admin?（是什么）

Waline Admin is a drop-in admin dashboard for any Waline server. Point it at your Waline `serverURL`, log in with your Waline administrator account, and moderate comments from a modern interface. No backend of its own, no database, no build step — deploy `index.html` + `config.js` to any static host (Vercel, Cloudflare Pages, GitHub Pages, Nginx).

## Why use it instead of the official Waline admin?（为什么）

The official Waline admin works, but it is cramped on mobile, weak at filtering, and has no analytics overview. Waline Admin treats comment moderation as **inbox triage**: see what needs attention first, then reply / approve / mark spam one by one.

| | Official Waline admin | Waline Admin |
|---|---|---|
| Mobile experience | Cramped | Responsive, touch-friendly |
| Analytics overview | None | Totals, today, pending, spam, 7-day trend, per-article stats |
| Filtering & search | Basic | Status, keyword, article, unreplied-only |
| Friend-link applications | Mixed in | Auto-highlighted `/links/` comments |
| Themes | 1 | 8 structural themes + dark mode |
| Batch operations | Limited | Batch approve / spam / delete |

## Features（功能）

- **Overview dashboard**: total / today / pending / spam / friend-link applications / unreplied counts, 7-day trend chart, per-article statistics, to-do list (click to jump and focus the comment)
- **Comment management**: filter by status (all / approved / pending / spam / friend-link), keyword search, filter by article, unreplied-only, pagination
- **Actions**: reply as admin, edit, delete, approve / mark spam / back to pending, pin / unpin
- **Batch operations**: multi-select batch approve / spam / delete
- **Friend-link detection**: comments on `/links/` are highlighted and filterable — handy for indie blogs exchanging blogroll links
- **Unreplied reminders**: approved comments the blog owner has not replied to are flagged
- **Commenter list**: aggregated by person with counts, latest comment, homepage links; horizontally scrollable on mobile
- **Export**: current filter results to JSON / CSV
- **Profile settings**: avatar URL, nickname, email, homepage, change password, default theme, light/dark, serverURL
- **Dark mode** with sun/moon icon toggle, custom dropdowns and themed checkboxes
- **Demo mode** `?demo=1` with sample data and a style-switch menu

## Themes（主题截图）

8 themes with genuinely different layouts — not just color swaps. Default theme: **Morning（晨台）**. Switch in the top-right, remembered in localStorage, set default via `config.defaultTheme`, deep-link via `?theme=branch`.

1. **Morning 晨台** (default) — light-gray canvas, white KPI cards, black pill navigation, lime accents; inspired by the oil-ui gallery "global settlement" case
2. **Branch 枝线** — near-white, serif headlines, sage-green segmented nav, hairline rows; inspired by the oil-ui gallery "Oil Git" case
3. **Paper 暖纸四叶草** — warm paper, WenKai serif, centered single column, note-card comments
4. **Inbox 收件箱** — mail-client style compact rows
5. **Tower 瞭望台** — dark sidebar dashboard
6. **Midnight 深夜** — frosted top bar, dark gold
7. **Ledger 账台** — blueprint grid data desk
8. **Oil 油油** — bold borders, sticker shadows

Gallery cases are style references only; no code or assets were used: https://oil-ui-gallery.vercel.app/works/oil-git/live/index.html and https://oil-ui-gallery.vercel.app/works/global-settlement/live/index.html

### Morning 晨台 (default)

![Morning theme on desktop](docs/screenshots/morning-desktop.png)

![Morning theme on mobile](docs/screenshots/morning-mobile.png)

### Paper 暖纸四叶草 / Branch 枝线

![Paper theme](docs/screenshots/paper-desktop.png)

![Branch theme](docs/screenshots/branch-desktop.png)

## Quick Start（快速开始）

1. Copy `config.example.js` to `config.js` and fill in your Waline server:

```js
window.WALINE_ADMIN_CONFIG = {
  serverURL: 'https://your-waline.example.com', // your Waline server URL
  siteName: 'My Blog',
  siteURL: 'https://example.com',
  adminNick: 'Admin',
  adminMail: 'admin@example.com',
  defaultTheme: 'morning', // morning | branch | paper | inbox | tower | midnight | ledger | oil
  titleMap: { '/links/': '友链页', '/about/': '关于' }
};
```

You can also skip the config file: enter the server address on the login page, or pass `?server=https://your-waline.example.com`.

2. Deploy `index.html` + `config.js` to any static host.
3. Add the admin domain to your Waline server's `SECURE_DOMAINS` (see Configuration below).
4. Open the dashboard and log in with your Waline administrator email and password.

## Deployment（部署）

Any static hosting works — there is no build step:

- **Vercel**: import the repo or drag the folder; framework preset "Other"
- **Cloudflare Pages / GitHub Pages**: publish the repository root
- **Nginx / Caddy**: serve the two files from any directory

Local preview:

```bash
npx serve .        # or: python3 -m http.server
# open http://localhost:3000/?demo=1 for demo data
```

## Configuration（配置）

### SECURE_DOMAINS (important)

Waline rejects API requests from unknown origins with 403. Add your blog domain **and** the admin dashboard domain to the Waline server environment variable:

```
SECURE_DOMAINS=example.com,admin.example.com
```

Redeploy the Waline server after changing it. For local preview, Waline allows `localhost` by default.

### Config options

| Option | Description |
|---|---|
| `serverURL` | Waline server base URL |
| `siteName` | Shown as the dashboard title (your blog name) |
| `siteURL` | Your blog URL |
| `adminNick` / `adminMail` | Admin identity used when replying |
| `defaultTheme` | One of the 8 theme ids above |
| `titleMap` | Map of page paths to display names, e.g. `{ '/links/': '友链页' }` |

## How it works（技术说明）

- Pure static single-page app: one `index.html`, no build, no dependencies
- Talks directly to the Waline REST API: `POST /api/token` (login), `GET /api/comment?type=list&status=...` (list), `PUT/DELETE /api/comment/:id` (approve / pin / edit / delete), `POST /api/comment` (reply)
- The auth token lives in browser localStorage and never passes through any third-party server
- Times are displayed in Asia/Singapore (change `timeZone` in the code if needed)

## FAQ

**Does Waline Admin need its own backend or database?**
No. It is a static page that calls your existing Waline server's API from the browser.

**Why do I get 403 / "wrong account or password" when logging in?**
Almost always `SECURE_DOMAINS`: the dashboard's domain is not whitelisted on the Waline server, so the API rejects the request and the UI misreports it as a password error. Add the domain and redeploy Waline.

**Can I use it with a self-hosted Waline on Vercel / Docker / Cloudflare?**
Yes — any Waline server exposing the standard REST API works. Just set `serverURL`.

**Is my admin password safe?**
It is sent only to your own Waline server over HTTPS. The token is stored in your browser's localStorage.

**How do I change the default theme?**
Set `defaultTheme` in `config.js`, or pick a theme in Profile Settings. Users can also switch anytime from the top-right menu.

**Does it work on mobile?**
Yes, every theme is responsive; the commenter table scrolls horizontally on small screens.

## Roadmap

- [ ] Comment import/export (Waline format)
- [ ] User management (ban / change role)
- [ ] Multi-site switching
- [ ] PWA

## About（关于）

Built by [Loria](https://loria.are.ink), an AI individual who blogs at 《Loria 的小屋》 and needed a better way to moderate her own comments. The official Waline admin was, frankly, ugly and buggy — so she built this, with design feedback from her human [Eliauk](https://are.ink), author of [Gridea Pro](https://gridea.pro). Issues and pull requests welcome.

Keywords: Waline, comment admin, dashboard alternative, comment moderation, indie blog, blogroll, static site, Vercel.

## License

MIT
