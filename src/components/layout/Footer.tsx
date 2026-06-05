import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Social media configuration with real logo URLs
  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/profile.php?id=61581528795068',
      logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg',
      color: '#1877F2',
      hoverColor: '#1877F2'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/bb_aitech/',
      logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg',
      color: '#E4405F',
      hoverColor: '#E4405F'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/bb-aitech-solutions/',
      logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg',
      color: '#0A66C2',
      hoverColor: '#0A66C2'
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/channel/UCrCfAdEqSKpGOkKTRqBtN-g',
      logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/youtube.svg',
      color: '#FF0000',
      hoverColor: '#FF0000'
    }
  ];

  return (
    <footer style={{
      backgroundColor: 'var(--charcoal)',
      color: 'var(--gray-400)',
      padding: '3rem 0 2rem',
      marginTop: '4rem',
    }}>
      <div className="container">
        {/* Footer Grid - Desktop: 4 columns, Mobile: 1 column with center alignment */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
          marginBottom: '3rem',
        }}
        className="footer-grid">
          
          {/* Company Info */}
          <div className="footer-company">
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
          <div className="footer-products">
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              AI Solutions
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/bb-edtech-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)', transition: 'color 0.2s ease' }}>
                  BB EDTECH AI
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/justcbt-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)', transition: 'color 0.2s ease' }}>
                  JustCBT AI
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/teach-idd" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)', transition: 'color 0.2s ease' }}>
                  TEACH IDD
                </Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link to="/solutions/heart-ai" style={{ fontSize: '0.875rem', fontFamily: 'var(--font-serif)', transition: 'color 0.2s ease' }}>
                  HEART AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info - Centered on mobile */}
          <div className="footer-contact">
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              Contact
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                <a href="mailto:bbaitechofficial@gmail.com" style={{ color: 'var(--gray-400)', textDecoration: 'none', transition: 'color 0.2s ease' }}>
                  📧 bbaitechofficial@gmail.com
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)' }}>
                <a href="tel:+2348130458020" style={{ color: 'var(--gray-400)', textDecoration: 'none', transition: 'color 0.2s ease' }}>
                  📞 08130458020
                </a>
              </li>
              <li style={{ marginBottom: '0.75rem', fontSize: '0.875rem', fontFamily: 'var(--font-serif)', lineHeight: 1.5 }}>
                📍 No. 1, Iremo Street,
                <br />
                Odo Ado, Ado Ekiti,
                <br />
                Ekiti State, Nigeria
              </li>
            </ul>
          </div>

          {/* Social Links with Real Logos */}
          <div className="footer-social">
            <h4 style={{ color: 'white', marginBottom: '1rem', fontSize: '1rem', fontWeight: '400' }}>
              Connect With Us
            </h4>
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
            className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'var(--gray-800)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = social.color;
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--gray-800)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <img
                    src={social.logo}
                    alt={social.name}
                    style={{
                      width: '20px',
                      height: '20px',
                      filter: 'brightness(0) invert(1)',
                    }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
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

      {/* Responsive Styles for Mobile */}
      <style>{`
        @media (max-width: 768px) {
          /* Convert footer to single column on mobile */
          .footer-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 2rem !important;
            text-align: center !important;
          }
          
          /* Center company info on mobile */
          .footer-company {
            text-align: center !important;
          }
          
          .footer-company > div {
            justify-content: center !important;
          }
          
          /* Center product links on mobile */
          .footer-products ul {
            text-align: center !important;
          }
          
          /* Center contact info on mobile */
          .footer-contact ul {
            text-align: center !important;
          }
          
          /* Center social icons on mobile */
          .footer-social {
            text-align: center !important;
          }
          
          .social-icons {
            justify-content: center !important;
          }
        }
        
        /* Hover effects for all links */
        .footer-products a:hover,
        .footer-contact a:hover {
          color: var(--gold) !important;
        }
      `}</style>
    </footer>
  );
}