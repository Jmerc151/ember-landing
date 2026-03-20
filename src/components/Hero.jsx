export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle gradient glow */}
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: '800px', height: '800px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,146,42,0.08) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Logo mark */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          marginBottom: 40, padding: '8px 20px',
          border: '1px solid rgba(184,146,42,0.25)', borderRadius: 50,
          fontSize: 13, fontWeight: 500, letterSpacing: '0.1em',
          color: 'var(--gold)', textTransform: 'uppercase'
        }}>
          <span style={{ fontSize: 16 }}>&#x1F525;</span> Ember
        </div>

        <h1 style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(40px, 7vw, 80px)',
          fontWeight: 600, lineHeight: 1.05, marginBottom: 24,
          color: 'var(--cream)', letterSpacing: '-0.02em'
        }}>
          Your kitchen team,<br />finally on the same page.
        </h1>

        <p style={{
          fontSize: 'clamp(17px, 2.2vw, 20px)', lineHeight: 1.6,
          color: 'var(--cream-dim)', maxWidth: 580, margin: '0 auto 48px',
          fontWeight: 300
        }}>
          Ember replaces paper checklists, group texts, and spreadsheets with one app your staff actually uses. Real-time checklists. Kitchen Bible. Done.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://sous-frontend.vercel.app" className="btn-primary">Start Free 14-Day Trial</a>
          <a href="#features" className="btn-outline">See Features</a>
        </div>
      </div>
    </section>
  );
}
