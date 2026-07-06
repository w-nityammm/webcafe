'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

const serviceIcons = {
  bookkeeping: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  'gst-filing': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  payroll: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  'tax-planning': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="16" y2="18" />
      <line x1="8" y1="14" x2="16" y2="14" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="6" x2="16" y2="6" />
    </svg>
  ),
  'company-formation': (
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
  compliance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  'audit-services': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  'financial-advisory': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
};

const DEFAULT_SERVICES = [
  { slug: 'bookkeeping',        title: 'Bookkeeping',        desc: 'Accurate financial record-keeping, bank reconciliations, and periodic reporting for complete financial visibility.' },
  { slug: 'gst-filing',         title: 'GST Filing',          desc: 'Timely and accurate GST return filing with compliance monitoring and advisory on GST regulations.' },
  { slug: 'payroll',            title: 'Payroll',             desc: 'End-to-end payroll management including salary processing, TDS, PF/ESI compliance, and reporting.' },
  { slug: 'tax-planning',       title: 'Tax Planning',        desc: 'Strategic tax planning and optimization services to minimize liabilities while ensuring compliance.' },
  { slug: 'company-formation',  title: 'Company Formation',   desc: 'Seamless company registration, LLP formation, and incorporation services with complete documentation.' },
  { slug: 'compliance',         title: 'Compliance',          desc: 'Comprehensive regulatory compliance services including ROC filings, annual returns, and statutory audits.' },
  { slug: 'audit-services',     title: 'Audit Services',      desc: 'Independent audit and assurance services ensuring transparency and accuracy in financial reporting.' },
  { slug: 'financial-advisory', title: 'Financial Advisory',  desc: 'Expert financial advisory covering valuations, due diligence, mergers, and strategic planning.' },
];

export default function ServicesPage() {
  const [servicesContent, setServicesContent] = useState({});
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const [scRes, footerRes] = await Promise.all([
          fetch(`${API}/content/services_content`, { cache: 'no-store' }).then(r => r.json()),
          fetch(`${API}/content/footer`, { cache: 'no-store' }).then(r => r.json()),
        ]);
        if (scRes?.data) setServicesContent(scRes.data);
        if (footerRes?.data) setFooterData(footerRes.data);
      } catch (e) {
        console.error('Services page load error:', e);
      }
    }
    load();
  }, []);

  // Merge DB content over defaults
  const services = DEFAULT_SERVICES.map(s => ({
    ...s,
    ...(servicesContent[s.slug] || {}),
  }));

  return (
    <>
      <Navbar />

      {/* ── Banner ────────────────────────────────────────────────── */}
      <section className="about-banner" style={{ backgroundImage: "url('/about-banner.png')" }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>Our Services</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link>
            <span>›</span>
            <span className="active">Services</span>
          </div>
        </div>
      </section>

      {/* ── What We Offer ─────────────────────────────────────────── */}
      <section className="services-listing-section">
        <div className="services-listing-inner">
          <div className="services-listing-header">
            <h2>What We Offer</h2>
            <p>Comprehensive financial services to support every aspect of your business.</p>
          </div>

          <div className="services-listing-grid">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="service-listing-card"
                id={`service-card-${svc.slug}`}
              >
                <div className="service-listing-icon">
                  {serviceIcons[svc.slug]}
                </div>
                <div className="service-listing-body">
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                </div>
                <span className="service-listing-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
