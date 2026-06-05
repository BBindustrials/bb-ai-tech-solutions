import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';

// Import client logos (you'll need to add these images to your assets)
import broadOakLogo from '../../assets/clients/broadoak-logo.png';
import imsLogo from '../../assets/clients/ims-logo.jpeg';
import sucproLogo from '../../assets/clients/sucpro-logo.jpeg';

export default function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const industries = [
    {
      id: 'education',
      title: 'Education',
      icon: '🎓',
      description: 'Transforming how students learn and teachers teach with AI-powered educational tools.',
      solutions: [
        'AI-powered exam preparation (BB EDTECH AI)',
        'Computer-based testing platforms (JustCBT AI)',
        'Personalized learning for students with IDD (TEACH IDD)',
        'Digital literacy programs for students and teachers',
        'School management automation'
      ],
      benefits: [
        'Improve student exam performance',
        'Reduce teacher grading workload',
        'Personalize learning at scale',
        'Track student progress in real-time',
        'Automate administrative tasks'
      ],
      caseStudy: {
        client: 'The Broadoak Schools',
        result: 'Improved student exam scores by 35% using BB EDTECH AI for exam preparation.'
      }
    },
    {
      id: 'government',
      title: 'Government & Public Sector',
      icon: '🏛️',
      description: 'Empowering government agencies with data-driven solutions and efficient service delivery systems.',
      solutions: [
        'Data analysis and reporting systems',
        'Citizen service automation',
        'Policy impact analytics',
        'Training programs for government workers',
        'Digital transformation consulting'
      ],
      benefits: [
        'Improve service delivery efficiency',
        'Data-driven policy making',
        'Reduce operational costs',
        'Enhance transparency and accountability',
        'Upskill government workforce'
      ],
      caseStudy: {
        client: 'Imo State Housing Corporation',
        result: 'Streamlined housing data management and improved service delivery for citizens.'
      }
    },
    {
      id: 'corporate',
      title: 'Corporate & Business',
      icon: '🏢',
      description: 'Helping businesses leverage AI for competitive advantage and operational excellence.',
      solutions: [
        'Custom AI application development',
        'Business process automation',
        'Data analytics and business intelligence',
        'AI training for professionals',
        'Website and web app development'
      ],
      benefits: [
        'Increase operational efficiency',
        'Data-driven decision making',
        'Reduce manual workload',
        'Gain competitive advantage',
        'Scale with AI-powered tools'
      ],
      caseStudy: {
        client: 'SUCPRO STUDIOS',
        result: 'Enhanced digital presence and streamlined creative workflows with custom solutions.'
      }
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      icon: '🏥',
      description: 'Improving patient outcomes and healthcare delivery with AI-powered monitoring and analytics.',
      solutions: [
        'TB relapse monitoring (HEART AI)',
        'Patient risk detection',
        'Healthcare data analytics',
        'Patient engagement systems',
        'Health outcomes tracking'
      ],
      benefits: [
        'Early detection of health risks',
        'Improved patient compliance',
        'Data-driven treatment decisions',
        'Reduced hospital readmissions',
        'Better patient outcomes'
      ],
      caseStudy: {
        client: 'Coming Soon',
        result: 'Healthcare institutions leveraging our AI for patient monitoring.'
      }
    },
    {
      id: 'rehabilitation',
      title: 'Rehabilitation Centres',
      icon: '🤝',
      description: 'Supporting rehabilitation centres with tools for patient progress tracking and therapeutic support.',
      solutions: [
        'Patient progress tracking',
        'Therapeutic exercise guidance',
        'Motivational content delivery',
        'Care team coordination',
        'Outcome measurement tools'
      ],
      benefits: [
        'Track patient progress effectively',
        'Improve treatment adherence',
        'Coordinate care teams',
        'Measure treatment outcomes',
        'Enhance patient engagement'
      ],
      caseStudy: {
        client: 'Coming Soon',
        result: 'Rehabilitation centres improving patient outcomes with our solutions.'
      }
    },
    {
      id: 'creative',
      title: 'Creative & Media',
      icon: '🎬',
      description: 'Empowering creative professionals with AI tools for content creation, video production, and design.',
      solutions: [
        'AI-powered content creation',
        'Video editing and production support',
        'Graphics design automation',
        'Creative workflow optimization',
        'Digital asset management'
      ],
      benefits: [
        'Speed up content production',
        'Reduce creative workload',
        'Generate ideas faster',
        'Maintain brand consistency',
        'Scale creative output'
      ],
      caseStudy: {
        client: 'SUCPRO STUDIOS',
        result: 'Streamlined creative workflows and enhanced digital content production.'
      }
    }
  ];

  const featuredClients = [
    {
      name: 'The Broadoak Schools',
      logo: broadOakLogo,
      industry: 'Education',
      description: 'Premium educational institution leveraging our AI solutions for exam preparation and digital literacy.',
      website: 'https://broadoakschools.com'
    },
    {
      name: 'Imo State Housing Corporation',
      logo: imsLogo,
      industry: 'Government',
      description: 'State government agency using our data solutions for efficient housing management and service delivery.',
      website: '#'
    },
    {
      name: 'SUCPRO STUDIOS',
      logo: sucproLogo,
      industry: 'Creative & Media',
      description: 'Creative agency transforming their digital presence and workflows with our custom solutions.',
      website: '#'
    }
  ];

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section style={{
          background: 'linear-gradient(135deg, var(--charcoal) 0%, var(--gray-900) 100%)',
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
              Industries We <span className="gold-italic">Serve</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '700px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              Tailored AI solutions for diverse sectors — delivering measurable impact and transformation.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section style={{
          padding: '3rem 0',
          backgroundColor: 'var(--white)',
          borderBottom: '1px solid var(--gray-200)',
        }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '2rem',
              textAlign: 'center',
            }}>
              {[
                { number: '6+', label: 'Industries Served' },
                { number: '15+', label: 'Client Organizations' },
                { number: '98%', label: 'Client Satisfaction' },
                { number: '3', label: 'Featured Partners' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: '400',
                    color: 'var(--gold)',
                    fontFamily: 'var(--font-serif)',
                    marginBottom: '0.5rem',
                  }}>
                    {stat.number}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Solutions by <span className="gold-italic">Sector</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-3" style={{ gap: '2rem' }}>
              {industries.map((industry) => (
                <div 
                  key={industry.id} 
                  className="card"
                  style={{
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    borderBottom: selectedIndustry === industry.id ? `3px solid var(--gold)` : '3px solid transparent',
                  }}
                  onClick={() => setSelectedIndustry(selectedIndustry === industry.id ? null : industry.id)}
                >
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{industry.icon}</div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {industry.title}
                  </h3>
                  <p style={{ color: 'var(--gray-600)', marginBottom: '1rem', lineHeight: 1.6 }}>
                    {industry.description}
                  </p>
                  <button
                    style={{
                      color: 'var(--gold)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    {selectedIndustry === industry.id ? 'Show Less ↑' : 'Learn More ↓'}
                  </button>

                  {/* Expanded Details */}
                  {selectedIndustry === industry.id && (
                    <div style={{
                      marginTop: '1.5rem',
                      paddingTop: '1.5rem',
                      borderTop: '1px solid var(--gray-200)',
                    }}>
                      <div style={{ marginBottom: '1rem' }}>
                        <h4 style={{ fontWeight: '500', marginBottom: '0.5rem', color: 'var(--gold)' }}>
                          Our Solutions:
                        </h4>
                        <ul style={{ paddingLeft: '1.25rem', color: 'var(--gray-600)', fontSize: '0.85rem' }}>
                          {industry.solutions.map((solution, idx) => (
                            <li key={idx} style={{ marginBottom: '0.25rem' }}>{solution}</li>
                          ))}
                        </ul>
                      </div>
                      <div style={{ marginBottom: '1rem' }}>
                        <h4 style={{ fontWeight: '500', marginBottom: '0.5rem', color: 'var(--gold)' }}>
                          Key Benefits:
                        </h4>
                        <ul style={{ paddingLeft: '1.25rem', color: 'var(--gray-600)', fontSize: '0.85rem' }}>
                          {industry.benefits.map((benefit, idx) => (
                            <li key={idx} style={{ marginBottom: '0.25rem' }}>{benefit}</li>
                          ))}
                        </ul>
                      </div>
                      {industry.caseStudy.client !== 'Coming Soon' && (
                        <div style={{
                          backgroundColor: 'var(--gray-50)',
                          padding: '0.75rem',
                          borderRadius: '8px',
                        }}>
                          <p style={{ fontSize: '0.8rem', margin: 0 }}>
                            <strong>📋 Case Study:</strong> {industry.caseStudy.result}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Clients Section with Logos */}
        <section style={{
          backgroundColor: 'var(--gray-50)',
          padding: '4rem 0',
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Trusted by <span className="gold-italic">Leading Organizations</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
              <p style={{
                marginTop: '1rem',
                color: 'var(--gray-600)',
                maxWidth: '600px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}>
                We partner with institutions and businesses to deliver impactful AI solutions
              </p>
            </div>

            <div className="grid grid-3" style={{ gap: '2rem' }}>
              {featuredClients.map((client, idx) => (
                <div key={idx} className="card" style={{ textAlign: 'center' }}>
                  {/* Client Logo */}
                  <div style={{
                    width: '120px',
                    height: '120px',
                    margin: '0 auto 1rem',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}>
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '80px',
                        objectFit: 'contain',
                      }}
                      onError={(e) => {
                        // Fallback if image doesn't load
                        (e.target as HTMLImageElement).style.display = 'none';
                        const parent = (e.target as HTMLImageElement).parentElement;
                        if (parent) {
                          parent.style.backgroundColor = 'var(--gray-100)';
                          parent.innerHTML = `<div style="font-size: 2rem;">${client.name.charAt(0)}</div>`;
                        }
                      }}
                    />
                  </div>

                  {/* Client Info */}
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    marginBottom: '0.25rem',
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {client.name}
                  </h3>
                  <p style={{
                    fontSize: '0.75rem',
                    color: 'var(--gold)',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    {client.industry}
                  </p>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--gray-600)',
                    marginBottom: '1rem',
                    lineHeight: 1.5,
                  }}>
                    {client.description}
                  </p>
                  
                  {/* Website Link */}
                  {client.website !== '#' && (
                    <a 
                      href={client.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--gold)',
                        textDecoration: 'none',
                      }}
                    >
                      Visit Website →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                What Our <span className="gold-italic">Clients Say</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-3" style={{ gap: '2rem' }}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>"</div>
                <p style={{ fontStyle: 'italic', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  BB AI Tech Solutions has transformed how our students prepare for exams. 
                  The AI-powered grading system is a game-changer.
                </p>
                <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Dr. (Mrs.) Dame Happiness Nkeiruka</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>CEO, The Broadoak Schools</p>
              </div>

              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>"</div>
                <p style={{ fontStyle: 'italic', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  The data analysis training provided to our staff has significantly improved 
                  our reporting and decision-making processes.
                </p>
                <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Management</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>Imo State Housing Corporation</p>
              </div>

              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>"</div>
                <p style={{ fontStyle: 'italic', color: 'var(--gray-600)', marginBottom: '1rem' }}>
                  Working with BB AI Tech has elevated our digital presence. Their expertise 
                  in web development and AI integration is outstanding.
                </p>
                <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>Ajayi Progress</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>Director, SUCPRO STUDIOS</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{
          backgroundColor: 'var(--gold)',
          padding: '4rem 0',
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
              Ready to Transform <span className="gold-italic">Your Organization</span>?
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--charcoal)',
              maxWidth: '600px',
              margin: '0 auto 1.5rem',
              opacity: 0.9,
            }}>
              Join our growing list of satisfied clients across Nigeria.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <button className="btn btn-secondary" style={{
                  backgroundColor: 'var(--charcoal)',
                  color: 'white',
                  border: 'none',
                }}>
                  Contact Us →
                </button>
              </Link>
              <Link to="/request-demo">
                <button className="btn btn-secondary" style={{
                  backgroundColor: 'transparent',
                  color: 'var(--charcoal)',
                  border: '1px solid var(--charcoal)',
                }}>
                  Request a Demo
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .grid-3 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}