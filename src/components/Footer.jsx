export default function Footer() {
  return (
    <footer style={{
      padding: '48px 24px', borderTop: '1px solid rgba(255,255,255,0.06)',
      textAlign: 'center'
    }}>
      <div className="container">
        <p style={{
          fontFamily: 'var(--serif)', fontSize: 24, fontWeight: 600,
          color: 'var(--gold)', marginBottom: 12
        }}>Ember</p>
        <p style={{
          fontSize: 14, color: 'var(--cream-faint)', fontWeight: 300,
          marginBottom: 24
        }}>
          Built for kitchens, by people who've worked in them.
        </p>
        <p style={{
          fontSize: 12, color: 'rgba(247,244,239,0.25)'
        }}>
          &copy; {new Date().getFullYear()} Ember. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
