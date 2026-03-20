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
          }}>Your kitchen deserves better than paper.</h2>

          <p style={{
            fontSize: 17, color: 'var(--cream-dim)', fontWeight: 300,
            maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.6
          }}>
            Get 14 days free. See why 450+ restaurants choose Ember.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
            <a href="https://sous-frontend.vercel.app" className="btn-primary" style={{ fontSize: 18, padding: '18px 44px' }}>
              Start Your Free Trial
            </a>
            <a href="mailto:johnmercurio151@gmail.com?subject=Ember Demo Request" className="btn-outline">
              Schedule a Demo
            </a>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: 40, maxWidth: 480, margin: '0 auto'
          }}>
            <p style={{
              fontSize: 14, color: 'var(--cream-faint)', marginBottom: 16, fontWeight: 400
            }}>
              Or get notified when we launch new features:
            </p>

            {submitted ? (
              <div style={{
                padding: '16px 28px', background: 'rgba(184,146,42,0.12)',
                border: '1px solid rgba(184,146,42,0.3)', borderRadius: 16,
                display: 'inline-block'
              }}>
                <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--gold)' }}>
                  You're on the list!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{
                display: 'flex', gap: 12, maxWidth: 420, margin: '0 auto',
                flexWrap: 'wrap', justifyContent: 'center'
              }}>
                <input
                  type="email"
                  required
                  placeholder="you@restaurant.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    flex: 1, minWidth: 220, padding: '14px 18px',
                    background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 50, color: 'var(--cream)',
                    fontSize: 14, fontFamily: 'var(--sans)',
                    outline: 'none', transition: 'border-color 0.2s'
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
                <button type="submit" className="btn-outline" disabled={loading} style={{ padding: '14px 24px', fontSize: 14 }}>
                  {loading ? '...' : 'Notify Me'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
