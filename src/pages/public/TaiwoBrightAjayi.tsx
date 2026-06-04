import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';

// Import images
import taiwoImage from '../../assets/team/taiwo.png';

// Import project images (you'll need to add these to assets)
import digitalLiteracyImg from '../../assets/projects/graphics-design.jpeg';
import graphicsDesignImg from '../../assets/projects/graphics-design.png';
import webAppImg from '../../assets/projects/web-app.png';
import counselling from '../../assets/team/counselling(2).png';

export default function TaiwoBrightAjayi() {
  const projects = [
    {
      title: 'AI Videos & Counseling',
      description: 'Creating impactful AI-powered counseling content and motivational videos for mental health awareness.',
      image: counselling,
      link: 'https://www.youtube.com/@Livewithaprophet/shorts',
      category: 'Content Creation'
    },
    {
      title: 'Digital Literacy & Data Analytics Training',
      description: 'Empowering individuals with essential digital skills and data analysis capabilities for the modern workforce.',
      image: digitalLiteracyImg,
      link: '#',
      category: 'Education'
    },
    {
      title: 'Graphics Design Portfolio',
      description: 'Creative design work including branding, marketing materials, and visual identity development.',
      image: graphicsDesignImg,
      link: '#',
      category: 'Design'
    },
    {
      title: 'Web App Development',
      description: 'Building modern, responsive web applications with cutting-edge technologies.',
      image: webAppImg,
      link: '/',
      category: 'Development'
    }
  ];

  const skills = [
    'Data Analysis', 'AI Application Development', 'Website Development', 
    'Video Editing', 'AI Tutoring', 'Teaching (ICT, Math, Physics)', 
    'Counseling', 'Entrepreneurship', 'Project Management'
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
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}>
              {/* Profile Image */}
              <div>
                <div style={{
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: 'var(--gray-700)',
                  border: '3px solid var(--gold)',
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

              {/* Profile Info */}
              <div>
                <h1 style={{
                  fontSize: '2.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '0.5rem',
                }}>
                  Ajayi <span className="gold-italic">Taiwo Bright</span>
                </h1>
                <p className="gold-italic" style={{
                  fontSize: '1.1rem',
                  marginBottom: '1rem',
                }}>
                  Founder, Product Engineer | AI Application Developer | Educator
                </p>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.7,
                  color: 'var(--gray-300)',
                  maxWidth: '600px',
                }}>
                  Building reliable AI technology solutions for schools, businesses, and rehabilitation centres. 
                  Passionate about leveraging AI for social impact and educational transformation in Africa.
                </p>
                
                {/* Social Links */}
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  marginTop: '1.5rem',
                }}>
                  <a 
                    href="https://web.facebook.com/taiwo.bright.ajayi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: 'var(--gray-700)',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#1877F2';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--gray-700)';
                      e.currentTarget.style.color = 'white';
                    }}
                  >
                    📘 Facebook
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/taiwo-bright-ajayi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: 'var(--gray-700)',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#0A66C2';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--gray-700)';
                      e.currentTarget.style.color = 'white';
                    }}
                  >
                    🔗 LinkedIn
                  </a>
                  <a 
                    href="https://www.youtube.com/@Livewithaprophet/shorts" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: 'var(--gray-700)',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#FF0000';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--gray-700)';
                      e.currentTarget.style.color = 'white';
                    }}
                  >
                    📺 YouTube
                  </a>
                </div>
              </div>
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
                fontSize: '1.75rem',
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
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: '1rem',
                fontFamily: 'var(--font-serif)',
              }}>
                Ajayi Taiwo Bright is a Nigerian AI application developer, educator, and tech entrepreneur 
                based in Owerri, Nigeria. He serves as an ICT teacher at The Broadoak Schools while concurrently 
                serving as a NYSC corps member. Bright is the founder of <span className="gold-italic">BB AITECH</span>, an AI development 
                startup focused on creating innovative solutions for offices and businesses, and serves as an 
                online counselor with <span className="gold-italic">Live with a Prophet</span>, a counseling platform dedicated to 
                supporting broken-hearted individuals, depressed persons, separated families, and unreached communities.
              </p>

              <p style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                marginBottom: '1rem',
                fontFamily: 'var(--font-serif)',
              }}>
                Bright graduated from the Federal University of Technology, Akure (FUTA) with a 
                <span className="gold-italic"> B.Tech in Statistics (CGPA: 4.36/5.0)</span> and is currently pursuing an 
                <span className="gold-italic"> MSc in Financial Engineering</span> at WorldQuant University, USA. He is also a 
                fellow of the Jim Leech Mastercard Foundation Fellowship on Entrepreneurship.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section style={{
          backgroundColor: 'var(--gray-50)',
          padding: '4rem 0',
        }}>
          <div className="container">
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '2rem',
              textAlign: 'center',
            }}>
              Skills & <span className="gold-italic">Expertise</span>
            </h2>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
            }}>
              {skills.map((skill, idx) => (
                <span key={idx} style={{
                  backgroundColor: 'white',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '4px',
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
              fontSize: '1.75rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '2rem',
              textAlign: 'center',
            }}>
              Featured <span className="gold-italic">Work</span>
            </h2>
            <div className="grid grid-2" style={{ gap: '2rem' }}>
              {projects.map((project, idx) => (
                <div key={idx} className="card">
                  <div style={{
                    height: '200px',
                    backgroundColor: 'var(--gray-200)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    marginBottom: '1rem',
                  }}>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {project.title}
                  </h3>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--gold)',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {project.category}
                  </p>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--gray-600)',
                    marginBottom: '1rem',
                  }}>
                    {project.description}
                  </p>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--gold)',
                      fontSize: '0.85rem',
                    }}
                  >
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Experience Section */}
        <section style={{
          backgroundColor: 'var(--gray-50)',
          padding: '4rem 0',
        }}>
          <div className="container">
            <div className="grid grid-2" style={{ gap: '2rem' }}>
              {/* Education */}
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1.5rem',
                }}>
                  🎓 <span className="gold-italic">Education</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>MSc Financial Engineering</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>WorldQuant University, USA (In Progress)</p>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>B.Tech Statistics</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>FUTA, Akure | 2024 | CGPA: 4.36/5.0</p>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Jim Leech Mastercard Foundation Fellowship</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>Currently Enrolled</p>
                  </div>
                </div>
              </div>

              {/* Current Roles */}
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1.5rem',
                }}>
                  💼 <span className="gold-italic">Current Roles</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Founder & Product Engineer</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>BB AI Tech Solutions</p>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>ICT Teacher</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>The Broadoak Schools, Owerri</p>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Online Counselor</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>Live with a Prophet</p>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>NYSC Corps Member</h3>
                    <p className="gold-italic" style={{ fontSize: '0.85rem' }}>Owerri, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section style={{
          backgroundColor: 'var(--gold)',
          padding: '3rem 0',
          textAlign: 'center',
        }}>
          <div className="container">
            <h2 style={{
              fontSize: '1.75rem',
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