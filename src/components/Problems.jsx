const problems = [
  {
    icon: '📋',
    title: 'Scattered checklists',
    desc: 'Laminated sheets get ignored. Paper lists go missing. Nobody knows if opening was actually done right.'
  },
  {
    icon: '📱',
    title: 'Group text chaos',
    desc: 'Important updates buried in a thread of memes and call-outs. Your team misses what matters.'
  },
  {
    icon: '🤷',
    title: 'Zero accountability',
    desc: '"I thought someone else did it." No record of who completed what, or when.'
  }
];

export default function Problems() {
  return (
    <section style={{ background: 'linear-gradient(180deg, var(--bg-dark) 0%, #0E2218 100%)' }}>
      <div className="container">
        <p className="reveal" style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 500, lineHeight: 1.3, textAlign: 'center',
          color: 'var(--cream)', maxWidth: 700, margin: '0 auto 64px',
          fontStyle: 'italic'
        }}>
          Running a kitchen shouldn't mean chasing clipboards and texting checklists.
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24
        }}>
          {problems.map((p, i) => (
            <div key={i} className="reveal" style={{
              background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16, padding: '36px 28px',
              transitionDelay: `${i * 0.1}s`
            }}>
              <span style={{ fontSize: 32, display: 'block', marginBottom: 16 }}>{p.icon}</span>
              <h3 style={{
                fontSize: 18, fontWeight: 600, marginBottom: 10, color: 'var(--cream)'
              }}>{p.title}</h3>
              <p style={{
                fontSize: 15, lineHeight: 1.6, color: 'var(--cream-faint)', fontWeight: 300
              }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
