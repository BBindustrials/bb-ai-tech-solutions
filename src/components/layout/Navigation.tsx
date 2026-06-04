import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/solutions', label: 'Solutions' },
    { to: '/services', label: 'Services' },
    { to: '/industries', label: 'Industries' },
    { to: '/training', label: 'Training' },
    { to: '/blog', label: 'Insights' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backgroundColor: 'var(--white)',
      borderBottom: '1px solid var(--gray-200)',
      backdropFilter: 'blur(10px)',
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 0',
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{
              width: '45px',
              height: '45px',
              backgroundColor: 'var(--gold)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '1.25rem',
              color: 'var(--charcoal)',
              fontFamily: 'var(--font-sans)',
            }}>
              BB
            </div>
            <div>
              <div style={{ 
                fontWeight: '400', 
                fontSize: '1.125rem', 
                color: 'var(--charcoal)', 
                fontFamily: 'var(--font-serif)',
                letterSpacing: '0.5px',
              }}>
                BB AI TECH
              </div>
              <div style={{ 
                fontSize: '0.7rem', 
                color: 'var(--gold)', 
                fontStyle: 'italic',
                fontFamily: 'var(--font-serif)',
              }}>
                Solutions
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu" style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  style={{
                    color: 'var(--gray-700)',
                    fontWeight: '400',
                    fontFamily: 'var(--font-serif)',
                    transition: 'color 0.2s ease',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-700)'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link to="/request-demo">
              <button className="btn btn-primary" style={{ 
                padding: '0.6rem 1.25rem', 
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
              }}>
                Request Demo
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-menu-button"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: 'var(--charcoal)',
            }}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        <div 
          className="mobile-menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            padding: '1rem 0',
            gap: '0.75rem',
            borderTop: '1px solid var(--gray-200)',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{ 
                padding: '0.5rem 0', 
                color: 'var(--gray-700)',
                fontFamily: 'var(--font-serif)',
                textDecoration: 'none',
                fontSize: '1rem',
              }}
              onClick={() => setIsMobileMenuOpen(false)}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-700)'}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/request-demo" onClick={() => setIsMobileMenuOpen(false)}>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
              Request Demo
            </button>
          </Link>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-button {
            display: block !important;
          }
          .mobile-menu {
            display: flex !important;
          }
        }
        
        @media (min-width: 769px) {
          .desktop-menu {
            display: flex !important;
          }
          .mobile-menu-button {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}