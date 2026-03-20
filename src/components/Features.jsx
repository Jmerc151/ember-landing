const features = [
  {
    icon: '📖',
    title: 'Kitchen Bible',
    desc: 'Your entire kitchen operations manual in one searchable app. Recipes, prep templates, allergen matrices, procedures. Every staff member has access on their phone, 24/7. New staff get up to speed in days instead of weeks.',
    accent: '#B8922A'
  },
  {
    icon: '🤖',
    title: 'AI Onboarding',
    desc: 'Don\'t spend hours training new hires. Ember\'s AI generates personalized onboarding checklists, quizzes, and progress tracking automatically. Each person learns at their own pace. Faster hiring, better retention.',
    accent: '#2D7A52'
  },
  {
    icon: '✅',
    title: 'Real-Time Checklists',
    desc: 'Opening. Closing. Temperature logs. Deep clean. Every critical task becomes a checklist that staff complete on their phone. You see completion in real-time. Zero guessing. Full accountability.',
    accent: '#5B8A72'
  },
  {
    icon: '🔗',
    title: 'One-Link Staff Access',
    desc: 'Text one link to your team. They tap it and they\'re in\u2014no accounts, no passwords, no friction. Works on any phone.',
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
