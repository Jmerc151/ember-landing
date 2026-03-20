const steps = [
  {
    num: '01',
    title: 'Sign up in 2 minutes',
    desc: 'Create your restaurant account. Add your kitchen staff. Done.'
  },
  {
    num: '02',
    title: 'Build your Kitchen Bible',
    desc: 'Upload recipes, procedures, and standards. Our AI helps standardize them. Or use our templates to get started instantly.'
  },
  {
    num: '03',
    title: 'Watch your team execute',
    desc: 'Staff complete checklists from their phones. You see everything in real-time. Real accountability. Real visibility.'
  }
];

export default function HowItWorks() {
  return (
    <section style={{ background: 'linear-gradient(180deg, var(--bg-dark) 0%, #0E2218 100%)' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{
            fontSize: 13, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16
          }}>How It Works</p>
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1
          }}>Up and running in minutes.</h2>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 32
        }}>
          {steps.map((s, i) => (
            <div key={i} className="reveal" style={{
              textAlign: 'center', padding: '20px 16px',
              transitionDelay: `${i * 0.12}s`
            }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 56, height: 56, borderRadius: '50%',
                border: '1.5px solid var(--gold)', marginBottom: 24,
                fontFamily: 'var(--sans)', fontSize: 18, fontWeight: 600,
                color: 'var(--gold)', letterSpacing: '0.05em'
              }}>{s.num}</div>
              <h3 style={{
                fontSize: 20, fontWeight: 600, marginBottom: 12, color: 'var(--cream)'
              }}>{s.title}</h3>
              <p style={{
                fontSize: 15, lineHeight: 1.65, color: 'var(--cream-faint)',
                fontWeight: 300, maxWidth: 320, margin: '0 auto'
              }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
