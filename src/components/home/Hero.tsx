import { Link } from 'react-router-dom';

// Note: You'll need to add a hero background image to src/assets/hero-bg.jpg
// For now, we'll use a gradient fallback

export default function Hero() {
  return (
    <section style={{
      position: 'relative',
      backgroundImage: 'url("https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      color: 'white',
      padding: '8rem 0',
    }}>
      {/* Dark overlay with reduced opacity */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        zIndex: 1,
      }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
        }}>
          <div style={{
            display: 'inline-block',
            marginBottom: '1.5rem',
          }}>
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.125rem',
              fontStyle: 'italic',
              color: 'var(--gold)',
              letterSpacing: '2px',
            }}>
              Building Reliable AI Technology Solutions
            </span>
          </div>
          
          <h1 style={{
             fontSize: 'clamp(1.75rem, 5vw, 3.5rem)',
            fontWeight: '400',
            marginBottom: '1rem',
            lineHeight: 1.2,
            fontFamily: 'var(--font-serif)',
          }}>
            AI for{' '}
            <span className="gold-italic">Schools, Businesses</span>
            <br />
            & Rehabilitation Centres
          </h1>
          
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--gray-300)',
            marginBottom: '2rem',
            lineHeight: 1.6,
            fontFamily: 'var(--font-serif)',
          }}>
            Empowering institutions across Africa with cutting-edge artificial intelligence 
            and digital transformation solutions.
          </p>
          <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
        }}></div>  
        
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/request-demo">
              <button className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
                Request a Demo →
              </button>
            </Link>
            <Link to="/solutions">
              <button className="btn btn-outline" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
                Explore Solutions
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}