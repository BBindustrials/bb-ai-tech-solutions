import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';

export default function FounderPortfolio() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section style={{
          backgroundColor: 'var(--charcoal)',
          color: 'white',
          padding: '4rem 0',
          textAlign: 'center',
        }}>
          <div className="container">
            <div style={{
              width: '150px',
              height: '150px',
              backgroundColor: 'var(--gold)',
              borderRadius: '50%',
              margin: '0 auto 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              overflow: 'hidden',
            }}>
              👨‍💻
            </div>
            <h1 style={{
              fontSize: '3rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '0.5rem',
            }}>
              Ajayi <span className="gold-italic">Taiwo Bright</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gold)',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              marginBottom: '1rem',
            }}>
              Founder & Product Engineer | AI Developer | Educator
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://web.facebook.com/taiwo.bright.ajayi" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '4px',
                transition: 'background-color 0.2s ease',
              }}>
                Facebook
              </a>
              <a href="https://www.linkedin.com/in/taiwo-bright-ajayi" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '4px',
                transition: 'background-color 0.2s ease',
              }}>
                LinkedIn
              </a>
              <a href="https://www.youtube.com/@Livewithaprophet/shorts" target="_blank" rel="noopener noreferrer" style={{
                color: 'white',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderRadius: '4px',
                transition: 'background-color 0.2s ease',
              }}>
                YouTube (Counseling)
              </a>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="section">
          <div className="container">
            <div style={{
              maxWidth: '800px',
              margin: '0 auto',
            }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
                textAlign: 'center',
              }}>
                Professional <span className="gold-italic">Overview</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto 2rem',
              }} />
              
              <p style={{
                fontSize: '1.05rem',
                lineHeight: 1.7,
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-serif)',
              }}>
                <span className="gold-italic">Ajayi Taiwo Bright</span> is a Nigerian AI application developer, educator, and tech entrepreneur 
                based in Owerri, Nigeria. He serves as an ICT teacher at The Broadoak Schools while concurrently 
                serving as a NYSC corps member. Bright is the founder of <span className="gold-italic">BB AITECH</span>, an AI development startup 
                focused on creating innovative solutions for offices and businesses.
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                backgroundColor: 'var(--gray-50)',
                padding: '1.5rem',
                borderRadius: '12px',
                marginTop: '1.5rem',
              }}>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>📍 Base</p>
                  <p style={{ fontWeight: '500' }}>Owerri, Nigeria</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>🎓 Education</p>
                  <p style={{ fontWeight: '500' }}>B.Tech Statistics, FUTA<br />MSc Financial Eng (WQU - In View)</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>💼 Current Role</p>
                  <p style={{ fontWeight: '500' }}>AI Developer & ICT Teacher<br />NYSC Corps Member</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section style={{ backgroundColor: 'var(--gray-50)', padding: '4rem 0' }}>
          <div className="container">
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '1rem',
              textAlign: 'center',
            }}>
              Skills & <span className="gold-italic">Expertise</span>
            </h2>
            <div style={{
              width: '60px',
              height: '2px',
              backgroundColor: 'var(--gold)',
              margin: '0 auto 2rem',
            }} />
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              {[
                'Data Analysis', 'AI Application Development', 'Website Development', 
                'Video Editing', 'AI Tutoring', 'Teaching (ICT, Math, Physics)', 
                'Counseling', 'Entrepreneurship', 'Project Management'
              ].map((skill, idx) => (
                <span key={idx} style={{
                  backgroundColor: 'white',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '30px',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-serif)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="section">
          <div className="container">
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '1rem',
              textAlign: 'center',
            }}>
              Featured <span className="gold-italic">Projects</span>
            </h2>
            <div style={{
              width: '60px',
              height: '2px',
              backgroundColor: 'var(--gold)',
              margin: '0 auto 2rem',
            }} />

            <div className="grid grid-2" style={{ gap: '2rem' }}>
              {/* AI Videos/Counseling */}
              <div className="card">
                <div style={{
                  backgroundColor: 'var(--gray-100)',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  marginBottom: '1rem',
                }}>
                  <span style={{ fontSize: '3rem' }}>🎥</span>
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  AI Videos & Counseling
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  Counseling content and AI-generated videos for mental health awareness and spiritual support.
                </p>
                <a href="https://www.youtube.com/@Livewithaprophet/shorts" target="_blank" rel="noopener noreferrer" style={{
                  color: 'var(--gold)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                }}>
                  Watch on YouTube →
                </a>
              </div>

              {/* Digital Literacy & Data Analytics Training */}
              <div className="card">
                <div style={{
                  backgroundColor: 'var(--gray-100)',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  marginBottom: '1rem',
                }}>
                  <span style={{ fontSize: '3rem' }}>📊</span>
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Digital Literacy & Data Analytics Training
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  Training programs empowering individuals with digital skills and data analysis capabilities.
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>📸 Training photos available</span>
              </div>

              {/* Graphics Design */}
              <div className="card">
                <div style={{
                  backgroundColor: 'var(--gray-100)',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  marginBottom: '1rem',
                }}>
                  <span style={{ fontSize: '3rem' }}>🎨</span>
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Graphics Design
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  Professional graphics design work including logos, banners, and marketing materials.
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>📸 Design portfolio available</span>
              </div>

              {/* Web App Development */}
              <div className="card">
                <div style={{
                  backgroundColor: 'var(--gray-100)',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  marginBottom: '1rem',
                }}>
                  <span style={{ fontSize: '3rem' }}>💻</span>
                </div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Web App Development
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  Modern, responsive web applications built with React, TypeScript, and Supabase.
                </p>
                <Link to="/" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: '0.9rem' }}>
                  View BB AI Tech Platform →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Journey */}
        <section style={{ backgroundColor: 'var(--gray-50)', padding: '4rem 0' }}>
          <div className="container">
            <div className="grid grid-2" style={{ gap: '3rem' }}>
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1rem',
                }}>
                  💼 Experience
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>ICT Teacher</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>The Broadoak Schools, Owerri</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Teaching Digital Technologies to students</p>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>AI Application Developer</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>BB AITECH</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Custom AI solutions for businesses and offices</p>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>NYSC Corps Member</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Owerri, Nigeria</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>National Service</p>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Online Counselor</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Live with a Prophet</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Supporting broken-hearted individuals and families</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1rem',
                }}>
                  🎓 Education
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>MSc Financial Engineering</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>WorldQuant University, USA</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>In Progress</p>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>B.Tech Statistics</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>FUTA, Akure | 2024</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>CGPA: 4.36/5.0 (Second Class Upper Honours)</p>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Jim Leech Mastercard Foundation Fellowship</h4>
                    <p className="gold-italic" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Currently Enrolled</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Entrepreneurship Fellowship</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section style={{
          backgroundColor: 'var(--gold)',
          padding: '3rem 0',
          textAlign: 'center',
        }}>
          <div className="container">
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              color: 'var(--charcoal)',
              marginBottom: '1rem',
            }}>
              Let's <span style={{ fontStyle: 'italic' }}>Collaborate</span>
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--charcoal)',
              maxWidth: '500px',
              margin: '0 auto 1.5rem',
            }}>
              Open for speaking engagements, partnerships, and innovative projects.
            </p>
            <Link to="/contact">
              <button className="btn btn-secondary" style={{
                backgroundColor: 'var(--charcoal)',
                color: 'white',
                border: 'none',
              }}>
                Get in Touch →
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}