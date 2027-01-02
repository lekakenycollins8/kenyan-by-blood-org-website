/**
 * Runs in the page before the site's own files. If one of them fails to load (weak connection,
 * or the site was updated while the page was open), Next.js waits two minutes and then replaces
 * the whole page with "Application error". This reloads the page instead, at most once a minute
 * and never when the browser will not let us remember that we tried.
 */
export const RELOAD_SCRIPT = `
addEventListener('error', function (e) {
  var s = e.target;
  if (!s || s.tagName !== 'SCRIPT' || (s.src || '').indexOf('/_next/static/') < 0) return;
  try {
    var last = Number(sessionStorage.getItem('kbbf-reload') || 0);
    if (Date.now() - last < 60000) return;
    sessionStorage.setItem('kbbf-reload', String(Date.now()));
  } catch (x) { return; }
  location.reload();
}, true);
`;
