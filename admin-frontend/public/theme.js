// Runs before the page is drawn, so the saved theme applies without a flash of the other one.
// A separate file because the server's security policy blocks inline scripts. Default: dark.
try {
  document.documentElement.dataset.theme = localStorage.getItem('bt_admin_theme') === 'light' ? 'light' : 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}
