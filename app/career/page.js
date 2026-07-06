'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

const icons = {
  growth: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  health: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  culture: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  learning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  )
};

export default function CareerPage() {
  const [careerData, setCareerData] = useState(null);
  const [footerData, setFooterData] = useState(null);

  // Form states
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [formStatus, setFormStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  useEffect(() => {
    async function loadData() {
      try {
        const [careerRes, footerRes] = await Promise.all([
          fetch(`${API}/content/career_page`, { cache: 'no-store' }),
          fetch(`${API}/content/footer`, { cache: 'no-store' })
        ]);
        const parseJsonSafely = async (response) => {
          const text = await response.text();
          const trimmed = text.trim();
          if (!trimmed || !(trimmed.startsWith('{') || trimmed.startsWith('['))) return null;
          try {
            return JSON.parse(trimmed);
          } catch {
            return null;
          }
        };
        const careerDataRes = await parseJsonSafely(careerRes);
        const footerDataRes = await parseJsonSafely(footerRes);
        if (careerDataRes?.data) setCareerData(careerDataRes.data);
        if (footerDataRes?.data) setFooterData(footerDataRes.data);
      } catch (err) {
        console.error('Error loading career page data:', err);
      }
    }
    loadData();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !mobileNumber || !email || !position || !coverLetter) {
      setFormStatus({ type: 'error', text: 'All fields are required.' });
      return;
    }
    setFormStatus({ type: 'loading', text: 'Submitting application...' });
    try {
      const res = await fetch(`${API}/careers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, mobileNumber, email, position, coverLetter })
      });
      const responseText = await res.text();
      const result = responseText.trim().startsWith('{') ? JSON.parse(responseText) : null;
      if (result?.success) {
        setFormStatus({ type: 'success', text: 'Application submitted successfully! Our HR team will get in touch.' });
        setFullName('');
        setMobileNumber('');
        setEmail('');
        setPosition('');
        setCoverLetter('');
      } else {
        setFormStatus({ type: 'error', text: result?.message || 'Failed to submit application.' });
      }
    } catch (err) {
      console.error(err);
      setFormStatus({ type: 'error', text: 'Server error. Please try again later.' });
    }
  };

  const title = careerData?.title || 'Careers';
  const bannerImg = careerData?.bannerImg || '/team-banner.png';
  const heading = careerData?.heading || 'Join Our Team';
  const subheading = careerData?.subheading || 'Build your career with a firm that values growth, innovation, and excellence.';
  const benefits = careerData?.benefits || [
    { icon: 'growth', title: 'Career Growth', desc: 'Clear progression paths and mentorship.' },
    { icon: 'health', title: 'Health Benefits', desc: 'Comprehensive medical insurance coverage.' },
    { icon: 'culture', title: 'Team Culture', desc: 'Collaborative and inclusive work environment.' },
    { icon: 'learning', title: 'Learning', desc: 'Sponsored certifications and training programs.' }
  ];
  const formHeading = careerData?.formHeading || 'Submit Your Application';

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${bannerImg}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>Careers</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">Career</span>
          </div>
        </div>
      </section>

      {/* Join Our Team Section */}
      <section className="about-section bg-white text-center">
        <div className="about-container">
          <h2 className="about-heading text-center" style={{ display: 'inline-block' }}>{heading}</h2>
          <p className="section-sub text-center" style={{ marginBottom: '3.5rem' }}>{subheading}</p>

          {/* Benefits Grid */}
          <div className="benefits-grid">
            {benefits.map((b, idx) => (
              <div key={idx} className="benefit-card">
                <div className="benefit-icon">
                  {icons[b.icon] || icons.growth}
                </div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Application Form Section */}
      <section className="about-section bg-gray" id="career-form-section">
        <div className="about-container" style={{ maxWidth: '800px' }}>
          <h2 className="about-heading text-center" style={{ marginBottom: '3rem' }}>{formHeading}</h2>

          <form className="career-intake-form" onSubmit={handleFormSubmit}>
            {formStatus && (
              <div className={`form-status-alert ${formStatus.type}`} style={{ marginBottom: '1.5rem' }}>
                {formStatus.text}
              </div>
            )}
            
            <div className="form-row-2">
              <div className="form-group-full">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group-full">
                <input
                  type="text"
                  placeholder="Mobile Number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group-full">
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group-full">
                <input
                  type="text"
                  placeholder="Position Applied For"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group-full">
              <textarea
                placeholder="Cover Letter"
                rows={6}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="query-submit-btn" style={{ minWidth: '220px', display: 'block', margin: '0 auto' }}>
              Submit Application
            </button>
          </form>
        </div>
      </section>

      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
