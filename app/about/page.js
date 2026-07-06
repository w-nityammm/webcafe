'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

/* ── SVG Icons ────────────────────────────────────────────────── */
const icons = {
  mission: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  vision: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  integrity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  excellence: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  clientFocus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  trust: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '16px', height: '16px', color: '#f59e0b' }}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
};

/* ── Custom Counter Hook ───────────────────────────────────────── */
function useCounter(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatItem({ value, suffix, label, start }) {
  const count = useCounter(value, 1800, start);
  return (
    <div className="about-stat-card">
      <span className="about-stat-val">{count}{suffix}</span>
      <span className="about-stat-lbl">{label}</span>
    </div>
  );
}

export default function AboutPage() {
  const [aboutData, setAboutData] = useState(null);
  const [footerData, setFooterData] = useState(null);
  const [started, setStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [aboutRes, footerRes] = await Promise.all([
          fetch(`${API}/content/about_page`, { cache: 'no-store' }).then(r => r.json()),
          fetch(`${API}/content/footer`, { cache: 'no-store' }).then(r => r.json())
        ]);
        if (aboutRes.data) setAboutData(aboutRes.data);
        if (footerRes.data) setFooterData(footerRes.data);
      } catch (err) {
        console.error('Error loading about data:', err);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [aboutData]);

  // Fallback defaults
  const title = aboutData?.title || 'About Vineet Taral & Associates';
  const whoWeAre = aboutData?.whoWeAre || {
    heading: 'Who We Are',
    desc1: 'Vineet Taral & Associates is a leading chartered accountancy firm with a legacy of excellence spanning nearly two decades. We combine traditional values with modern innovation to deliver world-class financial services.',
    desc2: 'Our team of certified chartered accountants, tax experts, and financial advisors work collaboratively to provide comprehensive solutions tailored to each client\'s unique needs.',
    stats: [
      { value: 500, suffix: '+', label: 'Clients Served' },
      { value: 18, suffix: '+', label: 'Years Experience' },
      { value: 50, suffix: '+', label: 'Team Members' },
      { value: 12, suffix: '', label: 'Industry Awards' }
    ]
  };

  const missionVision = aboutData?.missionVision || {
    mission: {
      title: 'Our Mission',
      desc: 'To empower businesses with innovative financial solutions, ensuring compliance, growth, and long-term success through expert guidance and unwavering commitment.'
    },
    vision: {
      title: 'Our Vision',
      desc: 'To be the most trusted and innovative chartered accountancy firm globally, setting new benchmarks in financial services excellence.'
    }
  };

  const coreValues = aboutData?.coreValues || {
    title: 'Our Core Values',
    values: [
      { key: 'integrity', title: 'Integrity', desc: 'We uphold the highest ethical standards in every engagement.' },
      { key: 'excellence', title: 'Excellence', desc: 'We strive for perfection in all our services and deliverables.' },
      { key: 'clientFocus', title: 'Client Focus', desc: 'Your success is our primary mission and motivation.' },
      { key: 'trust', title: 'Trust', desc: 'We build lasting relationships founded on mutual trust.' }
    ]
  };

  const journey = aboutData?.journey || {
    title: 'Our Journey',
    timeline: [
      { year: '2005', title: 'Founded', desc: 'Vineet Taral & Associates established in Mumbai.' },
      { year: '2010', title: 'Expansion', desc: 'Opened offices in Delhi and Bangalore.' },
      { year: '2015', title: '500+ Clients', desc: 'Crossed 500 active clients milestone.' },
      { year: '2020', title: 'Digitalization', desc: 'Launched cloud-based compliance and advisory platform.' }
    ]
  };

  const valueIcons = {
    integrity: icons.integrity,
    excellence: icons.excellence,
    clientFocus: icons.clientFocus,
    trust: icons.trust
  };

  return (
    <>
      <Navbar />
      
      {/* Page Header Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${aboutData?.bannerImg || '/about-banner.png'}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>{title}</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">About</span>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-section bg-white">
        <div className="about-container" ref={statsRef}>
          <div className="about-row">
            <div className="about-col-6">
              <h2 className="about-heading">{whoWeAre.heading}</h2>
              <p className="about-desc">{whoWeAre.desc1}</p>
              <p className="about-desc">{whoWeAre.desc2}</p>
            </div>
            <div className="about-col-6">
              <div className="about-stats-grid">
                {whoWeAre.stats.map((s, idx) => (
                  <StatItem
                    key={s.label}
                    value={s.value}
                    suffix={s.suffix}
                    label={s.label}
                    start={started}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-section bg-gray">
        <div className="about-container">
          <div className="about-row gap-2">
            <div className="mission-card">
              <div className="mission-icon blue">{icons.mission}</div>
              <h3>{missionVision.mission.title}</h3>
              <p>{missionVision.mission.desc}</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon gold">{icons.vision}</div>
              <h3>{missionVision.vision.title}</h3>
              <p>{missionVision.vision.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-section bg-white text-center">
        <div className="about-container">
          <h2 className="about-heading">{coreValues.title}</h2>
          <div className="core-values-grid">
            {coreValues.values.map((v, idx) => (
              <div key={v.key || idx} className="value-card">
                <div className="value-icon">{valueIcons[v.key] || icons.integrity}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="about-section bg-gray">
        <div className="about-container">
          <h2 className="about-heading text-center" style={{ marginBottom: '3.5rem' }}>{journey.title}</h2>
          <div className="timeline-container">
            <div className="timeline-line" />
            {journey.timeline.map((item, idx) => (
              <div key={idx} className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
