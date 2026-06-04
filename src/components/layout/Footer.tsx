import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--charcoal)',
      color: 'var(--gray-400)',
      padding: '3rem 0 2rem',
      marginTop: '4rem',
    }}>
      <div className="container">
        <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
          {/* Company Info */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
            }}>
              <div style={{
                width: '45px',
                height: '45px',
                backgroundColor: 'var(--gold)',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: 'var(--charcoal)',
                fontFamily: 'var(--font-sans)',
              }}>
                BB
              </div>
              <div>
                <div style={{ fontWeight: 'bold', color: 'white', fontFamily: 'var(--font-sans)' }}>
                  BB AI TECH
                </div>
                <div style={{ fontSize: '0.7rem', fontStyle: 'italic', color: 'var(--gold)' }}>
                  Solutions
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, fontFamily: 'var(--font-serif)' }}>
              Building Reliable AI Technology Solutions for Schools, Businesses & Rehabilitation Centres
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              AI Solutions
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/bb-edtech-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                  BB EDTECH AI
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/justcbt-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                  JustCBT AI
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/teach-idd" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                  TEACH IDD
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/heart-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                  HEART AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              Contact
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                📧 <a href="mailto:bbaitechofficial@gmail.com" style={{ color: 'var(--gray-400)' }}>bbaitechofficial@gmail.com</a>
              </li>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                📞 <a href="tel:+2348130458020" style={{ color: 'var(--gray-400)' }}>08130458020</a>
              </li>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)', lineHeight: 1.5 }}>
                📍 No. 1, Iremo Street,
                Odo Ado, Ado Ekiti,
                Ekiti State, Nigeria
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              Connect With Us
            </h4>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="https://web.facebook.com/profile.php?id=61581528795068" target="_blank" rel="noopener noreferrer" style={{
                color: 'var(--gray-400)',
                fontSize: '0.875rem',
                transition: 'color 0.2s ease',
              }}>
                Facebook
              </a>
              <a href="https://www.instagram.com/bb_aitech/" target="_blank" rel="noopener noreferrer" style={{
                color: 'var(--gray-400)',
                fontSize: '0.875rem',
                transition: 'color 0.2s ease',
              }}>
                Instagram
              </a>
              <a href="https://www.linkedin.com/company/bb-aitech-solutions/" target="_blank" rel="noopener noreferrer" style={{
                color: 'var(--gray-400)',
                fontSize: '0.875rem',
                transition: 'color 0.2s ease',
              }}>
                LinkedIn
              </a>
              <a href="https://www.youtube.com/channel/UCrCfAdEqSKpGOkKTRqBtN-g" target="_blank" rel="noopener noreferrer" style={{
                color: 'var(--gray-400)',
                fontSize: '0.875rem',
                transition: 'color 0.2s ease',
              }}>
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--gray-800)',
          paddingTop: '2rem',
          textAlign: 'center',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-serif)',
        }}>
          <p>© {currentYear} BB AI Tech Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}