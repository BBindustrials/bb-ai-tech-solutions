import { useState } from 'react';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { error: leadError } = await supabase
        .from('leads')
        .insert({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone || null,
          message: formData.message,
          interest_area: formData.subject || formData.inquiryType,
          source: 'contact_form',
          status: 'new'
        });

      if (leadError) throw leadError;

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
      });

      setTimeout(() => setSubmitted(false), 5000);
      
    } catch (err) {
      setError('Something went wrong. Please try again or contact us directly.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = {
    email: 'bbaitechofficial@gmail.com',
    phone: '08130458020',
    address: 'No. 1, Iremo Street, Odo Ado, Ado Ekiti, Ekiti State, Nigeria',
    hours: 'Monday - Friday: 9:00 AM - 6:00 PM WAT',
    socials: {
      facebook: {
        url: 'https://web.facebook.com/profile.php?id=61581528795068',
        logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg',
        color: '#1877F2'
      },
      instagram: {
        url: 'https://www.instagram.com/bb_aitech/',
        logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg',
        color: '#E4405F'
      },
      linkedin: {
        url: 'https://www.linkedin.com/company/bb-aitech-solutions/',
        logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg',
        color: '#0A66C2'
      },
      youtube: {
        url: 'https://www.youtube.com/channel/UCrCfAdEqSKpGOkKTRqBtN-g',
        logo: 'https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/youtube.svg',
        color: '#FF0000'
      }
    }
  };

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
              Get in <span className="gold-italic">Touch</span>
            </h1>
            <p style={{
              fontSize: '1.25rem',
              color: 'var(--gray-300)',
              maxWidth: '600px',
              margin: '0 auto',
              fontFamily: 'var(--font-serif)',
            }}>
              Have a question? Need a demo? We'd love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section">
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
            }}>
              {/* Contact Information */}
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1.5rem',
                }}>
                  Contact <span className="gold-italic">Information</span>
                </h2>
                
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      backgroundColor: 'var(--gray-100)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                    }}>
                      📧
                    </div>
                    <div>
                      <h3 style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>
                        Email Us
                      </h3>
                      <a 
                        href={`mailto:${contactInfo.email}`}
                        style={{ color: 'var(--charcoal)', textDecoration: 'none' }}
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      backgroundColor: 'var(--gray-100)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                    }}>
                      📞
                    </div>
                    <div>
                      <h3 style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>
                        Call Us
                      </h3>
                      <a 
                        href={`tel:${contactInfo.phone}`}
                        style={{ color: 'var(--charcoal)', textDecoration: 'none' }}
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      backgroundColor: 'var(--gray-100)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                    }}>
                      📍
                    </div>
                    <div>
                      <h3 style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>
                        Visit Us
                      </h3>
                      <p style={{ margin: 0, lineHeight: 1.5 }}>
                        {contactInfo.address}
                      </p>
                    </div>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      backgroundColor: 'var(--gray-100)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                    }}>
                      🕒
                    </div>
                    <div>
                      <h3 style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>
                        Business Hours
                      </h3>
                      <p style={{ margin: 0 }}>
                        {contactInfo.hours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links with Real Logos */}
                <div>
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    marginBottom: '1rem',
                  }}>
                    Connect With Us
                  </h3>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a 
                      href={contactInfo.socials.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '45px',
                        height: '45px',
                        backgroundColor: contactInfo.socials.facebook.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img 
                        src={contactInfo.socials.facebook.logo} 
                        alt="Facebook"
                        style={{
                          width: '22px',
                          height: '22px',
                          filter: 'brightness(0) invert(1)',
                        }}
                      />
                    </a>
                    <a 
                      href={contactInfo.socials.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '45px',
                        height: '45px',
                        backgroundColor: contactInfo.socials.instagram.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img 
                        src={contactInfo.socials.instagram.logo} 
                        alt="Instagram"
                        style={{
                          width: '22px',
                          height: '22px',
                          filter: 'brightness(0) invert(1)',
                        }}
                      />
                    </a>
                    <a 
                      href={contactInfo.socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '45px',
                        height: '45px',
                        backgroundColor: contactInfo.socials.linkedin.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img 
                        src={contactInfo.socials.linkedin.logo} 
                        alt="LinkedIn"
                        style={{
                          width: '20px',
                          height: '20px',
                          filter: 'brightness(0) invert(1)',
                        }}
                      />
                    </a>
                    <a 
                      href={contactInfo.socials.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '45px',
                        height: '45px',
                        backgroundColor: contactInfo.socials.youtube.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img 
                        src={contactInfo.socials.youtube.logo} 
                        alt="YouTube"
                        style={{
                          width: '22px',
                          height: '22px',
                          filter: 'brightness(0) invert(1)',
                        }}
                      />
                    </a>
                  </div>
                </div>

                {/* Map */}
                <div style={{ marginTop: '2rem' }}>
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    marginBottom: '1rem',
                  }}>
                    Find Us
                  </h3>
                  <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}>
                    <iframe
                      title="BB AI Tech Solutions Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.234567890123!2d5.2174!3d7.6211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1045e2e8e8e8e8e8%3A0x8e8e8e8e8e8e8e8e!2sAdo%20Ekiti!5e0!3m2!1sen!2sng!4v1234567890123!5m2!1sen!2sng"
                      width="100%"
                      height="250"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <p style={{
                    fontSize: '0.75rem',
                    color: 'var(--gray-500)',
                    marginTop: '0.5rem',
                    textAlign: 'center',
                  }}>
                    No. 1, Iremo Street, Odo Ado, Ado Ekiti, Ekiti State
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '400',
                  fontFamily: 'var(--font-serif)',
                  marginBottom: '1.5rem',
                }}>
                  Send us a <span className="gold-italic">Message</span>
                </h2>

                {submitted ? (
                  <div style={{
                    backgroundColor: '#D4EDDA',
                    color: '#155724',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✓</div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Message Sent!</h3>
                    <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="fullName" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          transition: 'border-color 0.2s ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
                      />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="email" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          transition: 'border-color 0.2s ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
                      />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="phone" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          transition: 'border-color 0.2s ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
                      />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="inquiryType" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Inquiry Type *
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          backgroundColor: 'white',
                          cursor: 'pointer',
                        }}
                      >
                        <option value="general">General Inquiry</option>
                        <option value="demo">Demo Request</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="training">Training Program</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="subject" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          transition: 'border-color 0.2s ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
                      />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                      <label htmlFor="message" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                        color: 'var(--charcoal)',
                      }}>
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid var(--gray-300)',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontFamily: 'var(--font-serif)',
                          resize: 'vertical',
                          transition: 'border-color 0.2s ease',
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'var(--gray-300)'}
                      />
                    </div>

                    {error && (
                      <div style={{
                        backgroundColor: '#FEE2E2',
                        color: '#DC2626',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        marginBottom: '1rem',
                        fontSize: '0.875rem',
                      }}>
                        {error}
                      </div>
                    )}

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
                        transition: 'background-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) e.currentTarget.style.backgroundColor = 'var(--gold-dark)';
                      }}
                      onMouseLeave={(e) => {
                        if (!isSubmitting) e.currentTarget.style.backgroundColor = 'var(--gold)';
                      }}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message →'}
                    </button>

                    <p style={{
                      fontSize: '0.75rem',
                      color: 'var(--gray-500)',
                      textAlign: 'center',
                      marginTop: '1rem',
                    }}>
                      We'll get back to you within 24 hours. Your information is safe with us.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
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
                Frequently Asked <span className="gold-italic">Questions</span>
              </h2>
              <div style={{
                width: '60px',
                height: '2px',
                backgroundColor: 'var(--gold)',
                margin: '0 auto',
              }} />
            </div>

            <div className="grid grid-2" style={{ gap: '2rem' }}>
              {[
                {
                  q: 'How quickly can I expect a response?',
                  a: 'We typically respond within 24 hours during business days. For urgent matters, please call us directly.'
                },
                {
                  q: 'Do you offer demos for your products?',
                  a: 'Yes! We offer free demos for all our products. Simply select "Demo Request" in the inquiry type.'
                },
                {
                  q: 'Can you customize solutions for my organization?',
                  a: 'Absolutely! We specialize in custom AI solutions tailored to your specific needs.'
                },
                {
                  q: 'What is your pricing model?',
                  a: 'Pricing varies based on the product or service. Contact us for a customized quote.'
                },
                {
                  q: 'Do you offer training programs?',
                  a: 'Yes, we offer comprehensive AI literacy and digital skills training for individuals and groups.'
                },
                {
                  q: 'Are your solutions available outside Nigeria?',
                  a: 'Yes, our digital solutions are available globally. Contact us for specific availability.'
                }
              ].map((faq, idx) => (
                <div key={idx} className="card">
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--gold)',
                  }}>
                    {faq.q}
                  </h3>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--gray-600)',
                    margin: 0,
                    lineHeight: 1.6,
                  }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{
          backgroundColor: 'var(--charcoal)',
          color: 'white',
          padding: '3rem 0',
          textAlign: 'center',
        }}>
          <div className="container">
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: '400',
              fontFamily: 'var(--font-serif)',
              marginBottom: '1rem',
            }}>
              Prefer a <span className="gold-italic">Quick Demo</span>?
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--gray-400)',
              marginBottom: '1.5rem',
            }}>
              See our AI solutions in action with a personalized demo.
            </p>
            <Link to="/request-demo">
              <button className="btn btn-primary">
                Request a Demo →
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}