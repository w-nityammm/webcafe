'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

export default function QueryPage() {
  const [queryData, setQueryData] = useState(null);
  const [footerData, setFooterData] = useState(null);
  
  // Accordion state
  const [activeFaq, setActiveFaq] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [queryText, setQueryText] = useState('');
  const [formStatus, setFormStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  useEffect(() => {
    async function loadData() {
      try {
        const [queryRes, footerRes] = await Promise.all([
          fetch(`${API}/content/query_page`, { cache: 'no-store' }),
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
        const queryDataRes = await parseJsonSafely(queryRes);
        const footerDataRes = await parseJsonSafely(footerRes);
        if (queryDataRes?.data) setQueryData(queryDataRes.data);
        if (footerDataRes?.data) setFooterData(footerDataRes.data);
      } catch (err) {
        console.error('Error loading query page data:', err);
      }
    }
    loadData();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !subject || !queryText) {
      setFormStatus({ type: 'error', text: 'All fields are required.' });
      return;
    }
    setFormStatus({ type: 'loading', text: 'Submitting query...' });
    try {
      const res = await fetch(`${API}/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message: queryText })
      });
      const responseText = await res.text();
      const result = responseText.trim().startsWith('{') ? JSON.parse(responseText) : null;
      if (result?.success) {
        setFormStatus({ type: 'success', text: 'Query submitted successfully! We will get back to you shortly.' });
        setName('');
        setEmail('');
        setSubject('');
        setQueryText('');
      } else {
        setFormStatus({ type: 'error', text: result?.message || 'Failed to submit query.' });
      }
    } catch (err) {
      console.error(err);
      setFormStatus({ type: 'error', text: 'Server error. Please try again later.' });
    }
  };

  const title = queryData?.title || 'Query';
  const bannerImg = queryData?.bannerImg || '/about-banner.png';
  const heading = queryData?.heading || 'Have a Question?';
  const subheading = queryData?.subheading || 'Submit your query and our team will respond within 24 hours.';
  const faqHeading = queryData?.faqHeading || 'Frequently Asked Questions';
  const faqs = queryData?.faqs || [
    { q: 'What services does your firm offer?', a: 'We offer audit, taxation, corporate advisory, bookkeeping, regulatory compliance, and startup advisory services.' },
    { q: 'How can I schedule a consultation?', a: 'You can schedule a consultation by filling out the query form or calling us directly at our office numbers.' },
    { q: 'Do you serve clients outside India?', a: 'Yes, we provide international taxation and business setup advisory services for NRIs and foreign entities.' },
    { q: 'What industries do you specialize in?', a: 'We specialize in IT & Tech, manufacturing, retail, startups, real estate, and healthcare services.' }
  ];

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${bannerImg}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>Submit a Query</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">Query</span>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="about-section bg-white">
        <div className="about-container">
          <div className="query-columns-grid">
            {/* Form Column */}
            <div className="query-form-column" id="query-submit-section">
              <h2 className="about-heading" style={{ marginBottom: '0.5rem' }}>{heading}</h2>
              <p className="about-desc" style={{ marginBottom: '2rem' }}>{subheading}</p>

              <form className="query-intake-form" onSubmit={handleFormSubmit}>
                {formStatus && (
                  <div className={`form-status-alert ${formStatus.type}`}>
                    {formStatus.text}
                  </div>
                )}
                
                <div className="form-group-full">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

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
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-full">
                  <textarea
                    placeholder="Your Query"
                    rows={6}
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="query-submit-btn" id="btn-submit-query">
                  Submit Query
                </button>
              </form>
            </div>

            {/* FAQs Column */}
            <div className="query-faq-column">
              <h2 className="about-heading" style={{ marginBottom: '2rem' }}>{faqHeading}</h2>

              <div className="faq-accordion-list">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className={`faq-accordion-item${activeFaq === idx ? ' open' : ''}`}
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  >
                    <div className="faq-accordion-header">
                      <h3>{faq.q}</h3>
                      <span className="faq-toggle-arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </div>
                    <div className="faq-accordion-body">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
