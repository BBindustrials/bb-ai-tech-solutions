import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../utils/supabaseClient';
import { Product } from '../../types';
import WaitlistModal from '../common/WaitlistModal';

// Import local product images
import bbEdtechImage from '../../assets/products/bbedtech-ai.png';
import justCbtImage from '../../assets/products/justcbt-ai.png';
import teachIddImage from '../../assets/products/teach-idd.png';
import heartAiImage from '../../assets/products/heart-ai.png';

export default function ProductsOverview() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<{
    id: string;
    name: string;
    slug: string;
  } | null>(null);

  // Map product slugs to their images
  const productImages: Record<string, string> = {
    'bb-edtech-ai': bbEdtechImage,
    'justcbt-ai': justCbtImage,
    'heart-ai': heartAiImage,
    'teach-idd': teachIddImage,
  };

  // Detailed product descriptions
  const productDetails: Record<string, { fullDescription: string, problemStatement: string, keyBenefits: string[] }> = {
    'bb-edtech-ai': {
      fullDescription: 'A prepping AI tool for high-stakes exams, especially theory-based assessments. It validates what you have read so you don\'t go blank, measures your readiness for exams, highlights weak points and soft spots, and grades your theory exam trials as though it is your examiner.',
      problemStatement: 'Students struggle with exam anxiety, cannot assess their theoretical knowledge effectively, and have no way to practice with AI-powered grading before the actual exam.',
      keyBenefits: ['Eliminate exam anxiety', 'Identify weak points before exams', 'Get AI-powered theory grading', 'Measure exam readiness score']
    },
    'justcbt-ai': {
      fullDescription: 'An anti-cheating theory-based CBT platform that helps you save money on theory exam printing and saves you the stress of marking endless scripts. AI grades the theory itself while you maintain 100% control over the system.',
      problemStatement: 'Traditional CBT platforms cannot grade theory answers effectively, leading to manual marking stress, high printing costs, and vulnerability to cheating.',
      keyBenefits: ['Save money on printing', 'Eliminate manual marking stress', 'AI-powered theory grading', '100% admin control', 'Advanced anti-cheating']
    },
    'teach-idd': {
      fullDescription: 'Personalized AI assistant for teachers of students with intellectual and developmental disabilities. It provides personalized learning content for each student, helps measure comprehension, and gives parents daily progress reports on improvement and learning.',
      problemStatement: 'Teachers of students with IDD struggle to create personalized content for each student, track individual progress, and communicate effectively with parents.',
      keyBenefits: ['Personalized learning for each student', 'Automatic comprehension tracking', 'Daily parent progress reports', 'Adaptive content delivery']
    },
    'heart-ai': {
      fullDescription: 'Tuberculosis relapse monitoring and patient risk detection for TB survivors. Provides daily exercises, breathing practice, and daily motivation to help mitigate tuberculosis relapse.',
      problemStatement: 'TB survivors face high relapse rates due to lack of continuous monitoring, exercise guidance, and motivational support after treatment completion.',
      keyBenefits: ['Early relapse risk detection', 'Daily breathing exercises', 'Motivational content delivery', 'Patient health tracking']
    },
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

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--gray-500)' }}>
          Loading AI solutions...
        </p>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          /* Desktop styles - alternating layout */
          @media (min-width: 769px) {
            .product-row {
              display: grid !important;
              grid-template-columns: 1fr 1fr !important;
              gap: 4rem !important;
              align-items: center !important;
              margin-bottom: 5rem !important;
            }
            
            .product-row-even {
              direction: ltr !important;
            }
            
            .product-row-odd {
              direction: rtl !important;
            }
            
            .product-image {
              direction: ltr !important;
            }
            
            .product-content {
              direction: ltr !important;
            }
          }
          
          /* Mobile styles - stacked with image on top */
          @media (max-width: 768px) {
            .product-row {
              display: flex !important;
              flex-direction: column !important;
              gap: 1.5rem !important;
              margin-bottom: 3rem !important;
            }
            
            .product-row-even,
            .product-row-odd {
              direction: ltr !important;
            }
            
            .product-image {
              order: 1 !important;
              width: 100% !important;
            }
            
            .product-content {
              order: 2 !important;
              width: 100% !important;
            }
            
            .product-image img {
              width: 100% !important;
              height: auto !important;
              max-height: 250px !important;
              object-fit: cover !important;
              border-radius: 12px !important;
            }
          }
        `}
      </style>

      <section className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '1rem', 
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
            }}>
              Our <span className="gold-italic">AI Solutions Ecosystem</span>
            </h2>
            <p style={{ 
              fontSize: '1.125rem', 
              color: 'var(--gray-600)', 
              maxWidth: '600px', 
              margin: '0 auto', 
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
            }}>
              Cutting-edge AI platforms designed for education, healthcare, and business transformation
            </p>
          </div>

          {/* Alternating Product Layout */}
          {products.map((product, index) => {
            const details = productDetails[product.slug] || { 
              fullDescription: product.description, 
              problemStatement: product.problem_statement || 'Addressing critical challenges in your industry.',
              keyBenefits: (product.features as string[])?.slice(0, 4) || []
            };
            const isLive = product.status === 'live';
            const isEven = index % 2 === 0;
            const productImage = productImages[product.slug];
            
            return (
              <div 
                key={product.id}
                className={`product-row ${isEven ? 'product-row-even' : 'product-row-odd'}`}
              >
                {/* Image Section */}
                <div className="product-image">
                  <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (window.innerWidth > 768) {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                      e.currentTarget.style.boxShadow = '0 30px 50px rgba(0,0,0,0.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (window.innerWidth > 768) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                    }
                  }}>
                    <img 
                      src={productImage} 
                      alt={`${product.name} platform screenshot`}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                      }}
                    />
                  </div>
                </div>

                {/* Content Section */}
                <div className="product-content">
                  {/* Status Badge */}
                  <div style={{ marginBottom: '1rem' }}>
                    <span style={{
                      backgroundColor: getStatusColor(product.status),
                      color: 'white',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: '500',
                      fontFamily: 'var(--font-sans)',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                    }}>
                      {getStatusText(product.status)}
                    </span>
                  </div>

                  {/* Product Name */}
                  <h3 style={{ 
                    fontSize: '1.75rem', 
                    fontWeight: '400',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--charcoal)',
                  }}>
                    {product.name}
                  </h3>

                  {/* Tagline */}
                  {product.tagline && (
                    <p className="gold-italic" style={{ 
                      marginBottom: '1rem', 
                      fontSize: '1rem',
                      fontFamily: 'var(--font-serif)',
                    }}>
                      {product.tagline}
                    </p>
                  )}

                  {/* Description */}
                  <p style={{ 
                    color: 'var(--gray-600)', 
                    marginBottom: '1.5rem', 
                    lineHeight: 1.7, 
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.95rem',
                  }}>
                    {details.fullDescription}
                  </p>

                  {/* Problem Statement */}
                  <div style={{ 
                    backgroundColor: 'var(--gray-50)', 
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '1.5rem',
                    borderLeft: `3px solid var(--gold)`,
                  }}>
                    <p style={{ 
                      fontSize: '0.85rem', 
                      color: 'var(--gray-700)',
                      fontFamily: 'var(--font-serif)',
                      fontStyle: 'italic',
                      margin: 0,
                    }}>
                      <span className="gold-italic" style={{ fontWeight: '500' }}>The Challenge:</span> {details.problemStatement}
                    </p>
                  </div>

                  {/* Key Benefits */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <p style={{ 
                      fontWeight: '500', 
                      marginBottom: '0.75rem', 
                      fontFamily: 'var(--font-sans)', 
                      fontSize: '0.85rem',
                      color: 'var(--charcoal)',
                    }}>
                      Key Benefits:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {details.keyBenefits.slice(0, 4).map((benefit, idx) => (
                        <span key={idx} style={{
                          backgroundColor: 'var(--gray-100)',
                          color: 'var(--gray-700)',
                          padding: '0.3rem 0.7rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-serif)',
                        }}>
                          ✓ {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  {isLive ? (
                    <a 
                      href={product.cta_link || 'https://bbedtech.com'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'none', display: 'block' }}
                    >
                      <button className="btn btn-primary" style={{ 
                        padding: '0.7rem 1.5rem',
                        fontSize: '0.9rem',
                        width: '100%',
                      }}>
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
                        padding: '0.7rem 1.5rem',
                        fontSize: '0.9rem',
                        backgroundColor: 'transparent',
                        color: 'var(--gold)',
                        border: '1px solid var(--gold)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        fontFamily: 'var(--font-sans)',
                        width: '100%',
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
                </div>
              </div>
            );
          })}

          {/* View All Solutions Link */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/solutions">
              <button className="btn btn-secondary" style={{ 
                padding: '0.7rem 1.8rem',
                fontSize: '0.9rem',
              }}>
                Explore all solutions →
              </button>
            </Link>
          </div>
        </div>
      </section>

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