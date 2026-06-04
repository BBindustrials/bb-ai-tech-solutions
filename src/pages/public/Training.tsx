/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';

export default function Training() {
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programInterest: '',
    organization: '',
    participants: '1',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showEnrollForm, setShowEnrollForm] = useState(false);

  const trainingPrograms = [
    {
      id: 'ai-fundamentals',
      title: 'AI Fundamentals for Beginners',
      category: 'Artificial Intelligence',
      duration: '6 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner',
      price: '₦150,000',
      description: 'A comprehensive introduction to artificial intelligence concepts, applications, and tools. Perfect for professionals and students looking to understand AI and its practical applications.',
      curriculum: [
        'Introduction to AI and Machine Learning',
        'Types of AI: Narrow, General, and Superintelligence',
        'Real-world AI Applications Across Industries',
        'Introduction to Prompt Engineering',
        'Working with ChatGPT, Claude, and Gemini',
        'AI Ethics and Responsible AI Use',
        'Building Your First AI Assistant',
        'Capstone Project: AI Solution for a Business Problem'
      ],
      learningOutcomes: [
        'Understand core AI concepts and terminology',
        'Use popular AI tools effectively',
        'Identify AI opportunities in your field',
        'Build simple AI-powered applications',
        'Make informed decisions about AI adoption'
      ],
      targetAudience: [
        'Business professionals',
        'Students and graduates',
        'Entrepreneurs',
        'Educators',
        'Anyone curious about AI'
      ],
      prerequisites: 'No prior AI knowledge required. Basic computer literacy recommended.'
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis & Visualization',
      category: 'Data Science',
      duration: '8 Weeks',
      format: 'Virtual',
      level: 'Intermediate',
      price: '₦200,000',
      description: 'Master the art of turning raw data into actionable insights. Learn industry-standard tools and techniques for data analysis, visualization, and storytelling.',
      curriculum: [
        'Introduction to Data Analysis',
        'Excel Advanced Features for Data Analysis',
        'SQL for Data Querying',
        'Python for Data Analysis (Pandas)',
        'Data Cleaning and Preparation',
        'Statistical Analysis Fundamentals',
        'Data Visualization with Tableau/Power BI',
        'Creating Data Dashboards',
        'Data Storytelling Techniques',
        'Capstone Project: Real-world Data Analysis'
      ],
      learningOutcomes: [
        'Clean and prepare raw data for analysis',
        'Write SQL queries to extract insights',
        'Create compelling data visualizations',
        'Build interactive dashboards',
        'Present data-driven recommendations'
      ],
      targetAudience: [
        'Aspiring data analysts',
        'Business analysts',
        'Marketing professionals',
        'Finance professionals',
        'Researchers'
      ],
      prerequisites: 'Basic computer skills. Familiarity with spreadsheets helpful but not required.'
    },
    {
      id: 'digital-literacy',
      title: 'Digital Literacy Program',
      category: 'Digital Skills',
      duration: '4 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner',
      price: '₦80,000',
      description: 'Essential digital skills for the modern workplace. This program covers everything from basic computer use to professional digital communication and collaboration tools.',
      curriculum: [
        'Computer Basics and File Management',
        'Internet Navigation and Online Safety',
        'Email and Professional Communication',
        'Microsoft Office Suite (Word, Excel, PowerPoint)',
        'Google Workspace (Docs, Sheets, Drive)',
        'Online Collaboration Tools (Zoom, Slack, Teams)',
        'Social Media for Professionals',
        'Digital Security and Privacy',
        'Remote Work Best Practices',
        'Final Assessment: Digital Workplace Simulation'
      ],
      learningOutcomes: [
        'Navigate computers and software confidently',
        'Use productivity tools effectively',
        'Communicate professionally online',
        'Protect personal and organizational data',
        'Work efficiently in remote environments'
      ],
      targetAudience: [
        'Job seekers',
        'Recent graduates',
        'Career changers',
        'Small business owners',
        'Adults new to technology'
      ],
      prerequisites: 'No prior experience required. Suitable for absolute beginners.'
    },
    {
      id: 'prompt-engineering',
      title: 'Advanced Prompt Engineering',
      category: 'Artificial Intelligence',
      duration: '4 Weeks',
      format: 'Virtual',
      level: 'Intermediate',
      price: '₦120,000',
      description: 'Master the art of communicating with AI. Learn advanced techniques to get accurate, creative, and valuable outputs from large language models.',
      curriculum: [
        'Understanding How LLMs Work',
        'Basic Prompt Structures',
        'Advanced Prompting Techniques (Chain-of-Thought, Tree-of-Thoughts)',
        'Role-Based Prompting',
        'Few-Shot and Zero-Shot Learning',
        'Prompt Chaining and Workflows',
        'AI Persona Development',
        'Evaluating AI Outputs',
        'Ethical Prompting and Bias Mitigation',
        'Real-world Applications: Content, Code, Analysis'
      ],
      learningOutcomes: [
        'Craft effective prompts for any task',
        'Get consistent, high-quality AI outputs',
        'Build AI-powered workflows',
        'Reduce hallucination and errors',
        'Create AI assistants for specific roles'
      ],
      targetAudience: [
        'Content creators',
        'Developers',
        'Business professionals',
        'Researchers',
        'AI enthusiasts'
      ],
      prerequisites: 'Basic understanding of AI tools like ChatGPT recommended.'
    },
    {
      id: 'corporate-training',
      title: 'Corporate AI Training',
      category: 'Corporate',
      duration: 'Custom',
      format: 'In-person or Virtual',
      level: 'Custom',
      price: 'Custom Quote',
      description: 'Tailored AI training programs for organizations. We design custom curricula based on your team\'s needs, industry, and AI maturity level.',
      curriculum: [
        'Customized based on organization needs',
        'Industry-specific AI applications',
        'Team workshops and hands-on sessions',
        'AI strategy development',
        'Change management support',
        'Post-training implementation guidance'
      ],
      learningOutcomes: [
        'Custom outcomes based on organizational goals',
        'Team-wide AI literacy',
        'Practical AI implementation skills',
        'Strategic AI roadmap',
        'Measurable productivity improvements'
      ],
      targetAudience: [
        'Corporate teams',
        'Government agencies',
        'Non-profit organizations',
        'Educational institutions',
        'Small and medium enterprises'
      ],
      prerequisites: 'Varies based on program customization.'
    },
    {
      id: 'web-development',
      title: 'Modern Web Development',
      category: 'Development',
      duration: '12 Weeks',
      format: 'Virtual',
      level: 'Beginner to Intermediate',
      price: '₦250,000',
      description: 'Learn to build modern, responsive websites and web applications. Master HTML, CSS, JavaScript, and modern frameworks.',
      curriculum: [
        'HTML5: Structure and Semantics',
        'CSS3: Styling and Layouts (Flexbox, Grid)',
        'Responsive Web Design',
        'JavaScript Fundamentals',
        'DOM Manipulation',
        'React.js Basics',
        'Version Control with Git',
        'Web Performance Optimization',
        'Deployment and Hosting',
        'Portfolio Project'
      ],
      learningOutcomes: [
        'Build responsive websites from scratch',
        'Create interactive web applications',
        'Use modern development tools',
        'Deploy websites to production',
        'Build a professional portfolio'
      ],
      targetAudience: [
        'Aspiring web developers',
        'Career changers',
        'Entrepreneurs',
        'Designers wanting to code',
        'Students'
      ],
      prerequisites: 'Basic computer skills. No coding experience required.'
    }
  ];

  const handleEnrollClick = (program: any) => {
    setSelectedProgram(program);
    setFormData({
      ...formData,
      programInterest: program.title
    });
    setShowEnrollForm(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('leads')
        .insert({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.organization,
          interest_area: `Training: ${formData.programInterest}`,
          message: `Number of participants: ${formData.participants}\nAdditional info: ${formData.message}`,
          source: 'training_page',
          status: 'new'
        });

      if (error) throw error;

      setSubmitted(true);
      setShowEnrollForm(false);
      setTimeout(() => setSubmitted(false), 5000);
      
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        programInterest: '',
        organization: '',
        participants: '1',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
              AI Literacy & <span className="gold-italic">Digital Skills</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '700px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              Empower yourself and your organization with future-ready skills. 
              Join our comprehensive training programs designed for the AI era.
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
                { number: '500+', label: 'Students Trained' },
                { number: '15+', label: 'Corporate Clients' },
                { number: '95%', label: 'Satisfaction Rate' },
                { number: '6', label: 'Active Programs' },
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

        {/* Training Programs Grid */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '1rem',
              }}>
                Our <span className="gold-italic">Training Programs</span>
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
                Practical, hands-on training designed to build real-world skills
              </p>
            </div>

            <div className="grid grid-3" style={{ gap: '2rem' }}>
              {trainingPrograms.map((program, idx) => (
                <div key={idx} className="card" style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}>
                  <div>
                    <div style={{
                      display: 'inline-block',
                      backgroundColor: 'var(--gold)',
                      color: 'var(--charcoal)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontWeight: '500',
                      marginBottom: '1rem',
                    }}>
                      {program.category}
                    </div>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                      fontFamily: 'var(--font-serif)',
                    }}>
                      {program.title}
                    </h3>
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      marginBottom: '1rem',
                      fontSize: '0.8rem',
                      color: 'var(--gray-500)',
                    }}>
                      <span>⏱️ {program.duration}</span>
                      <span>📹 {program.format}</span>
                      <span>📊 {program.level}</span>
                    </div>
                    <p style={{
                      color: 'var(--gray-600)',
                      marginBottom: '1rem',
                      lineHeight: 1.6,
                      fontSize: '0.9rem',
                    }}>
                      {program.description}
                    </p>
                  </div>
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--gray-200)',
                    }}>
                      <span style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'var(--gold)',
                      }}>
                        {program.price}
                      </span>
                      <button 
                        onClick={() => handleEnrollClick(program)}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        Enroll Now →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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
                Why Train <span className="gold-italic">With Us</span>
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
                  icon: '👨‍🏫',
                  title: 'Expert Instructors',
                  description: 'Learn from industry professionals with years of practical experience.'
                },
                {
                  icon: '💻',
                  title: 'Hands-on Learning',
                  description: 'Real-world projects and practical exercises, not just theory.'
                },
                {
                  icon: '🎓',
                  title: 'Industry Certification',
                  description: 'Earn recognized certificates upon program completion.'
                },
                {
                  icon: '🤝',
                  title: 'Career Support',
                  description: 'Job placement assistance and networking opportunities.'
                },
                {
                  icon: '📱',
                  title: 'Flexible Learning',
                  description: 'Virtual and in-person options to suit your schedule.'
                },
                {
                  icon: '💰',
                  title: 'Affordable Pricing',
                  description: 'Quality education at competitive rates with payment plans.'
                },
                {
                  icon: '🌍',
                  title: 'Global Community',
                  description: 'Join a network of alumni across Africa and beyond.'
                },
                {
                  icon: '🔄',
                  title: 'Lifetime Access',
                  description: 'Access course materials even after program completion.'
                }
              ].map((item, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                  <h4 style={{ fontWeight: '500', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enrollment Form Section */}
        {showEnrollForm && (
          <section className="section" style={{
            backgroundColor: 'var(--charcoal)',
            color: 'white',
          }}>
            <div className="container">
              <div style={{
                maxWidth: '600px',
                margin: '0 auto',
                backgroundColor: 'var(--white)',
                color: 'var(--charcoal)',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.5rem',
                }}>
                  <h2 style={{
                    fontSize: '1.5rem',
                    fontWeight: '400',
                    fontFamily: 'var(--font-serif)',
                    margin: 0,
                  }}>
                    Enroll in <span className="gold-italic">{selectedProgram?.title}</span>
                  </h2>
                  <button
                    onClick={() => setShowEnrollForm(false)}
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

                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="fullName" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="email" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="phone" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="organization" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Organization/School (Optional)
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="participants" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Number of Participants
                    </label>
                    <select
                      id="participants"
                      name="participants"
                      value={formData.participants}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'white',
                      }}
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                      <option value="10+">10+</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label htmlFor="message" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Additional Information
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        resize: 'vertical',
                      }}
                      placeholder="Any specific questions or requirements?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--gold)',
                      color: 'var(--charcoal)',
                      padding: '0.875rem',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      opacity: isSubmitting ? 0.7 : 1,
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Enrollment →'}
                  </button>

                  <p style={{
                    fontSize: '0.7rem',
                    color: 'var(--gray-500)',
                    textAlign: 'center',
                    marginTop: '1rem',
                  }}>
                    We'll contact you within 24 hours to confirm your enrollment
                  </p>
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Success Message */}
        {submitted && (
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            backgroundColor: '#28A745',
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            zIndex: 1000,
            animation: 'slideIn 0.3s ease',
          }}>
            ✓ Enrollment submitted! We'll contact you shortly.
          </div>
        )}

        {/* Corporate Training CTA */}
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
              Need <span style={{ fontStyle: 'italic' }}>Custom Training</span> for Your Team?
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: 'var(--charcoal)',
              maxWidth: '600px',
              margin: '0 auto 1.5rem',
              opacity: 0.9,
            }}>
              We design tailored programs for organizations of all sizes.
            </p>
            <Link to="/contact">
              <button className="btn btn-secondary" style={{
                backgroundColor: 'var(--charcoal)',
                color: 'white',
                border: 'none',
              }}>
                Request Custom Training →
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}