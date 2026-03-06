import { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch('https://formspree.io/f/xpwzgkrj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
    setLoading(false);
  }

  return (
    <section id="get-started" style={{
      background: 'linear-gradient(180deg, var(--bg-dark) 0%, #0A1610 100%)'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="reveal">
          <h2 style={{
            fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 600, color: 'var(--cream)', lineHeight: 1.1,
            marginBottom: 16
          }}>Ready to run a tighter kitchen?</h2>

          <p style={{
            fontSize: 17, color: 'var(--cream-dim)', fontWeight: 300,
            maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.6
          }}>
            Get early access to Ember. Free for your first restaurant.
          </p>

          {submitted ? (
            <div style={{
              padding: '20px 32px', background: 'rgba(184,146,42,0.12)',
              border: '1px solid rgba(184,146,42,0.3)', borderRadius: 16,
              display: 'inline-block'
            }}>
              <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--gold)' }}>
                You're on the list!
              </p>
              <p style={{ fontSize: 14, color: 'var(--cream-faint)', marginTop: 6 }}>
                We'll reach out when your kitchen is ready.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{
              display: 'flex', gap: 12, maxWidth: 460, margin: '0 auto',
              flexWrap: 'wrap', justifyContent: 'center'
            }}>
              <input
                type="email"
                required
                placeholder="you@restaurant.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  flex: 1, minWidth: 240, padding: '16px 20px',
                  background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 50, color: 'var(--cream)',
                  fontSize: 15, fontFamily: 'var(--sans)',
                  outline: 'none', transition: 'border-color 0.2s'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Sending...' : 'Get Early Access'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
