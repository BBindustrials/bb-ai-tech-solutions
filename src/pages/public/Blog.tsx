
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/immutability */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';
import type { BlogPost } from '../../types';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Featured Hackathon Event

  // Sample blog posts data (will be replaced with database content)
  const samplePosts = [
    {
      id: '1',
      title: 'AI Innovation Hackathon 2026 - 1st Edition',
      slug: 'ai-innovation-hackathon-2026',
      excerpt: 'Join us for the premier AI hackathon in Owerri, bringing together young innovators to solve real community problems using AI and technology.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=Hackathon+2026',
      category: 'Events',
      tags: ['Hackathon', 'AI Competition', 'Students'],
      published_at: '2026-05-20',
      author: 'BB AI Tech Solutions',
      is_featured: true,
      content: {}
    },
    {
      id: '2',
      title: 'BB EDTECH AI Launches - Revolutionizing Exam Preparation',
      slug: 'bb-edtech-ai-launch',
      excerpt: 'Our flagship AI-powered exam intelligence system is now live, helping students prepare for high-stakes theory-based exams with personalized feedback.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=BB+EDTECH+AI+Launch',
      category: 'Product Updates',
      tags: ['Product Launch', 'AI in Education', 'Exams'],
      published_at: '2026-05-15',
      author: 'Ajayi Taiwo Bright',
      is_featured: false,
      content: {}
    },
    {
      id: '3',
      title: 'The Future of AI in Nigerian Education',
      excerpt: 'Exploring how artificial intelligence is transforming the educational landscape in Nigeria and across Africa.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=AI+in+Education',
      category: 'Industry Insights',
      tags: ['AI Education', 'Future of Learning', 'EdTech'],
      published_at: '2026-05-10',
      author: 'Ajayi Taiwo Bright',
      is_featured: false,
      content: {}
    },
    {
      id: '4',
      title: 'Partnership Announcement: BB AI Tech + NIIT Owerri',
      excerpt: 'We are excited to announce our strategic partnership with NIIT Owerri to promote AI literacy and digital skills in Owerri.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=Partnership+Announcement',
      category: 'News',
      tags: ['Partnership', 'NIIT', 'Digital Skills'],
      published_at: '2026-05-05',
      author: 'BB AI Tech Solutions',
      is_featured: false,
      content: {}
    },
    {
      id: '5',
      title: 'Understanding Prompt Engineering for Business Success',
      excerpt: 'Learn how mastering prompt engineering can transform your business operations and boost productivity.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=Prompt+Engineering',
      category: 'Tutorials',
      tags: ['Prompt Engineering', 'AI Tools', 'Business'],
      published_at: '2026-04-28',
      author: 'Ajayi Taiwo Bright',
      is_featured: false,
      content: {}
    },
    {
      id: '6',
      title: 'TEACH IDD: Supporting Students with Intellectual Disabilities',
      excerpt: 'How our AI assistant is helping teachers provide personalized learning for students with special needs.',
      featured_image: 'https://placehold.co/600x400/121212/C9A03D?text=TEACH+IDD',
      category: 'Product Updates',
      tags: ['Special Education', 'IDD', 'AI Assistant'],
      published_at: '2026-04-20',
      author: 'Ajayi Kehinde Best',
      is_featured: false,
      content: {}
    }
  ];

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (!error && data && data.length > 0) {
        setPosts(data as BlogPost[]);
      } else {
        // Use sample data if no posts in database
        setPosts(samplePosts as any);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      setPosts(samplePosts as any);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'Events', 'Product Updates', 'Industry Insights', 'News', 'Tutorials'];
  
  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);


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
              Insights & <span className="gold-italic">Updates</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '600px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              Latest news, product updates, and insights from BB AI Tech Solutions
            </p>
          </div>
        </section>

        {/* Featured Event Section - AI Hackathon */}
        <section className="section">
          <div className="container">
            <div style={{
              background: 'linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%)',
              borderRadius: '16px',
              overflow: 'hidden',
              marginBottom: '3rem',
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '2rem',
                alignItems: 'center',
              }}>
                {/* Event Info */}
                <div style={{ padding: '2rem' }}>
                  <div style={{
                    display: 'inline-block',
                    backgroundColor: 'var(--charcoal)',
                    color: 'var(--gold)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: '600',
                    marginBottom: '1rem',
                  }}>
                    🚀 FEATURED EVENT
                  </div>
                  <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '400',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--charcoal)',
                    marginBottom: '1rem',
                  }}>
                    AI Innovation Hackathon 2026
                  </h2>
                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--charcoal)',
                    marginBottom: '1rem',
                    lineHeight: 1.6,
                  }}>
                    Innovate. Solve. Impact. Building smarter schools and stronger communities 
                    through AI and technology. In partnership with NIIT Owerri and BB AI Tech Solutions.
                  </p>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}>
                    <div>
                      <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>DATE</div>
                      <div style={{ fontWeight: '500' }}>June 26-27, 2026</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>VENUE</div>
                      <div style={{ fontWeight: '500' }}>The BroadOak Schools</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>TIME</div>
                      <div style={{ fontWeight: '500' }}>9AM - 5PM</div>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    gap: '1rem',
                    marginTop: '1rem',
                  }}>
                    <a 
                      href="https://tinyurl.com/owerrihackathon26"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="btn btn-secondary" style={{
                        backgroundColor: 'var(--charcoal)',
                        color: 'white',
                        border: 'none',
                      }}>
                        Register Now →
                      </button>
                    </a>
                    <Link to="/hackathon-2026">
                      <button className="btn btn-secondary" style={{
                        backgroundColor: 'transparent',
                        color: 'var(--charcoal)',
                        border: '1px solid var(--charcoal)',
                      }}>
                        Learn More
                      </button>
                    </Link>
                  </div>
                </div>

                {/* Event Image */}
                <div style={{
                  height: '100%',
                  minHeight: '300px',
                  backgroundColor: 'var(--charcoal)',
                  backgroundImage: 'url(https://placehold.co/600x400/121212/C9A03D?text=AI+Hackathon+2026)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }} />
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section style={{ paddingBottom: '2rem' }}>
          <div className="container">
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              borderBottom: '1px solid var(--gray-200)',
              paddingBottom: '1rem',
            }}>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    color: selectedCategory === category ? 'var(--gold)' : 'var(--gray-600)',
                    borderBottom: selectedCategory === category ? '2px solid var(--gold)' : 'none',
                    fontFamily: 'var(--font-serif)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {category === 'all' ? 'All Posts' : category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="section">
          <div className="container">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Loading insights...</p>
              </div>
            ) : (
              <div className="grid grid-3" style={{ gap: '2rem' }}>
                {filteredPosts.map((post) => (
                  <article key={post.id} className="card" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'transform 0.2s ease',
                  }}>
                    {/* Featured Image */}
                    <div style={{
                      height: '200px',
                      backgroundColor: 'var(--gray-200)',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      marginBottom: '1rem',
                    }}>
                      <img 
                        src={post.featured_image_url || 'https://placehold.co/600x400/121212/C9A03D?text=Blog+Post'}
                        alt={post.title}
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

                    {/* Category Badge */}
                    <div style={{
                      display: 'inline-block',
                      backgroundColor: 'var(--gold)',
                      color: 'var(--charcoal)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: '500',
                      width: 'fit-content',
                      marginBottom: '0.75rem',
                    }}>
                      {post.category}
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                      fontFamily: 'var(--font-serif)',
                      lineHeight: 1.3,
                    }}>
                      <Link to={`/blog/${post.slug}`} style={{ color: 'inherit' }}>
                        {post.title}
                      </Link>
                    </h3>

                    {/* Meta Info */}
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      marginBottom: '1rem',
                      fontSize: '0.75rem',
                      color: 'var(--gray-500)',
                    }}>
                      <span>📅 {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      }) : 'Unknown date'}</span>
                      <span>✍️ {post.author || 'BB AI Tech'}</span>
                    </div>

                    {/* Excerpt */}
                    <p style={{
                      color: 'var(--gray-600)',
                      marginBottom: '1rem',
                      lineHeight: 1.6,
                      fontSize: '0.9rem',
                      flex: 1,
                    }}>
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '1rem',
                      }}>
                        {post.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} style={{
                            fontSize: '0.7rem',
                            color: 'var(--gray-500)',
                            backgroundColor: 'var(--gray-100)',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                          }}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Read More Link */}
                    <Link 
                      to={`/blog/${post.slug}`}
                      style={{
                        color: 'var(--gold)',
                        fontSize: '0.85rem',
                        fontWeight: '500',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      Read More →
                    </Link>
                  </article>
                ))}
              </div>
            )}

            {filteredPosts.length === 0 && !loading && (
              <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>No posts found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Hackathon Details Section */}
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
                Hackathon <span className="gold-italic">Tracks & Prizes</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-3" style={{ gap: '2rem', marginBottom: '3rem' }}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎓</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>AI in Education</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                  Improve learning, revision, or grading systems using AI technology.
                </p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🏫</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Smart School Solutions</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                  Address attendance, safety, transport, and school communication challenges.
                </p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌍</div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Community & Social Impact</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                  Solve problems in health, waste management, agriculture, and local markets.
                </p>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              textAlign: 'center',
            }}>
              <div style={{
                backgroundColor: 'var(--gold)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'var(--charcoal)',
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>🥇</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₦250,000</div>
                <div>1st Place Team</div>
              </div>
              <div style={{
                backgroundColor: 'var(--gray-300)',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'var(--charcoal)',
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>🥈</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₦150,000</div>
                <div>2nd Place Team</div>
              </div>
              <div style={{
                backgroundColor: '#CD7F32',
                padding: '1.5rem',
                borderRadius: '12px',
                color: 'white',
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>🥉</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₦100,000</div>
                <div>3rd Place Team</div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <p style={{ color: 'var(--gray-600)' }}>
                <strong>Registration Deadline:</strong> May 25, 2026
              </p>
              <div style={{ marginTop: '1rem' }}>
                <a 
                  href="https://tinyurl.com/owerrihackathon26"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="btn btn-primary">
                    Register Your School Now →
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="section">
          <div className="container">
            <div style={{
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
              padding: '3rem',
              backgroundColor: 'var(--charcoal)',
              borderRadius: '16px',
              color: 'white',
            }}>
              <h2 style={{
                fontSize: '1.75rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Subscribe to Our <span className="gold-italic">Newsletter</span>
              </h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--gray-300)' }}>
                Get the latest updates on AI trends, product launches, and training opportunities.
              </p>
              <form style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <input 
                  type="email" 
                  placeholder="Your email address"
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: 'none',
                    fontSize: '1rem',
                  }}
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe →
                </button>
              </form>
              <p style={{ fontSize: '0.7rem', marginTop: '1rem', color: 'var(--gray-500)' }}>
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}