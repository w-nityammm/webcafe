'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const API = 'http://localhost:5000/api';
import { TopBar, Navbar } from './components/Header';
import { Footer, WAFloat } from './components/Footer';

/* ── SVG Icons ────────────────────────────────────────────────── */
const icons = {
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  phoneContact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  ),
  mailContact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
  ),
  audit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  ),
  advisory: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  bookkeeping: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" /><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
    </svg>
  ),
  gst: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  payroll: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  tax: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  company: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
    </svg>
  ),
  compliance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  // Industry icons
  startup: (
    <svg viewBox="0 0 24 24" fill="white">
      <path d="M12 2.5c-3.5 4.5-4 8.1-4 9.5 0 2.21 1.79 4 4 4s4-1.79 4-4c0-1.4-.5-5-4-9.5zm0 11.5c-.83 0-1.5-.67-1.5-1.5S11.17 11 12 11s1.5.67 1.5 1.5S12.83 14 12 14zm-7 3.5l1.41-1.41C7.53 15.1 8 13.6 8 12h2c0 2.03-.74 3.87-2 5.25L9.41 18.7 8 20.11l-3-3.11zM16 12h2c0 1.6.47 3.1 1.59 4.09L21 17.5l-1.41 1.41C18.24 17.53 16 14.96 16 12z" />
    </svg>
  ),
  sme: (
    <svg viewBox="0 0 24 24" fill="white">
      <path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 00-6 0c0 .14.11.56.18 1H10c0-.5-.5-1-1-1H7c-.5 0-1 .5-1 1v11c0 .5.5 1 1 1h2c.5 0 1-.5 1-1v-1h6v1c0 .5.5 1 1 1h2c.5 0 1-.5 1-1V7c0-.5-.5-1-1-1zM8 9h8v9H8V9zm6-3c0-.55-.45-1-1-1s-1 .45-1 1v1h2V6z" />
    </svg>
  ),
  manufacturing: (
    <svg viewBox="0 0 24 24" fill="white">
      <path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.991.991 0 013 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9zM12 4.15L6.04 7.5 12 10.85l5.96-3.35L12 4.15zM5 15.91l6 3.38v-6.71L5 9.21v6.7zm8 3.38l6-3.38V9.21l-6 3.37v6.71z" />
    </svg>
  ),
  it: (
    <svg viewBox="0 0 24 24" fill="white">
      <path d="M20 3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h3l-1 1v1h12v-1l-1-1h3c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 13H4V5h16v11z" />
    </svg>
  ),
};



/* ── Hero ─────────────────────────────────────────────────────── */
function Hero({ data }) {
  const [current, setCurrent] = useState(0);

  const defaultSlides = [
    {
      img: '/hero-boardroom.png',
      title: 'Trusted Financial Partners',
      desc: 'Empowering businesses with strategic accounting and advisory services since 2005.',
      ctaPrimary: 'Contact Us',
      ctaPrimaryHref: '/contact',
      ctaSecondary: 'Our Services',
      ctaSecondaryHref: '/services',
    },
    {
      img: '/hero-team.png',
      title: 'Strategic Advisory',
      desc: 'Comprehensive consulting solutions tailored to your unique business needs.',
      ctaPrimary: 'Contact Us',
      ctaPrimaryHref: '/contact',
      ctaSecondary: 'Our Services',
      ctaSecondaryHref: '/services',
    },
    {
      img: '/hero-consulting.png',
      title: 'Expert Guidance',
      desc: 'Helping you navigate complex tax planning and corporate compliance seamlessly.',
      ctaPrimary: 'Contact Us',
      ctaPrimaryHref: '/contact',
      ctaSecondary: 'Our Services',
      ctaSecondaryHref: '/services',
    },
  ];

  const slides = data && data.slides && data.slides.length > 0 ? data.slides : defaultSlides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="hero">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`hero-slide${idx === current ? ' active' : ''}`}
        >
          <img
            src={slide.img}
            alt={slide.desc || 'Hero slide'}
            className="hero-img"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-content-inner">
              <div className="hero-title-wrap">
                <div className="hero-accent-bar" />
                <h1 className="hero-title">
                  {typeof slide.title === 'string' && slide.title.includes('<br />') ? (
                    <span dangerouslySetInnerHTML={{ __html: slide.title }} />
                  ) : (
                    slide.title
                  )}
                </h1>
              </div>
              <p className="hero-desc">{slide.desc}</p>
              <div className="hero-actions">
                <Link href={slide.ctaPrimaryHref || '/contact'} className="hero-btn-primary" id={`hero-primary-${idx}`}>
                  {slide.ctaPrimary || 'Contact Us'}
                </Link>
                <Link href={slide.ctaSecondaryHref || '/services'} className="hero-btn-outline" id={`hero-secondary-${idx}`}>
                  {slide.ctaSecondary || 'Our Services'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Hero dots overlay */}
      <div className="hero-dots">
        {slides.map((_, idx) => (
          <span
            key={idx}
            className={`hero-dot${idx === current ? ' active' : ''}`}
            onClick={() => setCurrent(idx)}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>
    </section>
  );
}

/* ── Services Section ─────────────────────────────────────────── */
function ServicesSection({ data }) {
  const serviceSlugMap = {
    'Bookkeeping': 'bookkeeping',
    'GST Filing': 'gst-filing',
    'Payroll': 'payroll',
    'Tax Planning': 'tax-planning',
    'Company Formation': 'company-formation',
    'Compliance': 'compliance',
    'Audit Services': 'audit-services',
    'Financial Advisory': 'financial-advisory'
  };

  const slugifyServiceTitle = (title) =>
    String(title || '')
      .trim()
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const defaultServices = [
    { id: 1, title: 'Bookkeeping', slug: 'bookkeeping', desc: 'Accurate financial record-keeping and reporting.', iconEl: icons.bookkeeping },
    { id: 2, title: 'GST Filing', slug: 'gst-filing', desc: 'Timely and compliant GST return filing.', iconEl: icons.gst },
    { id: 3, title: 'Payroll', slug: 'payroll', desc: 'End-to-end payroll management solutions.', iconEl: icons.payroll },
    { id: 4, title: 'Tax Planning', slug: 'tax-planning', desc: 'Strategic tax optimization and planning.', iconEl: icons.tax },
    { id: 5, title: 'Company Formation', slug: 'company-formation', desc: 'Seamless business incorporation services.', iconEl: icons.company },
    { id: 6, title: 'Compliance', slug: 'compliance', desc: 'Regulatory compliance and governance.', iconEl: icons.compliance },
    { id: 7, title: 'Audit Services', slug: 'audit-services', desc: 'Thorough and independent audit assurance.', iconEl: icons.audit },
    { id: 8, title: 'Financial Advisory', slug: 'financial-advisory', desc: 'Expert guidance for financial growth.', iconEl: icons.advisory },
  ];

  // Helper mapping to attach SVG elements to dynamic text keys
  const iconKeys = {
    'Bookkeeping': icons.bookkeeping,
    'GST Filing': icons.gst,
    'Payroll': icons.payroll,
    'Tax Planning': icons.tax,
    'Company Formation': icons.company,
    'Compliance': icons.compliance,
    'Audit Services': icons.audit,
    'Financial Advisory': icons.advisory
  };

  const heading = data && data.heading ? data.heading : 'Our Services';
  const subheading = data && data.subheading ? data.subheading : 'Comprehensive financial solutions tailored to drive your business forward.';
  
  const rawServices = data && data.services && data.services.length > 0 ? data.services : defaultServices;
  const services = rawServices.map(svc => ({
    ...svc,
    slug: svc.slug || serviceSlugMap[svc.title] || slugifyServiceTitle(svc.title),
    iconEl: iconKeys[svc.title] || icons.compliance
  }));

  return (
    <section id="services" className="services-section">
      <div className="services-wrap">
        <div className="services-header">
          <h2 className="section-title">{heading}</h2>
          <p className="section-sub">{subheading}</p>
        </div>
        <div className="services-grid">
          {services.map((s, idx) => (
            <Link key={s.id || idx} className="service-card" id={`service-${s.slug || s.id || idx}`} href={`/services/${s.slug || slugifyServiceTitle(s.title)}`}>
              <div className="svc-icon-box">{s.iconEl}</div>
              <h3 className="svc-title">{s.title}</h3>
              <p className="svc-desc">{s.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Animated Counter Hook ─────────────────────────────── */
function useCounter(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ── Stat Item with Counter ────────────────────────────── */
function StatCounter({ value, suffix, label, start }) {
  const count = useCounter(value, 1800, start);
  return (
    <div className="why-stat">
      <span className="why-stat-value">{count}{suffix}</span>
      <span className="why-stat-label">{label}</span>
    </div>
  );
}

/* ── Why Choose Us Section ────────────────────────────── */
function WhyChooseUs({ data }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const defaultStats = [
    { value: 500, suffix: '+', label: 'Clients Served' },
    { value: 18, suffix: '+', label: 'Years Experience' },
    { value: 50, suffix: '+', label: 'Team Members' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
  ];

  const heading = data && data.heading ? data.heading : 'Why Choose Us?';
  const desc = data && data.desc ? data.desc : 'With over 18 years of experience, we combine deep industry knowledge with innovative solutions to deliver exceptional financial services. Our team of certified professionals is committed to your success.';
  const stats = data && data.stats && data.stats.length > 0 ? data.stats : defaultStats;

  return (
    <section id="why" className="why-section">
      <div className="why-inner" ref={ref}>
        <div className="why-left">
          <h2 className="why-heading">{heading}</h2>
          <p className="why-desc">{desc}</p>
          <Link href="/about" className="why-learn-more" id="why-learn-more">
            Learn More &nbsp;→
          </Link>
        </div>
        <div className="why-stats-grid">
          {stats.map((s) => (
            <StatCounter
              key={s.label}
              value={s.value}
              suffix={s.suffix || '+'}
              label={s.label}
              start={started}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Industries Section ───────────────────────────────────────── */
function IndustriesSection({ data }) {
  const defaultIndustries = [
    { id: 1, icon: icons.startup, title: 'Startups', desc: 'Scaling from zero to success', blue: false },
    { id: 2, icon: icons.sme, title: 'SMEs', desc: 'Growth-focused financial solutions', blue: false },
    { id: 3, icon: icons.manufacturing, title: 'Manufacturing', desc: 'Cost optimization and compliance', blue: false },
    { id: 4, icon: icons.it, title: 'IT & Technology', desc: 'Tech-enabled financial services', blue: false },
  ];

  const iconKeys = {
    'Startups': icons.startup,
    'SMEs': icons.sme,
    'Manufacturing': icons.manufacturing,
    'IT & Technology': icons.it
  };

  const heading = data && data.heading ? data.heading : 'Industries We Serve';
  const subheading = data && data.subheading ? data.subheading : 'Specialized expertise across diverse industry verticals.';

  const rawIndustries = data && data.industries && data.industries.length > 0 ? data.industries : defaultIndustries;
  const industries = rawIndustries.map(ind => ({
    ...ind,
    icon: iconKeys[ind.title] || icons.it
  }));

  return (
    <section id="industries" className="industries-section">
      <div className="industries-wrap">
        <div className="industries-header">
          <h2 className="section-title">{heading}</h2>
          <p className="section-sub">{subheading}</p>
        </div>
        <div className="industries-grid">
          {industries.map((ind, idx) => (
            <div key={ind.id || idx} className="industry-card" id={`industry-${ind.id || idx}`}>
              <div className="ind-icon-circle">{ind.icon}</div>
              <h3 className="ind-title">{ind.title}</h3>
              <p className={`ind-desc${ind.blue ? ' blue' : ''}`}>{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ─────────────────────────────────────────────── */
function TestimonialsSection({ data }) {
  const defaultTestimonials = [
    {
      id: 1,
      rating: 5,
      text: '"Vineet Taral & Associates transformed our financial operations. Their expertise in tax planning saved us significantly."',
      name: 'Rajesh Sharma',
      role: 'CEO, TechVentures',
    },
    {
      id: 2,
      rating: 5,
      text: '"Professional, responsive, and incredibly knowledgeable. They made compliance feel effortless."',
      name: 'Priya Mehta',
      role: 'Founder, GreenLeaf Organics',
    },
    {
      id: 3,
      rating: 5,
      text: '"Their audit services gave us complete confidence in our financial reporting. Highly recommended."',
      name: 'Amit Patel',
      role: 'Director, BuildRight Constructions',
    },
  ];

  const heading = data && data.heading ? data.heading : 'What Our Clients Say';
  const subheading = data && data.subheading ? data.subheading : 'Trusted by businesses across industries.';
  const testimonials = data && data.testimonials && data.testimonials.length > 0 ? data.testimonials : defaultTestimonials;

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-wrap">
        <div className="testimonials-header">
          <h2 className="section-title">{heading}</h2>
          <p className="section-sub">{subheading}</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <div key={t.id || idx} className="testimonial-card" id={`testimonial-${t.id || idx}`}>
              <div className="t-stars">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <span key={i}>{icons.star}</span>
                ))}
              </div>
              <p className="t-quote">{t.text}</p>
              <p className="t-author-name">{t.name}</p>
              <p className="t-author-role">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Section ──────────────────────────────────────────────── */
function CTASection({ data }) {
  const heading = data && data.heading ? data.heading : 'Ready to Transform Your Financial Future?';
  const desc = data && data.desc ? data.desc : "Let's discuss how our expertise can help your business grow and thrive.";
  const buttonText = data && data.buttonText ? data.buttonText : 'Schedule a Consultation';

  return (
    <section id="cta" className="cta-section">
      <div className="cta-inner">
        <h2 className="cta-title">{heading}</h2>
        <p className="cta-desc">{desc}</p>
        <Link href="/contact" className="cta-btn" id="cta-schedule">
          {buttonText}
        </Link>
      </div>
    </section>
  );
}



export default function Home() {
  const [heroData, setHeroData] = useState(null);
  const [whyData, setWhyData] = useState(null);
  const [ctaData, setCtaData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [industriesData, setIndustriesData] = useState(null);
  const [testimonialsData, setTestimonialsData] = useState(null);
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    async function loadContent() {
      try {
        const [heroRes, whyRes, ctaRes, servicesRes, industriesRes, testimonialsRes, footerRes] = await Promise.all([
          fetch(`${API}/content/home_hero`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/home_why_choose_us`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/home_cta`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/home_services`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/home_industries`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/home_testimonials`, { cache: 'no-store' }).then((r) => r.json()),
          fetch(`${API}/content/footer`, { cache: 'no-store' }).then((r) => r.json()),
        ]);

        if (heroRes.data) setHeroData(heroRes.data);
        if (whyRes.data) setWhyData(whyRes.data);
        if (ctaRes.data) setCtaData(ctaRes.data);
        if (servicesRes.data) setServicesData(servicesRes.data);
        if (industriesRes.data) setIndustriesData(industriesRes.data);
        if (testimonialsRes.data) setTestimonialsData(testimonialsRes.data);
        if (footerRes.data) setFooterData(footerRes.data);
      } catch (err) {
        console.error('Error loading content:', err);
      }
    }
    loadContent();
  }, []);

  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero data={heroData} />
        <ServicesSection data={servicesData} />
        <WhyChooseUs data={whyData} />
        <IndustriesSection data={industriesData} />
        <TestimonialsSection data={testimonialsData} />
        <CTASection data={ctaData} />
      </main>
      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
