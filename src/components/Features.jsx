const features = [
  {
    icon: '☀️',
    title: 'Opening & Closing Checklists',
    desc: 'Digital checklists your team actually completes. Track who signed off and when. Never wonder if the walk-in was checked again.',
    accent: '#B8922A'
  },
  {
    icon: '🧹',
    title: 'Sidework Assignments',
    desc: 'Assign and rotate sidework across your team. Clear accountability, no more arguments about who did what last shift.',
    accent: '#2D7A52'
  },
  {
    icon: '💬',
    title: 'Team Chat',
    desc: 'Keep kitchen communication in one place. Pin important updates so they don\'t get lost in a group text.',
    accent: '#5B8A72'
  },
  {
    icon: '🔗',
    title: 'One-Link Staff Access',
    desc: 'Text one link to your team. They tap it and they\'re in\u2014no accounts, no passwords, no friction.',
    accent: '#B8922A'
  }
];

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{
            fontSize: 13, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16
          }}>Features</p>
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1
          }}>Everything your kitchen needs.<br />Nothing it doesn't.</h2>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20
        }}>
          {features.map((f, i) => (
            <div key={i} className="reveal" style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16, padding: '36px 28px',
              position: 'relative', overflow: 'hidden',
              transitionDelay: `${i * 0.08}s`
            }}>
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 28, right: 28,
                height: 2, background: f.accent, borderRadius: '0 0 2px 2px',
                opacity: 0.5
              }} />
              <span style={{ fontSize: 36, display: 'block', marginBottom: 20 }}>{f.icon}</span>
              <h3 style={{
                fontSize: 19, fontWeight: 600, marginBottom: 12, color: 'var(--cream)'
              }}>{f.title}</h3>
              <p style={{
                fontSize: 15, lineHeight: 1.65, color: 'var(--cream-faint)', fontWeight: 300
              }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
