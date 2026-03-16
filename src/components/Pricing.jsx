const plans = [
  {
    name: 'Starter',
    price: 49,
    period: '/mo',
    desc: 'Perfect for a single location getting organized.',
    features: [
      'Opening & closing checklists',
      'Sidework assignments',
      'Recipe management',
      'Prep lists & par tracking',
      'Team chat & announcements',
      'One-link staff access',
      'AI-powered setup',
      '1 location'
    ],
    cta: 'Start Free Trial',
    accent: false
  },
  {
    name: 'Pro',
    price: 99,
    period: '/mo',
    desc: 'For serious operators who want full kitchen control.',
    badge: 'Most Popular',
    features: [
      'Everything in Starter, plus:',
      'Temperature logging & alerts',
      'Completion reporting dashboard',
      'Recipe costing calculator',
      'Food waste tracking',
      'Staff training tracker',
      'CSV & PDF export',
      'Up to 5 locations'
    ],
    cta: 'Start Free Trial',
    accent: true
  },
  {
    name: 'Enterprise',
    price: null,
    period: '',
    desc: 'Multi-location chains with custom needs.',
    features: [
      'Everything in Pro, plus:',
      'Unlimited locations',
      'Multi-location dashboard',
      'Toast POS integration',
      'Health inspection prep mode',
      'Custom checklist templates',
      'Priority support',
      'Dedicated onboarding'
    ],
    cta: 'Contact Us',
    accent: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" style={{
      background: 'linear-gradient(180deg, var(--bg-dark) 0%, #0D1F15 50%, var(--bg-dark) 100%)'
    }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{
            fontSize: 13, fontWeight: 600, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16
          }}>Pricing</p>
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1, marginBottom: 16
          }}>Simple pricing.<br />No surprises.</h2>
          <p style={{
            fontSize: 17, color: 'var(--cream-dim)', fontWeight: 300,
            maxWidth: 480, margin: '0 auto', lineHeight: 1.6
          }}>
            14-day free trial on all plans. No credit card required.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          maxWidth: 960,
          margin: '0 auto'
        }}>
          {plans.map((plan, i) => (
            <div key={i} className="reveal" style={{
              background: plan.accent ? 'linear-gradient(180deg, #1A3D28 0%, var(--bg-card) 100%)' : 'var(--bg-card)',
              border: plan.accent ? '1.5px solid rgba(184,146,42,0.4)' : '1px solid rgba(255,255,255,0.06)',
              borderRadius: 20,
              padding: '40px 32px',
              position: 'relative',
              overflow: 'hidden',
              transitionDelay: `${i * 0.1}s`,
              display: 'flex',
              flexDirection: 'column'
            }}>
              {plan.accent && (
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: 3, background: 'linear-gradient(90deg, var(--gold), var(--green-mid))'
                }} />
              )}

              {plan.badge && (
                <span style={{
                  position: 'absolute', top: 16, right: 16,
                  padding: '4px 12px', background: 'rgba(184,146,42,0.15)',
                  border: '1px solid rgba(184,146,42,0.3)', borderRadius: 20,
                  fontSize: 12, fontWeight: 600, color: 'var(--gold)',
                  letterSpacing: '0.04em'
                }}>{plan.badge}</span>
              )}

              <h3 style={{
                fontSize: 22, fontWeight: 700, color: 'var(--cream)', marginBottom: 8
              }}>{plan.name}</h3>

              <div style={{ marginBottom: 16 }}>
                {plan.price !== null ? (
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span style={{ fontSize: 48, fontWeight: 700, color: 'var(--cream)', lineHeight: 1 }}>
                      ${plan.price}
                    </span>
                    <span style={{ fontSize: 16, color: 'var(--cream-faint)', fontWeight: 400 }}>
                      {plan.period}
                    </span>
                  </span>
                ) : (
                  <span style={{ fontSize: 32, fontWeight: 700, color: 'var(--cream)', lineHeight: 1.3 }}>
                    Custom
                  </span>
                )}
              </div>

              <p style={{
                fontSize: 15, color: 'var(--cream-faint)', fontWeight: 300,
                lineHeight: 1.5, marginBottom: 28
              }}>{plan.desc}</p>

              <ul style={{
                listStyle: 'none', padding: 0, margin: '0 0 32px',
                flex: 1
              }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{
                    display: 'flex', gap: 10, alignItems: 'flex-start',
                    padding: '7px 0', fontSize: 14, color: 'var(--cream-dim)',
                    lineHeight: 1.5
                  }}>
                    <span style={{
                      color: f.startsWith('Everything') ? 'var(--gold)' : 'var(--green-mid)',
                      fontSize: 14, flexShrink: 0, marginTop: 2
                    }}>
                      {f.startsWith('Everything') ? '★' : '✓'}
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={plan.price !== null ? 'https://sous-frontend.vercel.app' : 'mailto:johnmercurio151@gmail.com?subject=Ember Enterprise Inquiry'}
                className={plan.accent ? 'btn-primary' : 'btn-outline'}
                style={{
                  width: '100%', justifyContent: 'center',
                  padding: plan.accent ? '16px 36px' : '14px 32px'
                }}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
