export default function Social() {
  return (
    <section>
      <div className="container">
        <div className="reveal" style={{
          textAlign: 'center', padding: '64px 32px',
          background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 20, position: 'relative', overflow: 'hidden'
        }}>
          {/* Subtle glow */}
          <div style={{
            position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)',
            width: 400, height: 400, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(184,146,42,0.06) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <p style={{
            fontSize: 13, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24,
            position: 'relative'
          }}>Trusted By Real Kitchens</p>

          <p style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(24px, 3.5vw, 36px)',
            fontWeight: 500, fontStyle: 'italic', color: 'var(--cream)',
            lineHeight: 1.4, maxWidth: 600, margin: '0 auto 32px',
            position: 'relative'
          }}>
            "We just text the link to new hires and they're ready to go on day one."
          </p>

          <div style={{ position: 'relative' }}>
            <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--cream)' }}>
              Honey Belly Korean BBQ
            </p>
            <p style={{ fontSize: 14, color: 'var(--cream-faint)', marginTop: 4 }}>
              First Ember kitchen
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
