'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../../components/Header';
import { Footer, WAFloat } from '../../components/Footer';

const API = 'http://localhost:5000/api';

const serviceIcons = {
  book: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  file: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  calculator: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="16" y2="18" />
      <line x1="8" y1="14" x2="16" y2="14" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="6" x2="16" y2="6" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="9" y1="22" x2="9" y2="16" />
      <path d="M9 16h6v6" />
      <line x1="8" y1="6" x2="8" y2="6.01" />
      <line x1="16" y1="6" x2="16" y2="6.01" />
      <line x1="8" y1="11" x2="8" y2="11.01" />
      <line x1="16" y1="11" x2="16" y2="11.01" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  'trend-up': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
};

export default function ServicePage({ params }) {
  const [resolvedParams, setResolvedParams] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [legacyServicesData, setLegacyServicesData] = useState(null);
  const [footerData, setFooterData] = useState(null);
  const slug = resolvedParams?.slug;
  
  // Accordion faq index state
  const [activeFaq, setActiveFaq] = useState(null);

  // Unify parameter resolution for Next 13, 14, 15
  useEffect(() => {
    if (params) {
      if (typeof params.then === 'function') {
        params.then(p => setResolvedParams(p));
      } else {
        setResolvedParams(params);
      }
    }
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    const fetchJsonSafely = async (url) => {
      try {
        const response = await fetch(url, { cache: 'no-store' });
        const text = await response.text();
        const trimmed = text.trim();
        if (!trimmed) return null;
        if (!(trimmed.startsWith('{') || trimmed.startsWith('[') || trimmed === 'null' || trimmed === 'true' || trimmed === 'false' || /^-?\d/.test(trimmed) || trimmed.startsWith('"'))) {
          return null;
        }
        return JSON.parse(trimmed);
      } catch (err) {
        console.error(`Request failed for ${url}:`, err);
        return null;
      }
    };

    async function loadData() {
      try {
        const [serviceRes, legacyServicesRes, footerRes] = await Promise.all([
          fetchJsonSafely(`${API}/content/service_${slug}`),
          fetchJsonSafely(`${API}/content/services_content`),
          fetchJsonSafely(`${API}/content/footer`)
        ]);
        if (serviceRes.data) setServicesData(serviceRes.data);
        if (legacyServicesRes.data) setLegacyServicesData(legacyServicesRes.data);
        if (footerRes.data) setFooterData(footerRes.data);
      } catch (err) {
        console.error('Error loading service page content:', err);
      }
    }
    loadData();
  }, [slug]);

  const currentService = servicesData || legacyServicesData?.[slug];
  const homeServiceAnchor = slug ? `/#service-${slug}` : '/#services';

  // Fallback defaults if page not loaded or key not found
  const service = currentService || {
    title: slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ') : 'Service',
    desc: 'Our expert services ensure your financial needs are met with absolute precision and legal compliance.',
    icon: 'book',
    benefits: ['Expert consultation', 'Statutory compliance', 'Timely execution', 'Transparent pricing'],
    process: [
      { step: 1, title: 'Requirement analysis' },
      { step: 2, title: 'Action planning' },
      { step: 3, title: 'Filing & execution' },
      { step: 4, title: 'Completion review' }
    ],
    faqs: [
      { q: 'How do I start?', a: 'Get in touch with us using the consultation request button or our contact numbers.' }
    ]
  };

  const bannerImg = '/about-banner.png'; // corporate computer overlay banner

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${bannerImg}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>{service.title}</h1>
          <div className="about-breadcrumbs">
            <Link href={homeServiceAnchor}>Home</Link> <span>›</span> <span className="active">{service.title}</span>
          </div>
        </div>
      </section>

      {/* Service Details Main Content */}
      <section className="about-section bg-white">
        <div className="about-container">
          <div className="query-columns-grid">
            
            {/* Left Column: Details */}
            <div className="service-details-left-column">
              <h2 className="service-main-heading">{service.title}</h2>
              <p className="service-desc-text">{service.desc}</p>

              {/* Key Benefits */}
              <div className="service-section-block">
                <h3>Key Benefits</h3>
                <div className="benefits-checklist">
                  {service.benefits.map((b, idx) => (
                    <div key={idx} className="benefit-check-item">
                      <span className="checkmark-icon">✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Process */}
              <div className="service-section-block">
                <h3>Our Process</h3>
                <div className="process-badges-row">
                  {service.process.map((p, idx) => (
                    <div key={idx} className="process-badge-card">
                      <span className="process-step-num">{p.step || (idx + 1)}</span>
                      <span className="process-step-title">{p.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="service-section-block">
                  <h3>FAQs</h3>
                  <div className="faq-accordion-list">
                    {service.faqs.map((faq, idx) => (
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
              )}
            </div>

            {/* Right Column: Call to Action Panel */}
            <div className="service-details-right-sidebar">
              <div className="cta-panel-card">
                <div className="cta-panel-icon-wrap">
                  {serviceIcons[service.icon] || serviceIcons.book}
                </div>
                <h3>Need This Service?</h3>
                <p>Get in touch with our experts for a free consultation.</p>
                <Link href={homeServiceAnchor} className="cta-panel-btn" style={{ marginBottom: '0.75rem', display: 'inline-flex' }}>
                  View on Home <span>→</span>
                </Link>
                <Link href="/contact" className="cta-panel-btn">
                  Contact Us <span>→</span>
                </Link>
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
