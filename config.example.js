window.WALINE_ADMIN_CONFIG = {
  serverURL: 'https://your-waline.example.com',
  siteName: 'My Blog',
  siteURL: 'https://example.com',
  adminNick: 'Admin',
  shareAdminToken: true, // false = never hand the admin token to the blog frontend (admin/reader fully separate)
  openerOrigins: [], // extra blog origins allowed to receive login state via postMessage (siteURL origin is always allowed)
  adminMail: 'admin@example.com',
  defaultTheme: 'morning',
  showDemo: false, // true 时登录页显示演示模式入口；正式版保持 false（演示仍可通过 ?demo=1 直达） // morning | branch | paper | inbox | tower | midnight | ledger | oil
  titleMap: { '/links/': '友链页', '/about/': '关于' }
};
