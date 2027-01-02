// Shown in place of "Application error". Plain links and no other imports, so it works when other files did not load.
export default function LoadProblem() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, textAlign: 'center', background: '#fff', color: '#111' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>Kenyan By Blood Foundation</h1>
      <p style={{ maxWidth: 420, lineHeight: 1.5 }}>This page did not load fully. Check your connection, then load it again.</p>
      <button type="button" onClick={() => window.location.reload()} style={{ minHeight: 48, padding: '0 28px', borderRadius: 999, border: 0, background: '#006600', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>Load again</button>
      {/* Plain links on purpose: a full page load. */}
      <p><a href="/contact" style={{ textDecoration: 'underline' }}>Contact us</a> or <a href="/bms" style={{ textDecoration: 'underline' }}>find a blood drive</a></p>
    </main>
  );
}
