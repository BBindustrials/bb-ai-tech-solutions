import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';

// Import team images
import taiwoImage from '../../assets/team/taiwo.png';
import kehindeImage from '../../assets/team/kehinde.png';
import pelumiImage from '../../assets/team/pelumi.jpeg';
import blessingImage from '../../assets/team/blessing.jpeg';

export default function About() {
  const teamMembers = [
    {
      name: 'Ajayi Taiwo Bright',
      role: 'Founder, Product Engineer',
      image: taiwoImage,
      bio: 'AI application developer and educator leading product innovation at BB AI Tech Solutions.'
    },
    {
      name: 'Ajayi Kehinde Best',
      role: 'Education Content Associate',
      image: kehindeImage,
      bio: 'Curriculum development specialist creating engaging educational content for AI literacy programs.'
    },
    {
      name: 'Akanji Pelumi',
      role: 'Digital Content & Media Support',
      image: pelumiImage,
      bio: 'Creative content producer managing digital media and visual storytelling.'
    },
    {
      name: 'Adegbola Blessing',
      role: 'Community & Social Media Manager',
      image: blessingImage,
      bio: 'Community builder and social media strategist driving engagement and brand presence.'
    }
  ];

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
            <h1 style={{
              fontSize: '3rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '1rem',
            }}>
              About <span className="gold-italic">BB AI Tech Solutions</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '700px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
            }}>
              Building Reliable AI Technology Solutions for Schools, Businesses & Rehabilitation Centres
            </p>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="section">
          <div className="container">
            <div style={{
              maxWidth: '800px',
              margin: '0 auto',
              textAlign: 'center',
              marginBottom: '3rem',
            }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Our <span className="gold-italic">Story</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto 1.5rem',
              }} />
            </div>

            <div style={{
              maxWidth: '800px',
              margin: '0 auto',
            }}>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-serif)',
              }}>
                BB AI Tech Solutions was founded with a singular vision: to make <span className="gold-italic">artificial intelligence accessible, practical, and transformative</span> for African institutions. We recognized that while AI was revolutionizing industries globally, many schools, businesses, and healthcare facilities in Nigeria lacked the tools and expertise to leverage this technology.
              </p>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-serif)',
              }}>
                Our name — <span className="gold-italic">BB AI Tech Solutions</span> — reflects our commitment to Building Brilliance through Artificial Intelligence. We don't just develop technology; we build solutions that address real challenges: exam anxiety, manual grading stress, personalized learning for students with disabilities, and healthcare monitoring for TB survivors.
              </p>
              <p style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-serif)',
              }}>
                Today, we stand at the intersection of <span className="gold-italic">innovation and impact</span>, serving educational institutions, businesses, and healthcare providers across Nigeria. Our flagship product, BB EDTECH AI, is already transforming how students prepare for high-stakes examinations.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section style={{
          backgroundColor: 'var(--gray-50)',
          padding: '4rem 0',
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
            }}>
              <div style={{
                textAlign: 'center',
                padding: '2rem',
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                }}>
                  🎯
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1rem',
                }}>
                  Our <span className="gold-italic">Mission</span>
                </h3>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--gray-600)',
                  fontFamily: 'var(--font-serif)',
                }}>
                  To leverage artificial intelligence and technology as tools for transforming businesses, 
                  empowering individuals through education, and bringing hope to communities through 
                  compassionate service.
                </p>
              </div>
              <div style={{
                textAlign: 'center',
                padding: '2rem',
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem',
                }}>
                  👁️
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1rem',
                }}>
                  Our <span className="gold-italic">Vision</span>
                </h3>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--gray-600)',
                  fontFamily: 'var(--font-serif)',
                }}>
                  To become Africa's leading provider of reliable AI technology solutions, recognized 
                  for innovation, integrity, and measurable impact across education, healthcare, and 
                  business sectors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Team Section */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Meet <span className="gold-italic">Our Team</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-4" style={{ gap: '2rem' }}>
              {teamMembers.map((member, idx) => (
                <div key={idx} className="card" style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 1rem',
                    backgroundColor: 'var(--gray-200)',
                  }}>
                    <img 
                      src={member.image} 
                      alt={member.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    marginBottom: '0.25rem',
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {member.name}
                  </h3>
                  <p className="gold-italic" style={{
                    fontSize: '0.85rem',
                    marginBottom: '0.5rem',
                  }}>
                    {member.role}
                  </p>
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'var(--gray-600)',
                  }}>
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>

            {/* Planned Hires */}
            <div style={{
              marginTop: '3rem',
              textAlign: 'center',
              padding: '2rem',
              backgroundColor: 'var(--gray-50)',
              borderRadius: '12px',
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                🚀 <span className="gold-italic">Planned Key Hires</span>
              </h3>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2rem',
                flexWrap: 'wrap',
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 'white',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                }}>
                  Education Partnerships Manager
                </span>
                <span style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 'white',
                  borderRadius: '4px',
                  fontSize: '0.9rem',
                }}>
                  Student (Community) Ambassadors
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section - Short Summary with Link */}
        <section style={{
          backgroundColor: 'var(--charcoal)',
          color: 'white',
          padding: '4rem 0',
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}>
              {/* Founder Image */}
              <div>
                <div style={{
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: 'var(--gray-700)',
                }}>
                  <img 
                    src={taiwoImage} 
                    alt="Ajayi Taiwo Bright"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              </div>

              {/* Founder Info */}
              <div>
                <h2 style={{
                  fontSize: '2rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '0.5rem',
                }}>
                  Meet the <span className="gold-italic">Founder</span>
                </h2>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Ajayi Taiwo Bright
                </h3>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-serif)',
                }}>
                  Ajayi Taiwo Bright is a Nigerian AI application developer, educator, and tech entrepreneur 
                  based in Owerri, Nigeria. As founder of <span className="gold-italic">BB AITECH</span>, he leads product innovation 
                  and develops AI solutions for schools, businesses, and healthcare institutions.
                </p>
                <Link to="/taiwo-bright-ajayi">
                  <button className="btn btn-outline">
                    Learn More About the Founder →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}