
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';
import type { Service } from '../../types';

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (!error && data) {
        setServices(data as Service[]);
      }
      setLoading(false);
    };

    fetchServices();
  }, []);

  const getIconEmoji = (iconName: string | null) => {
    switch (iconName) {
      case 'Brain': return '🧠';
      case 'Globe': return '🌐';
      case 'Camera': return '🎬';
      case 'Users': return '👥';
      case 'GraduationCap': return '🎓';
      default: return '⚡';
    }
  };

  const getServiceDetails = (slug: string) => {
    const details: Record<string, {
      fullDescription: string;
      offerings: string[];
      process: string[];
      benefits: string[];
      targetClients: string[];
      pricingModel: string;
    }> = {
      'custom-ai': {
        fullDescription: 'We design and develop custom AI solutions tailored to your unique business challenges. From predictive analytics to intelligent automation, our team builds AI systems that drive real business value and competitive advantage.',
        offerings: [
          'Predictive analytics and forecasting models',
          'Intelligent process automation',
          'Natural language processing solutions',
          'Computer vision and image recognition',
          'Recommendation engines',
          'AI-powered decision support systems'
        ],
        process: [
          'Discovery & Requirements Analysis',
          'Data Assessment & Preparation',
          'Model Development & Training',
          'Integration & Testing',
          'Deployment & Scaling',
          'Ongoing Support & Optimization'
        ],
        benefits: [
          'Solve specific business challenges with AI',
          'Gain competitive advantage through innovation',
          'Improve operational efficiency',
          'Data-driven decision making',
          'Scalable solutions that grow with you'
        ],
        targetClients: [
          'Enterprises seeking digital transformation',
          'Startups building AI-first products',
          'Organizations with unique AI needs',
          'Businesses looking to automate operations'
        ],
        pricingModel: 'Custom pricing based on project scope and requirements'
      },
      'web-development': {
        fullDescription: 'We build modern, performant, and responsive web applications that deliver exceptional user experiences. Our websites are designed to convert visitors into customers while maintaining high performance standards and SEO best practices.',
        offerings: [
          'Corporate and business websites',
          'E-commerce platforms',
          'Web applications and dashboards',
          'Landing pages and microsites',
          'Progressive Web Apps (PWAs)',
          'Website maintenance and support'
        ],
        process: [
          'Discovery & Planning',
          'UI/UX Design',
          'Frontend & Backend Development',
          'Testing & Quality Assurance',
          'Deployment & Launch',
          'Post-Launch Support'
        ],
        benefits: [
          'Mobile-first responsive design',
          'Fast loading and optimized performance',
          'SEO-friendly architecture',
          'Scalable and secure codebase',
          'Ongoing maintenance and updates'
        ],
        targetClients: [
          'Businesses needing a professional online presence',
          'Organizations requiring web applications',
          'E-commerce businesses',
          'Startups launching digital products'
        ],
        pricingModel: 'Project-based or hourly rates depending on scope'
      },
      'graphics-video': {
        fullDescription: 'Our creative team produces professional graphics and video content that communicates your brand message effectively. From social media visuals to explainer videos, we help you stand out in a crowded digital landscape.',
        offerings: [
          'Brand identity and logo design',
          'Social media graphics',
          'Marketing collateral (brochures, flyers)',
          'Explainer and promotional videos',
          'Video editing and post-production',
          'Motion graphics and animations'
        ],
        process: [
          'Brief & Concept Development',
          'Design & Storyboarding',
          'Creation & Production',
          'Review & Refinement',
          'Final Delivery',
          'Asset Management'
        ],
        benefits: [
          'Professional brand presentation',
          'Consistent visual identity across platforms',
          'Engaging content that drives conversions',
          'Fast turnaround times',
          'Unlimited revisions until satisfaction'
        ],
        targetClients: [
          'Businesses needing brand assets',
          'Content creators and marketers',
          'Organizations launching campaigns',
          'Educational institutions'
        ],
        pricingModel: 'Package-based pricing or per-project quotes'
      },
      'ai-consulting': {
        fullDescription: 'Our AI consulting services help organizations identify opportunities for AI integration, develop strategic roadmaps, and successfully implement AI solutions. We demystify AI and make it accessible for your business.',
        offerings: [
          'AI readiness assessment',
          'AI strategy and roadmap development',
          'Use case identification and prioritization',
          'Technology stack recommendations',
          'Proof of concept development',
          'AI implementation guidance'
        ],
        process: [
          'Initial Assessment',
          'Strategy Development',
          'Implementation Planning',
          'Pilot & Testing',
          'Full Deployment Support',
          'Training & Change Management'
        ],
        benefits: [
          'Clarity on AI opportunities for your business',
          'Avoid costly AI implementation mistakes',
          'Accelerated time-to-value with AI',
          'Access to AI expertise without full-time hires',
          'Risk mitigation through proven methodologies'
        ],
        targetClients: [
          'Organizations exploring AI adoption',
          'Businesses planning digital transformation',
          'Companies seeking competitive advantage',
          'Non-profits and social enterprises'
        ],
        pricingModel: 'Consulting packages or daily rates'
      },
      'training-programs': {
        fullDescription: 'We offer comprehensive AI literacy and digital skills training programs for individuals, teams, and organizations. Our hands-on training ensures participants gain practical skills they can apply immediately.',
        offerings: [
          'AI fundamentals for beginners',
          'Data analysis and visualization',
          'Machine learning basics',
          'Prompt engineering for AI tools',
          'Digital literacy for professionals',
          'Custom corporate training programs'
        ],
        process: [
          'Needs Assessment',
          'Curriculum Development',
          'Training Delivery (Virtual/In-person)',
          'Hands-on Projects & Exercises',
          'Assessment & Certification',
          'Post-Training Support'
        ],
        benefits: [
          'Practical, hands-on learning experience',
          'Industry-relevant curriculum',
          'Certification upon completion',
          'Small class sizes for personalized attention',
          'Post-training resources and support'
        ],
        targetClients: [
          'Individuals seeking AI skills',
          'Corporate teams needing upskilling',
          'Educational institutions',
          'Government agencies'
        ],
        pricingModel: 'Per participant or group packages available'
      }
    };
    return details[slug] || {
      fullDescription: 'Comprehensive professional services tailored to your needs.',
      offerings: ['Custom solutions', 'Expert consultation', 'Quality delivery'],
      process: ['Discovery', 'Development', 'Delivery'],
      benefits: ['Quality assurance', 'Timely delivery', 'Client satisfaction'],
      targetClients: ['Businesses', 'Organizations', 'Institutions'],
      pricingModel: 'Contact us for pricing details'
    };
  };

  if (loading) {
    return (
      <>
        <Navigation />
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
            Loading services...
          </p>
        </div>
        <Footer />
      </>
    );
  }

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
              Our <span className="gold-italic">Professional Services</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '700px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              End-to-end AI and digital transformation services to help your organization thrive in the digital age.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section">
          <div className="container">
            <div className="grid grid-3" style={{ gap: '2rem' }}>
              {services.map((service) => {
                return (
                  <div 
                    key={service.id} 
                    className="card"
                    style={{
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                    onClick={() => setSelectedService(service)}
                  >
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1rem',
                    }}>
                      {getIconEmoji(service.icon_name)}
                    </div>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '500',
                      marginBottom: '0.75rem',
                      fontFamily: 'var(--font-serif)',
                    }}>
                      {service.name}
                    </h3>
                    {service.short_description && (
                      <p style={{
                        color: 'var(--gray-600)',
                        marginBottom: '1rem',
                        lineHeight: 1.6,
                        flex: 1,
                      }}>
                        {service.short_description}
                      </p>
                    )}
                    <button 
                      className="btn btn-outline"
                      style={{
                        width: '100%',
                        marginTop: 'auto',
                      }}
                    >
                      Learn More →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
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
                Why <span className="gold-italic">Choose Us</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-4" style={{ gap: '2rem' }}>
              {[
                {
                  icon: '🚀',
                  title: 'Innovation First',
                  description: 'We leverage cutting-edge AI technologies to deliver future-proof solutions.'
                },
                {
                  icon: '🤝',
                  title: 'Client-Centric',
                  description: 'Your success is our priority. We work closely with you at every step.'
                },
                {
                  icon: '💰',
                  title: 'Cost-Effective',
                  description: 'Quality solutions at competitive prices without compromising excellence.'
                },
                {
                  icon: '🏆',
                  title: 'Proven Track Record',
                  description: 'Successful projects delivered across education, business, and healthcare sectors.'
                }
              ].map((item, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{item.icon}</div>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                  }}>{item.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Our <span className="gold-italic">Working Process</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '1rem',
              textAlign: 'center',
            }}>
              {[
                { step: '01', title: 'Discovery', desc: 'Understand your needs' },
                { step: '02', title: 'Strategy', desc: 'Plan the approach' },
                { step: '03', title: 'Development', desc: 'Build the solution' },
                { step: '04', title: 'Testing', desc: 'Ensure quality' },
                { step: '05', title: 'Launch', desc: 'Deploy & support' }
              ].map((item, idx) => (
                <div key={idx}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: 'var(--gold)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem',
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: 'var(--charcoal)',
                  }}>
                    {item.step}
                  </div>
                  <h4 style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{item.desc}</p>
                </div>
              ))}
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
              Ready to <span style={{ fontStyle: 'italic' }}>Transform</span> Your Business?
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--charcoal)',
              maxWidth: '600px',
              margin: '0 auto 1.5rem',
            }}>
              Let's discuss how our services can help you achieve your goals.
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

      {/* Service Detail Modal */}
      {selectedService && (
        <div>
          {/* Backdrop */}
          <div
            onClick={() => setSelectedService(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              zIndex: 9998,
            }}
          />

          {/* Modal */}
          <div
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'white',
              borderRadius: '12px',
              maxWidth: '800px',
              width: '90%',
              maxHeight: '85vh',
              overflow: 'auto',
              zIndex: 9999,
              boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{ padding: '2rem' }}>
              {/* Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontSize: '2.5rem' }}>
                    {getIconEmoji(selectedService.icon_name)}
                  </div>
                  <h2 style={{
                    fontSize: '1.75rem',
                    fontWeight: '400',
                    fontFamily: 'var(--font-serif)',
                    margin: 0,
                  }}>
                    {selectedService.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: 'var(--gray-500)',
                  }}
                >
                  ✕
                </button>
              </div>

              {(() => {
                const details = getServiceDetails(selectedService.slug);
                return (
                  <>
                    {/* Description */}
                    <p style={{
                      fontSize: '1rem',
                      lineHeight: 1.7,
                      color: 'var(--gray-700)',
                      marginBottom: '1.5rem',
                    }}>
                      {details.fullDescription}
                    </p>

                    {/* Offerings */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        marginBottom: '0.75rem',
                        color: 'var(--gold)',
                      }}>
                        What We Offer
                      </h3>
                      <ul style={{
                        paddingLeft: '1.25rem',
                        color: 'var(--gray-600)',
                      }}>
                        {details.offerings.map((item, idx) => (
                          <li key={idx} style={{ marginBottom: '0.5rem' }}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Process */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        marginBottom: '0.75rem',
                        color: 'var(--gold)',
                      }}>
                        Our Process
                      </h3>
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '0.5rem',
                      }}>
                        {details.process.map((step, idx) => (
                          <div key={idx} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.85rem',
                            color: 'var(--gray-600)',
                          }}>
                            <span style={{ color: 'var(--gold)' }}>✓</span> {step}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        marginBottom: '0.75rem',
                        color: 'var(--gold)',
                      }}>
                        Key Benefits
                      </h3>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                      }}>
                        {details.benefits.map((benefit, idx) => (
                          <span key={idx} style={{
                            backgroundColor: 'var(--gray-100)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                          }}>
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Target Clients */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '500',
                        marginBottom: '0.75rem',
                        color: 'var(--gold)',
                      }}>
                          Ideal For
                      </h3>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                      }}>
                        {details.targetClients.map((client, idx) => (
                          <span key={idx} style={{
                            backgroundColor: 'var(--gray-100)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                          }}>
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div style={{
                      backgroundColor: 'var(--gray-50)',
                      padding: '1rem',
                      borderRadius: '8px',
                      marginBottom: '1.5rem',
                    }}>
                      <p style={{ margin: 0, fontSize: '0.9rem' }}>
                        <span className="gold-italic">Pricing:</span> {details.pricingModel}
                      </p>
                    </div>

                    {/* CTA */}
                    <Link to="/contact">
                      <button className="btn btn-primary" style={{ width: '100%' }}>
                        Request This Service →
                      </button>
                    </Link>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </>
  );
}