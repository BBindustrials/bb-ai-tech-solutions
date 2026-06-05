/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Check if mobile on window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
    <>
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backgroundColor: 'var(--white)',
        borderBottom: '1px solid var(--gray-200)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      }}>
        <div className="container" style={{ padding: '0 1rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.75rem 0',
            minHeight: '70px',
          }}>
            {/* Logo */}
            <Link to="/" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              textDecoration: 'none',
              flexShrink: 0,
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'var(--gold)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '1rem',
                color: 'var(--charcoal)',
                fontFamily: 'var(--font-sans)',
              }}>
                BB
              </div>
              <div>
                <div style={{ 
                  fontWeight: '400', 
                  fontSize: '0.9rem', 
                  color: 'var(--charcoal)', 
                  fontFamily: 'var(--font-serif)',
                  letterSpacing: '0.5px',
                }}>
                  BB AI TECH
                </div>
                <div style={{ 
                  fontSize: '0.6rem', 
                  color: 'var(--gold)', 
                  fontStyle: 'italic',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Solutions
                </div>
              </div>
            </Link>

            {/* Desktop Menu */}
            {!isMobile && (
              <div style={{
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    style={{
                      color: location.pathname === link.to ? 'var(--gold)' : 'var(--gray-700)',
                      fontWeight: location.pathname === link.to ? '500' : '400',
                      fontFamily: 'var(--font-serif)',
                      transition: 'color 0.2s ease',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = location.pathname === link.to ? 'var(--gold)' : 'var(--gray-700)'}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            {/* Desktop CTA Button */}
            {!isMobile && (
              <Link to="/request-demo" style={{ flexShrink: 0 }}>
                <button className="btn btn-primary" style={{ 
                  padding: '0.5rem 1rem', 
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-sans)',
                  whiteSpace: 'nowrap',
                }}>
                  Request Demo
                </button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--charcoal)',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '44px',
                  height: '44px',
                  borderRadius: '8px',
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--gray-100)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? '✕' : '☰'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                zIndex: 999,
              }}
            />
            
            {/* Mobile Menu Panel */}
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              bottom: 0,
              width: '280px',
              backgroundColor: 'white',
              zIndex: 1000,
              boxShadow: '2px 0 12px rgba(0,0,0,0.15)',
              transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
              transition: 'transform 0.3s ease',
              overflowY: 'auto',
            }}>
              {/* Mobile Menu Header */}
              <div style={{
                padding: '1rem',
                borderBottom: '1px solid var(--gray-200)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <div style={{
                  width: '35px',
                  height: '35px',
                  backgroundColor: 'var(--gold)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  color: 'var(--charcoal)',
                }}>
                  BB
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.25rem',
                    cursor: 'pointer',
                    padding: '0.5rem',
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Mobile Menu Links */}
              <div style={{ padding: '1rem 0' }}>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: 'block',
                      padding: '0.75rem 1rem',
                      color: location.pathname === link.to ? 'var(--gold)' : 'var(--gray-700)',
                      fontWeight: location.pathname === link.to ? '500' : '400',
                      fontFamily: 'var(--font-serif)',
                      textDecoration: 'none',
                      fontSize: '1rem',
                      borderLeft: location.pathname === link.to ? `3px solid var(--gold)` : '3px solid transparent',
                      transition: 'background-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--gray-50)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Menu CTA */}
              <div style={{ padding: '1rem', borderTop: '1px solid var(--gray-200)' }}>
                <Link to="/request-demo" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="btn btn-primary" style={{ width: '100%' }}>
                    Request Demo
                  </button>
                </Link>
              </div>
            </div>
          </>
        )}
      </nav>

      {/* Global styles for mobile responsiveness */}
      <style>{`
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
          
          .section {
            padding: 2rem 0 !important;
          }
          
          h1 {
            font-size: 2rem !important;
          }
          
          h2 {
            font-size: 1.5rem !important;
          }
          
          .grid-2, .grid-3, .grid-4 {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          
          .card {
            padding: 1rem !important;
          }
        }
      `}</style>
    </>
  );
}