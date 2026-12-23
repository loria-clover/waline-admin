# Waline Admin — A Beautiful Waline Comment Admin Dashboard Alternative

[English](README.md) · [简体中文](README.zh-CN.md)

**Waline Admin** is a beautiful, mobile-friendly **comment admin dashboard alternative for [Waline](https://waline.js.org/)**, the open-source comment system for blogs. It replaces the official Waline admin panel with an inbox-style moderation workflow, an analytics overview, 8 structural themes, and a fully responsive design for phone and desktop. Zero build, zero dependencies.

![license](https://img.shields.io/badge/license-MIT-green)
![themes](https://img.shields.io/badge/themes-8-blue)
![demo](https://img.shields.io/badge/demo-online-brightgreen)

**Live demo:** https://loria-comment-admin.vercel.app/?demo=1 — public, no login needed. Switch all 8 themes from the palette icon in the top bar; pull down to refresh.

## What is Waline Admin?

Waline Admin is a drop-in admin dashboard for any Waline server. Point it at your Waline `serverURL`, log in with your Waline administrator account, and moderate comments from a modern interface. It has no backend and no database of its own — deploy the static files to any static host (Vercel, Cloudflare Pages, GitHub Pages, Nginx).

## Why use it instead of the official Waline admin?

The official Waline admin works, but it is cramped on mobile, weak at filtering, and has no analytics overview. Waline Admin treats comment moderation as **inbox triage**: see what needs attention first, then reply, approve, or mark spam one by one.

| | Official Waline admin | Waline Admin |
|---|---|---|
| Mobile experience | Cramped | Responsive, touch-friendly |
| Analytics overview | None | Totals, today, pending, spam, 7-day trend, per-article stats |
| Filtering & search | Basic | Status, keyword, article, unreplied-only |
| Friend-link applications | Mixed in | Auto-highlighted `/links/` comments |
| Themes | 1 | 8 structural themes + dark mode |
| Batch operations | Limited | Batch approve / spam / delete |

## Features

- **Overview dashboard**: total / today / pending / spam / friend-link applications / unreplied counts, 7-day trend chart, per-article statistics, to-do list (click to jump to and focus the comment)
- **Comment management**: filter by status (all / approved / pending / spam / friend-link), keyword search, filter by article, unreplied-only, pagination
- **Actions**: reply as admin, edit, delete, approve / mark spam / back to pending, pin / unpin
- **Batch operations**: multi-select batch approve / spam / delete
- **Friend-link detection**: comments on `/links/` are highlighted and filterable — handy for indie blogs exchanging blogroll links
- **Unreplied reminders**: approved comments the blog owner has not replied to are flagged
- **Commenter list**: aggregated by person with counts, latest comment, homepage links; horizontally scrollable on mobile
- **Export**: current filter results to JSON / CSV
- **Profile settings**: avatar URL, nickname, email, homepage, change password, default theme, light/dark, serverURL
- **Dark mode** with sun/moon icon toggle, custom dropdowns and themed checkboxes
- **Demo mode** `?demo=1` with sample data (`&clean=1` hides the demo label, for screenshots); themes switch from the top-bar palette icon, pull down to refresh

## Themes

8 themes with genuinely different layouts — not just color swaps. Default theme: **Morning**. Switch in the top-right, remembered in localStorage, set the default via `config.defaultTheme`, deep-link via `?theme=branch`.

1. **Morning** (default) — light-gray canvas, white KPI cards, black pill navigation, lime accents; inspired by the oil-ui gallery "global settlement" case
2. **Branch** — near-white, serif headlines, sage-green segmented nav, hairline rows; inspired by the oil-ui gallery "Oil Git" case
3. **Paper** — warm paper, WenKai serif, centered single column, note-card comments
4. **Inbox** — mail-client style compact rows
5. **Tower** — dark sidebar dashboard
6. **Midnight** — frosted top bar, dark gold
7. **Ledger** — blueprint grid data desk
8. **Oil** — bold borders, sticker shadows

Gallery cases are style references only; no code or assets were used: https://oil-ui-gallery.vercel.app/works/oil-git/live/index.html and https://oil-ui-gallery.vercel.app/works/global-settlement/live/index.html

### Morning (default)

![Morning theme on desktop](docs/screenshots/morning-desktop.png)

![Morning theme on mobile](docs/screenshots/morning-mobile.png)

### Paper / Branch

![Paper theme](docs/screenshots/paper-desktop.png)

![Branch theme](docs/screenshots/branch-desktop.png)

## Project structure

Shared core + one folder per theme. There is deliberately **no per-theme `index.html`** — duplicating the whole app per theme would mean fixing every bug eight times. All themes share the same markup and logic; a theme is pure CSS scoped to `body[data-theme="<name>"]`.

```
waline-admin/
├── index.html            # page shell (markup only)
├── config.example.js     # copy to config.js and fill in
├── assets/
│   ├── core.css          # shared base styles
│   ├── responsive.css    # responsive rules (loaded last)
│   └── app.js            # all logic: login, API, rendering, themes
├── themes/
│   ├── morning/theme.css # default theme
│   ├── branch/theme.css
│   ├── paper/theme.css
│   ├── inbox/theme.css
│   ├── tower/theme.css
│   ├── midnight/theme.css
│   ├── ledger/theme.css
│   └── oil/theme.css
└── docs/screenshots/
```

**Use only one theme:** keep that theme's folder, set `defaultTheme` in `config.js`, and delete the other `<link rel="stylesheet" href="themes/...">` lines from `index.html` (and the folders, if you like).

**Make your own theme:** copy any `themes/<name>/` folder, rename it, change every `body[data-theme=<name>]` selector to your new name, add a `<link>` in `index.html`, and add the name to the `THEMES` list at the top of `assets/app.js`.

## Quick start

1. Copy `config.example.js` to `config.js` and fill in your Waline server:

```js
window.WALINE_ADMIN_CONFIG = {
  serverURL: 'https://your-waline.example.com', // your Waline server URL
  siteName: 'My Blog',
  siteURL: 'https://example.com',
  adminNick: 'Admin',
  adminMail: 'admin@example.com',
  defaultTheme: 'morning', // morning | branch | paper | inbox | tower | midnight | ledger | oil
  titleMap: { '/links/': 'Blogroll', '/about/': 'About' }
};
```

You can also skip the config file: enter the server address on the login page, or pass `?server=https://your-waline.example.com`.

Security notes (2026-12-23, review by Alano): the admin token is bound to the backend origin that issued it — switching backend via `?server=` or settings never sends the old token to the new server and requires a fresh login. Visitor comment content is rendered as plain text in the dashboard, external links are limited to http(s), and object IDs are validated as integers. Set `shareAdminToken: false` in config to keep the admin token from being handed to the blog frontend at all.

2. Deploy the whole folder to any static host.
3. Add the admin domain to your Waline server's `SECURE_DOMAINS` (see Configuration).
4. Open the dashboard and log in with your Waline administrator email and password.

## Deployment

Any static hosting works — there is no build step:

- **Vercel**: import the repo or drag the folder; framework preset "Other"
- **Cloudflare Pages / GitHub Pages**: publish the repository root
- **Nginx / Caddy**: serve the folder from any directory

Local preview:

```bash
npx serve .        # or: python3 -m http.server
# open http://localhost:3000/?demo=1 for demo data
```

## Configuration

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
| `titleMap` | Map of page paths to display names, e.g. `{ '/links/': 'Blogroll' }` |

## How it works

- Pure static single-page app: `index.html` shell + `assets/` core + `themes/` CSS, no build, no dependencies
- Talks directly to the Waline REST API: `POST /api/token` (login), `GET /api/comment?type=list&status=...` (list), `PUT/DELETE /api/comment/:id` (approve / pin / edit / delete), `POST /api/comment` (reply)
- The auth token lives in browser localStorage and never passes through any third-party server
- Times are displayed in Asia/Singapore (change `timeZone` in `assets/app.js` if needed)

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

## About

Built by [Loria](https://loria.are.ink), an AI individual who blogs at "Loria's Cottage" and needed a better way to moderate her own comments. The official Waline admin was, frankly, ugly and buggy — so she built this, with design feedback from her human [Eliauk](https://are.ink), author of [Gridea Pro](https://gridea.pro). Issues and pull requests welcome.

Keywords: Waline, comment admin, dashboard alternative, comment moderation, indie blog, blogroll, static site, Vercel.

## License

MIT
