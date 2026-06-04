import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';
import type { Product } from '../../types';
import WaitlistModal from '../../components/common/WaitlistModal';

// Import product images
import bbEdtechImage from '../../assets/products/bbedtech-ai.png';
import justCbtImage from '../../assets/products/justcbt-ai.png';
import teachIddImage from '../../assets/products/teach-idd.png';
import heartAiImage from '../../assets/products/heart-ai.png';

export default function Solutions() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<{
    id: string;
    name: string;
    slug: string;
  } | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Map product slugs to their images
  const productImages: Record<string, string> = {
    'bb-edtech-ai': bbEdtechImage,
    'justcbt-ai': justCbtImage,
    'heart-ai': heartAiImage,
    'teach-idd': teachIddImage,
  };

  // Detailed product information
  const productDetails: Record<string, {
    fullDescription: string;
    problemStatement: string;
    solution: string;
    keyFeatures: string[];
    benefits: string[];
    targetAudience: string[];
    techStack?: string[];
  }> = {
    'bb-edtech-ai': {
      fullDescription: 'BB EDTECH AI is an AI-powered examination intelligence system designed to revolutionize how students prepare for high-stakes theory-based exams. It validates what you have read so you don\'t go blank, measures your readiness for exams, highlights weak points and soft spots, and grades your theory exam trials as though it is your examiner.',
      problemStatement: 'Students struggle with exam anxiety, cannot assess their theoretical knowledge effectively, and have no way to practice with AI-powered grading before the actual exam. Traditional exam preparation lacks personalized feedback and readiness measurement.',
      solution: 'Our AI-powered platform combines CBT with theory assessment, rubric-based marking, and real-time analytics to transform how students prepare for examinations. The system acts as a personal tutor that never gets tired.',
      keyFeatures: [
        'AI-powered theory grading with rubric-based marking',
        'Readiness score measurement and progress tracking',
        'Weak point detection and personalized recommendations',
        'Exam simulation with real exam conditions',
        'Personalized feedback on every answer',
        'Performance analytics dashboard',
        'Misconception detection AI',
        'Comprehensive exam preparation modules'
      ],
      benefits: [
        'Eliminate exam anxiety and fear of going blank',
        'Identify weak points before actual exams',
        'Get instant AI-powered theory grading',
        'Measure exam readiness with precision',
        'Save time on manual self-assessment'
      ],
      targetAudience: [
        'Secondary school students (JSS3 - SSS3)',
        'University undergraduates',
        'Postgraduate students',
        'Working professionals pursuing certifications',
        'Candidates preparing for professional exams'
      ],
      techStack: ['React', 'TypeScript', 'Python', 'OpenAI API', 'Supabase', 'Vite']
    },
    'justcbt-ai': {
      fullDescription: 'JustCBT AI is an anti-cheating theory-based Computer-Based Testing platform that helps institutions save money on theory exam printing and eliminates the stress of marking endless scripts. The AI grades theory answers intelligently while you maintain 100% control over the system.',
      problemStatement: 'Traditional CBT platforms cannot grade theory answers effectively, leading to manual marking stress, high printing costs for theory questions, and vulnerability to cheating during examinations.',
      solution: 'A secure online examination system with AI-powered theory grading, advanced anti-cheating mechanisms, and complete institutional control over the examination process.',
      keyFeatures: [
        'AI-powered theory answer grading',
        'Advanced anti-cheating detection system',
        'Cost-effective exam delivery (no printing)',
        'Automated marking with rubric support',
        'Complete admin dashboard with full control',
        'Real-time results and analytics',
        'Question bank management',
        'Candidate authentication and proctoring'
      ],
      benefits: [
        'Save up to 70% on exam printing costs',
        'Eliminate manual marking stress',
        'AI-powered theory grading with 95% accuracy',
        '100% admin control over grading parameters',
        'Prevent cheating with advanced detection',
        'Instant results for candidates'
      ],
      targetAudience: [
        'Universities and tertiary institutions',
        'Secondary schools',
        'Professional examination bodies',
        'Corporate training departments',
        'Certification organizations'
      ],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Socket.io', 'TensorFlow']
    },
    'teach-idd': {
      fullDescription: 'TEACH IDD is a personalized AI assistant for teachers of students with intellectual and developmental disabilities. It provides personalized learning content for each student, helps measure comprehension, and gives parents daily progress reports on improvement and learning outcomes.',
      problemStatement: 'Teachers of students with IDD struggle to create personalized content for each student, track individual progress effectively, and communicate progress with parents in a meaningful way.',
      solution: 'An adaptive learning system with AI-powered content personalization, comprehension tracking, and automated parent reporting for students with special needs.',
      keyFeatures: [
        'Personalized learning paths for each student',
        'AI-powered comprehension tracking',
        'Daily automated parent progress reports',
        'Adaptive content delivery based on performance',
        'Teacher dashboard with analytics',
        'Student engagement monitoring',
        'Behavioral pattern recognition',
        'Customizable learning modules'
      ],
      benefits: [
        'Save hours on lesson personalization',
        'Track each student\'s progress accurately',
        'Keep parents informed daily',
        'Improve learning outcomes with adaptive content',
        'Identify intervention needs early'
      ],
      targetAudience: [
        'Special education teachers',
        'Schools with inclusive education programs',
        'Rehabilitation centres',
        'Parents of children with IDD',
        'Educational therapists'
      ],
      techStack: ['React Native', 'Python', 'TensorFlow', 'Supabase', 'Node.js']
    },
    'heart-ai': {
      fullDescription: 'HEART AI is a healthcare AI system for tuberculosis relapse monitoring and patient risk detection. It provides daily exercises, breathing practice, and daily motivation to help mitigate tuberculosis relapse for survivors.',
      problemStatement: 'TB survivors face high relapse rates due to lack of continuous monitoring, exercise guidance, and motivational support after treatment completion. Traditional follow-up systems are inadequate.',
      solution: 'An intelligent patient monitoring system that tracks recovery metrics, provides daily therapeutic exercises, and uses predictive analytics to detect relapse risks early.',
      keyFeatures: [
        'AI-powered relapse risk detection',
        'Daily breathing exercise guidance',
        'Motivational content delivery system',
        'Patient health tracking dashboard',
        'Medication adherence reminders',
        'Symptom monitoring and alerts',
        'Telemedicine integration',
        'Progress reporting for healthcare providers'
      ],
      benefits: [
        'Early detection of relapse indicators',
        'Improved patient compliance with exercises',
        'Reduced hospital readmission rates',
        'Continuous patient support and motivation',
        'Data-driven treatment decisions'
      ],
      targetAudience: [
        'TB survivors and patients',
        'Healthcare institutions',
        'Chest clinics and pulmonology units',
        'Public health programs',
        'Rehabilitation centres'
      ],
      techStack: ['Flutter', 'Python', 'FastAPI', 'TensorFlow Lite', 'Firebase']
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'var(--green)';
      case 'beta': return 'var(--blue)';
      case 'development': return 'var(--gold)';
      default: return 'var(--gray-500)';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live': return 'LIVE';
      case 'beta': return 'BETA';
      case 'development': return 'IN DEVELOPMENT';
      default: return 'PLANNED';
    }
  };

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.status === activeFilter);

  if (loading) {
    return (
      <>
        <Navigation />
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
            Loading AI solutions...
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
              Our <span className="gold-italic">AI Solutions</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '700px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              Cutting-edge artificial intelligence platforms designed to transform 
              education, healthcare, and business operations.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section style={{
          padding: '2rem 0',
          borderBottom: '1px solid var(--gray-200)',
        }}>
          <div className="container">
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}>
              {[
                { key: 'all', label: 'All Solutions' },
                { key: 'live', label: 'Live' },
                { key: 'beta', label: 'Beta' },
                { key: 'development', label: 'In Development' },
              ].map(filter => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  style={{
                    padding: '0.5rem 1.5rem',
                    backgroundColor: activeFilter === filter.key ? 'var(--gold)' : 'transparent',
                    color: activeFilter === filter.key ? 'var(--charcoal)' : 'var(--gray-600)',
                    border: `1px solid ${activeFilter === filter.key ? 'var(--gold)' : 'var(--gray-300)'}`,
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="section">
          <div className="container">
            <div className="grid grid-2" style={{ gap: '3rem' }}>
              {filteredProducts.map((product) => {
                const details = productDetails[product.slug] || {
                  fullDescription: product.description,
                  problemStatement: 'Addressing critical challenges in your industry.',
                  solution: 'Leveraging AI to provide innovative solutions.',
                  keyFeatures: (product.features as string[]) || [],
                  benefits: [],
                  targetAudience: []
                };
                const isLive = product.status === 'live';
                const productImage = productImages[product.slug];
                
                return (
                  <div key={product.id} className="card" style={{
                    overflow: 'hidden',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                  }}>
                    {/* Product Image */}
                    <div style={{
                      height: '240px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--gray-200)',
                    }}>
                      <img 
                        src={productImage} 
                        alt={product.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    </div>

                    {/* Product Content */}
                    <div style={{ padding: '1.5rem' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                      }}>
                        <h2 style={{
                          fontSize: '1.5rem',
                          fontWeight: '400',
                          fontFamily: 'var(--font-serif)',
                          margin: 0,
                        }}>
                          {product.name}
                        </h2>
                        <span style={{
                          backgroundColor: getStatusColor(product.status),
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontSize: '0.7rem',
                          fontWeight: '500',
                          letterSpacing: '0.5px',
                        }}>
                          {getStatusText(product.status)}
                        </span>
                      </div>

                      {product.tagline && (
                        <p className="gold-italic" style={{ marginBottom: '1rem' }}>
                          {product.tagline}
                        </p>
                      )}

                      <p style={{
                        color: 'var(--gray-600)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.6,
                      }}>
                        {details.fullDescription}
                      </p>

                      {/* Problem & Solution */}
                      <div style={{
                        backgroundColor: 'var(--gray-50)',
                        padding: '1rem',
                        borderRadius: '8px',
                        marginBottom: '1.5rem',
                      }}>
                        <p style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                          <span className="gold-italic">The Challenge:</span> {details.problemStatement}
                        </p>
                        <p style={{ fontSize: '0.85rem', marginBottom: 0 }}>
                          <span className="gold-italic">Our Solution:</span> {details.solution}
                        </p>
                      </div>

                      {/* Key Features */}
                      {details.keyFeatures.length > 0 && (
                        <div style={{ marginBottom: '1rem' }}>
                          <h3 style={{
                            fontSize: '1rem',
                            fontWeight: '500',
                            marginBottom: '0.5rem',
                          }}>
                            Key Features
                          </h3>
                          <ul style={{
                            paddingLeft: '1.25rem',
                            color: 'var(--gray-600)',
                            fontSize: '0.85rem',
                          }}>
                            {details.keyFeatures.slice(0, 4).map((feature, idx) => (
                              <li key={idx} style={{ marginBottom: '0.25rem' }}>{feature}</li>
                            ))}
                            {details.keyFeatures.length > 4 && (
                              <li style={{ color: 'var(--gold)', fontStyle: 'italic' }}>
                                +{details.keyFeatures.length - 4} more features
                              </li>
                            )}
                          </ul>
                        </div>
                      )}

                      {/* Target Audience */}
                      {details.targetAudience.length > 0 && (
                        <div style={{ marginBottom: '1.5rem' }}>
                          <h3 style={{
                            fontSize: '0.85rem',
                            fontWeight: '500',
                            marginBottom: '0.5rem',
                            color: 'var(--gray-700)',
                          }}>
                            Perfect For:
                          </h3>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {details.targetAudience.slice(0, 3).map((audience, idx) => (
                              <span key={idx} style={{
                                fontSize: '0.75rem',
                                backgroundColor: 'var(--gray-100)',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '4px',
                              }}>
                                {audience}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* CTA Buttons */}
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        {isLive ? (
                          <a 
                            href={product.cta_link || 'https://bbedtech.com'} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            style={{ flex: 1 }}
                          >
                            <button className="btn btn-primary" style={{ width: '100%' }}>
                              Check it out →
                            </button>
                          </a>
                        ) : (
                          <button 
                            onClick={() => setSelectedProduct({
                              id: product.id,
                              name: product.name,
                              slug: product.slug
                            })}
                            className="btn-waitlist"
                            style={{
                              flex: 1,
                              backgroundColor: 'transparent',
                              color: 'var(--gold)',
                              border: '1px solid var(--gold)',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              padding: '0.75rem',
                              fontFamily: 'var(--font-sans)',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = 'var(--gold)';
                              e.currentTarget.style.color = 'var(--charcoal)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = 'transparent';
                              e.currentTarget.style.color = 'var(--gold)';
                            }}
                          >
                            Join the waitlist →
                          </button>
                        )}
                        <Link to={`/solutions/${product.slug}`} style={{ flex: 1 }}>
                          <button className="btn btn-secondary" style={{ width: '100%' }}>
                            Learn More
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>No solutions found in this category.</p>
              </div>
            )}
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
              Ready to <span style={{ fontStyle: 'italic' }}>Transform</span> Your Organization?
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--charcoal)',
              maxWidth: '600px',
              margin: '0 auto 1.5rem',
              opacity: 0.9,
            }}>
              Let's discuss how our AI solutions can address your specific needs.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/request-demo">
                <button className="btn btn-secondary" style={{
                  backgroundColor: 'var(--charcoal)',
                  color: 'white',
                  border: 'none',
                }}>
                  Request a Demo →
                </button>
              </Link>
              <Link to="/contact">
                <button className="btn btn-secondary" style={{
                  backgroundColor: 'transparent',
                  color: 'var(--charcoal)',
                  border: '1px solid var(--charcoal)',
                }}>
                  Contact Sales
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Waitlist Modal */}
      {selectedProduct && (
        <WaitlistModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          productName={selectedProduct.name}
          productId={selectedProduct.id}
          productSlug={selectedProduct.slug}
        />
      )}
    </>
  );
}