/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/layout/Navigation';
import Footer from '../../components/layout/Footer';
import { supabase } from '../../utils/supabaseClient';

export default function Training() {
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [bookingType, setBookingType] = useState<'individual' | 'organization'>('individual');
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
      id: 'excel-professionals',
      title: 'Excel for Office Professionals',
      category: 'Productivity',
      duration: '4 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner to Intermediate',
      description: 'Master Microsoft Excel for office productivity. Learn data entry, formulas, pivot tables, charts, and automation techniques to boost your workplace efficiency.',
      curriculum: [
        'Excel Interface and Navigation',
        'Basic and Advanced Formulas',
        'Data Validation and Conditional Formatting',
        'Pivot Tables and Pivot Charts',
        'Data Visualization and Dashboards',
        'Macros and Automation Basics',
        'Excel for Reporting and Analysis',
        'Real-world Office Projects'
      ],
      learningOutcomes: [
        'Create professional spreadsheets',
        'Automate repetitive tasks',
        'Analyze data like a pro',
        'Build interactive dashboards',
        'Increase office productivity by 50%'
      ],
      targetAudience: [
        'Office administrators',
        'Executive assistants',
        'Finance officers',
        'Project managers',
        'Data entry professionals'
      ],
      prerequisites: 'Basic computer knowledge required.'
    },
    {
      id: 'spss-professionals',
      title: 'SPSS for Office Professionals',
      category: 'Data Analysis',
      duration: '5 Weeks',
      format: 'Virtual + In-person',
      level: 'Intermediate',
      description: 'Learn statistical analysis using SPSS. Perfect for research officers, analysts, and professionals who need to analyze data and present insights.',
      curriculum: [
        'SPSS Interface Overview',
        'Data Entry and Management',
        'Descriptive Statistics',
        'T-tests and ANOVA',
        'Correlation and Regression',
        'Chi-square Tests',
        'Data Visualization in SPSS',
        'Reporting and Interpretation'
      ],
      learningOutcomes: [
        'Perform statistical analysis confidently',
        'Interpret research data accurately',
        'Create professional statistical reports',
        'Make data-driven decisions',
        'Present findings effectively'
      ],
      targetAudience: [
        'Research officers',
        'Data analysts',
        'Graduate students',
        'Market researchers',
        'Policy analysts'
      ],
      prerequisites: 'Basic understanding of statistics recommended.'
    },
    {
      id: 'data-analysis-government',
      title: 'Data Analysis for Government Workers',
      category: 'Government',
      duration: '6 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner to Intermediate',
      description: 'Tailored data analysis training for government employees. Learn to collect, analyze, and present data for policy-making and reporting.',
      curriculum: [
        'Introduction to Data Analysis',
        'Data Collection and Management',
        'Excel for Government Reporting',
        'Introduction to Power BI',
        'Data Visualization for Policy',
        'Statistical Analysis Fundamentals',
        'Report Writing and Presentation',
        'Case Studies in Government Data'
      ],
      learningOutcomes: [
        'Analyze government data effectively',
        'Create policy-reports with data',
        'Use data for decision-making',
        'Improve service delivery',
        'Meet reporting standards'
      ],
      targetAudience: [
        'Government administrators',
        'Policy analysts',
        'Planning officers',
        'Statisticians',
        'Monitoring & evaluation officers'
      ],
      prerequisites: 'Basic computer literacy required.'
    },
    {
      id: 'ai-mastery-students',
      title: 'AI Mastery for Students',
      category: 'Artificial Intelligence',
      duration: '6 Weeks',
      format: 'Virtual',
      level: 'Beginner',
      description: 'Empower students with AI skills for academic success and future careers. Learn to use AI for research, studying, projects, and exam preparation.',
      curriculum: [
        'Introduction to AI and Its Applications',
        'Using ChatGPT for Academic Research',
        'AI for Essay Writing and Editing',
        'AI-Powered Study Techniques',
        'Creating Presentations with AI',
        'AI for Coding and Math Help',
        'Ethical AI Use in Academics',
        'Building Your First AI Project'
      ],
      learningOutcomes: [
        'Use AI for research and studying',
        'Improve grades with AI assistance',
        'Save time on assignments',
        'Build AI-powered projects',
        'Prepare for AI-driven job market'
      ],
      targetAudience: [
        'Secondary school students',
        'University undergraduates',
        'Postgraduate students',
        'Research assistants',
        'Young entrepreneurs'
      ],
      prerequisites: 'No prior AI knowledge required.'
    },
    {
      id: 'ai-mastery-professionals',
      title: 'AI Mastery for Office Professionals',
      category: 'Artificial Intelligence',
      duration: '5 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner to Intermediate',
      description: 'Transform your workplace productivity with AI. Learn to automate tasks, generate content, analyze data, and make smarter decisions using AI tools.',
      curriculum: [
        'AI Fundamentals for Professionals',
        'ChatGPT for Business Communication',
        'AI for Report Writing and Summaries',
        'AI-Powered Data Analysis',
        'Automating Repetitive Tasks',
        'AI for Meeting Notes and Action Items',
        'Ethical AI Use in Business',
        'Building Custom AI Assistants'
      ],
      learningOutcomes: [
        'Save 10+ hours weekly with AI',
        'Generate professional content quickly',
        'Automate administrative tasks',
        'Make data-driven decisions',
        'Stay ahead of AI trends'
      ],
      targetAudience: [
        'Office managers',
        'Executive assistants',
        'Business analysts',
        'HR professionals',
        'Marketing officers'
      ],
      prerequisites: 'Basic computer skills required.'
    },
    {
      id: 'web-app-ai',
      title: 'Web and App Development with AI',
      category: 'Development',
      duration: '10 Weeks',
      format: 'Virtual',
      level: 'Beginner to Intermediate',
      description: 'Learn to build modern websites and mobile apps using AI-powered development tools. Build real projects with AI assistance.',
      curriculum: [
        'HTML, CSS, and JavaScript Fundamentals',
        'Building Websites with AI Assistants',
        'React.js Basics',
        'Mobile App Development with React Native',
        'Using AI for Code Generation',
        'Debugging with AI Tools',
        'Database Integration',
        'Deploying to Production'
      ],
      learningOutcomes: [
        'Build responsive websites',
        'Create mobile apps',
        'Use AI to speed up coding',
        'Debug code efficiently',
        'Launch your own projects'
      ],
      targetAudience: [
        'Aspiring developers',
        'Career changers',
        'Entrepreneurs',
        'Designers wanting to code',
        'Students'
      ],
      prerequisites: 'No coding experience required. Basic computer literacy needed.'
    },
    {
      id: 'fullstack-ai',
      title: 'Full Stack Development with AI',
      category: 'Development',
      duration: '14 Weeks',
      format: 'Virtual',
      level: 'Intermediate',
      description: 'Become a full-stack developer with AI-powered development. Master frontend, backend, databases, and deployment using modern tools and AI assistance.',
      curriculum: [
        'Advanced JavaScript and TypeScript',
        'React and Next.js Frameworks',
        'Backend Development with Node.js',
        'Database Design (SQL and NoSQL)',
        'API Development and Integration',
        'AI-Assisted Development Workflows',
        'Cloud Deployment (Vercel, AWS)',
        'Full Stack Portfolio Project'
      ],
      learningOutcomes: [
        'Build full-stack applications',
        'Design and manage databases',
        'Deploy to production',
        'Use AI to accelerate development',
        'Create a professional portfolio'
      ],
      targetAudience: [
        'Junior developers upskilling',
        'Computer science graduates',
        'Tech entrepreneurs',
        'Career advancers',
        'Freelancers'
      ],
      prerequisites: 'Basic programming knowledge recommended.'
    },
    {
      id: 'statistics-exam',
      title: 'Statistics Exam Tutorials',
      category: 'Exam Prep',
      duration: '4 Weeks',
      format: 'Virtual + In-person',
      level: 'All Levels',
      description: 'Intensive statistics exam preparation for students and professionals. Master statistical concepts, problem-solving, and exam techniques.',
      curriculum: [
        'Descriptive Statistics',
        'Probability Theory',
        'Inferential Statistics',
        'Hypothesis Testing',
        'Regression Analysis',
        'Statistical Software (Excel/SPSS)',
        'Past Exam Questions',
        'Exam Strategy and Time Management'
      ],
      learningOutcomes: [
        'Pass statistics exams with confidence',
        'Solve complex problems quickly',
        'Use statistical software effectively',
        'Understand key concepts deeply',
        'Improve exam scores'
      ],
      targetAudience: [
        'University students',
        'Exam candidates',
        'Postgraduate applicants',
        'Professional certification seekers',
        'High school students'
      ],
      prerequisites: 'Basic mathematics knowledge required.'
    },
    {
      id: 'digital-literacy-educators',
      title: 'Digital Literacy for Teachers and Educators',
      category: 'Education',
      duration: '4 Weeks',
      format: 'Virtual + In-person',
      level: 'Beginner',
      description: 'Empower educators with digital skills for modern classrooms. Learn to use technology, AI tools, and online platforms for effective teaching.',
      curriculum: [
        'Computer Basics for Educators',
        'Microsoft Office for Teachers',
        'Google Classroom and Workspace',
        'AI Tools for Lesson Planning',
        'Creating Digital Learning Materials',
        'Online Assessment Tools',
        'Student Engagement Techniques',
        'Digital Safety and Ethics'
      ],
      learningOutcomes: [
        'Integrate technology into teaching',
        'Create engaging digital lessons',
        'Use AI for lesson planning',
        'Manage online classrooms',
        'Improve student outcomes'
      ],
      targetAudience: [
        'Primary and secondary teachers',
        'University lecturers',
        'Teacher trainers',
        'Education administrators',
        'Homeschool educators'
      ],
      prerequisites: 'No prior digital skills required.'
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

  // Function to send email notification (using mailto or a service)
  const sendEmailNotification = async (formData: any, bookingType: string) => {
    // Create email body
    const emailBody = `
Training Enrollment Details:

Program: ${formData.programInterest}
Booking Type: ${bookingType === 'individual' ? 'Individual' : 'Organization'}
Full Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
${bookingType === 'organization' ? `Organization: ${formData.organization}` : ''}
Number of Participants: ${formData.participants}
Additional Message: ${formData.message || 'None'}

Please contact this person to confirm enrollment.
    `.trim();

    // Open default email client
    window.location.href = `mailto:bbaitechofficial@gmail.com?subject=New Training Enrollment: ${formData.programInterest}&body=${encodeURIComponent(emailBody)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save to Supabase
      const { error } = await supabase
        .from('leads')
        .insert({
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company_name: bookingType === 'organization' ? formData.organization : null,
          interest_area: `Training: ${formData.programInterest} (${bookingType === 'individual' ? 'Individual' : 'Organization'})`,
          message: `Booking Type: ${bookingType}\nNumber of participants: ${formData.participants}\nAdditional info: ${formData.message}`,
          source: 'training_page',
          status: 'new'
        });

      if (error) throw error;

      // Send email notification
      await sendEmailNotification(formData, bookingType);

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
      alert('There was an error. Please try again or contact us on WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/2348130458020', '_blank');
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
                { number: '100+', label: 'Students Trained' },
                { number: '3+', label: 'Corporate Clients' },
                { number: '98%', label: 'Satisfaction Rate' },
                { number: '9', label: 'Active Programs' },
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
                      flexWrap: 'wrap',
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
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        color: 'var(--gold)',
                      }}>
                        Custom Pricing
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

        {/* Booking Type Section */}
        <section style={{
          backgroundColor: 'var(--gray-50)',
          padding: '3rem 0',
        }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '1.75rem',
                fontWeight: '400',
                fontFamily: 'var(--font-serif)',
                marginBottom: '0.5rem',
              }}>
                Book as <span className="gold-italic">Individual</span> or{" "}
                <span className="gold-italic">Organization</span>
              </h2>
              <p style={{ color: 'var(--gray-600)' }}>
                Flexible training options to suit your needs
              </p>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              flexWrap: 'wrap',
            }}>
              <div className="card" style={{ textAlign: 'center', maxWidth: '300px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>👤</div>
                <h3>Individual Booking</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                  Perfect for students and professionals looking to upskill personally
                </p>
              </div>
              <div className="card" style={{ textAlign: 'center', maxWidth: '300px' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏢</div>
                <h3>Organization Booking</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>
                  Group discounts available for teams and corporate clients
                </p>
              </div>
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

                {/* Booking Type Toggle */}
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  marginBottom: '1.5rem',
                  backgroundColor: 'var(--gray-100)',
                  padding: '0.5rem',
                  borderRadius: '8px',
                }}>
                  <button
                    type="button"
                    onClick={() => setBookingType('individual')}
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      backgroundColor: bookingType === 'individual' ? 'var(--gold)' : 'transparent',
                      color: bookingType === 'individual' ? 'var(--charcoal)' : 'var(--gray-600)',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '500',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    👤 Book as Individual
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingType('organization')}
                    style={{
                      flex: 1,
                      padding: '0.5rem',
                      backgroundColor: bookingType === 'organization' ? 'var(--gold)' : 'transparent',
                      color: bookingType === 'organization' ? 'var(--charcoal)' : 'var(--gray-600)',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: '500',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    🏢 Book as Organization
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

                  {bookingType === 'organization' && (
                    <div style={{ marginBottom: '1rem' }}>
                      <label htmlFor="organization" style={{
                        display: 'block',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        marginBottom: '0.5rem',
                      }}>
                        Organization Name *
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        value={formData.organization}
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
                  )}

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
                      <option value="20+">20+</option>
                      <option value="50+">50+</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label htmlFor="message" style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      marginBottom: '0.5rem',
                    }}>
                      Additional Information / Questions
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

                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        flex: 2,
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
                    <button
                      type="button"
                      onClick={openWhatsApp}
                      style={{
                        flex: 1,
                        backgroundColor: '#25D366',
                        color: 'white',
                        padding: '0.875rem',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      💬 WhatsApp
                    </button>
                  </div>

                  <p style={{
                    fontSize: '0.7rem',
                    color: 'var(--gray-500)',
                    textAlign: 'center',
                    marginTop: '1rem',
                  }}>
                    By submitting, you'll receive a confirmation email. We'll contact you with pricing details.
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
            ✓ Enrollment submitted! Check your email for confirmation.
          </div>
        )}

        {/* Chat with Us CTA */}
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
              Have Questions? <span style={{ fontStyle: 'italic' }}>Chat with Us</span>
            </h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--charcoal)',
              maxWidth: '500px',
              margin: '0 auto 1.5rem',
            }}>
              Get instant answers about our training programs and pricing.
            </p>
            <button
              onClick={openWhatsApp}
              style={{
                backgroundColor: '#25D366',
                color: 'white',
                padding: '0.875rem 2rem',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              💬 Chat on WhatsApp
            </button>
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
        
        @media (max-width: 768px) {
          .grid-3 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}