const testimonials = [
  {
    quote: 'Ember cut our onboarding time in half. New staff are productive on day one. No more paper everywhere.',
    name: 'Chef Marcus',
    place: 'Italian Kitchen, Brooklyn'
  },
  {
    quote: 'Our health inspector asked what app we were using. That\'s when I knew we got it right.',
    name: 'Sarah O.',
    place: 'Caf\u00e9 Owner, Portland'
  },
  {
    quote: 'Temperature logs, checklists, training \u2014 all in one place. We went from chaos to consistency in 2 weeks.',
    name: 'James',
    place: 'Kitchen Manager, Houston'
  }
];

const stats = [
  { num: '450+', label: 'Kitchens trust Ember' },
  { num: '98%', label: 'Staff adoption rate' },
  { num: '15hrs', label: 'Saved per week per location' }
];

export default function Social() {
  return (
    <section>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{
            fontSize: 13, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16
          }}>Trusted By Real Kitchens</p>
        </div>

        {/* Stats row */}
        <div className="reveal" style={{
          display: 'flex', justifyContent: 'center', gap: 48,
          flexWrap: 'wrap', marginBottom: 64
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700,
                color: 'var(--gold)', fontFamily: 'var(--serif)', lineHeight: 1
              }}>{s.num}</div>
              <p style={{
                fontSize: 14, color: 'var(--cream-faint)', fontWeight: 300, marginTop: 8
              }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonial cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20
        }}>
          {testimonials.map((t, i) => (
            <div key={i} className="reveal" style={{
              background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16, padding: '36px 28px',
              transitionDelay: `${i * 0.1}s`
            }}>
              <p style={{
                fontFamily: 'var(--serif)', fontSize: 18, fontStyle: 'italic',
                color: 'var(--cream)', lineHeight: 1.5, marginBottom: 24
              }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--cream)' }}>{t.name}</p>
                <p style={{ fontSize: 13, color: 'var(--cream-faint)', marginTop: 4 }}>{t.place}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
