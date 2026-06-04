import { Link } from 'react-router-dom';

export default function CTASection() {
  return (
    <section style={{
      backgroundColor: 'var(--charcoal)',
      padding: '5rem 0',
      textAlign: 'center',
    }}>
      <div className="container">
        <h2 style={{
          fontSize: '2.5rem',
          color: 'white',
          marginBottom: '1rem',
        }}>
          Ready to Transform Your Organization with AI?
        </h2>
        <p style={{
          fontSize: '1.125rem',
          color: 'var(--gray-400)',
          maxWidth: '600px',
          margin: '0 auto 2rem',
        }}>
          Join leading schools, businesses, and healthcare institutions leveraging our AI solutions
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/request-demo">
            <button className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Request a Demo →
            </button>
          </Link>
          <Link to="/contact">
            <button className="btn btn-outline" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
              Contact Sales
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}