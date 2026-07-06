'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

const icons = {
  address: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  hours: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
};

export default function ContactPage() {
  const [footerData, setFooterData] = useState(null);
  const [contactData, setContactData] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  useEffect(() => {
    async function loadData() {
      try {
        const [footerRes, contactRes] = await Promise.all([
          fetch(`${API}/footer`, { cache: 'no-store' }),
          fetch(`${API}/content/contact_page`, { cache: 'no-store' })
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
        const footerResult = await parseJsonSafely(footerRes);
        const contactResult = await parseJsonSafely(contactRes);
        if (footerResult?.data) setFooterData(footerResult.data);
        if (contactResult?.data) setContactData(contactResult.data);
      } catch (err) {
        console.error('Error loading contact footer data:', err);
      }
    }
    loadData();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setFormStatus({ type: 'error', text: 'Name, email, and message are required.' });
      return;
    }
    setFormStatus({ type: 'loading', text: 'Sending your message...' });
    try {
      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message })
      });
      const responseText = await res.text();
      const result = responseText.trim().startsWith('{') ? JSON.parse(responseText) : null;
      if (result?.success) {
        setFormStatus({ type: 'success', text: 'Message sent successfully! We will contact you soon.' });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      } else {
        setFormStatus({ type: 'error', text: result?.message || 'Failed to send message.' });
      }
    } catch (err) {
      console.error(err);
      setFormStatus({ type: 'error', text: 'Server error. Please try again later.' });
    }
  };

  const address = contactData?.address || footerData?.address || 'Shiv Shankar Nagar, Near Nirmal Vidhyalaya, Salt Pan Road, Wadala East, Mumbai - 400037';
  const phoneVal = contactData?.phone || footerData?.phone || '+91 9773545123';
  const emailVal = contactData?.email || footerData?.email || 'vineettaral@gmail.com';
  const workingHours = contactData?.workingHours || footerData?.workingHours || 'Mon - Sat: 10.00 AM - 07.00 PM';
  const introText = contactData?.description || 'Have a question or want to discuss how we can help your business? Fill out the form and our team will get back to you within 24 hours.';
  const mapEmbedUrl = contactData?.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const bannerImg = '/about-banner.png'; // matches home hero boardroom banner style

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${bannerImg}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>Contact Us</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">Contact</span>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="about-section bg-white">
        <div className="about-container">
          <div className="query-columns-grid">
            
            {/* Form Column */}
            <div className="query-form-column" id="contact-form-section">
              <h2 className="about-heading" style={{ marginBottom: '0.5rem' }}>Get In Touch</h2>
              <p className="about-desc" style={{ marginBottom: '2rem' }}>
                {introText}
              </p>

              <form className="query-intake-form" onSubmit={handleFormSubmit}>
                {formStatus && (
                  <div className={`form-status-alert ${formStatus.type}`}>
                    {formStatus.text}
                  </div>
                )}

                <div className="form-row-2">
                  <div className="form-group-full">
                    <input
                      type="text"
                      placeholder="Full Name"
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
                </div>

                <div className="form-row-2">
                  <div className="form-group-full">
                    <input
                      type="text"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-group-full">
                    <input
                      type="text"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group-full">
                  <textarea
                    placeholder="Your Message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="query-submit-btn" id="btn-send-message">
                  Send Message
                </button>
              </form>
            </div>

            {/* Info and Map Column */}
            <div className="query-faq-column">
              <div className="contact-info-card">
                <h3>Contact Information</h3>
                
                <div className="contact-info-list">
                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      {icons.address}
                    </div>
                    <div>
                      <h4>Address</h4>
                      <p>{address}</p>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      {icons.phone}
                    </div>
                    <div>
                      <h4>Phone</h4>
                      <p><a href={`tel:${phoneVal.replace(/\s+/g, '')}`}>{phoneVal}</a></p>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      {icons.email}
                    </div>
                    <div>
                      <h4>Email</h4>
                      <p><a href={`mailto:${emailVal}`}>{emailVal}</a></p>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <div className="contact-info-icon">
                      {icons.hours}
                    </div>
                    <div>
                      <h4>Hours</h4>
                      <p>{workingHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map Box */}
              <div className="contact-map-card">
                <iframe
                  title="Office Location Map"
                  src={mapEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0, borderRadius: '8px', display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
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
