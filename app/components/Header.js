'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
  )
};

const dropdownItems = [
  { label: 'Bookkeeping', slug: 'bookkeeping' },
  { label: 'GST Filing', slug: 'gst-filing' },
  { label: 'Payroll', slug: 'payroll' },
  { label: 'Tax Planning', slug: 'tax-planning' },
  { label: 'Company Formation', slug: 'company-formation' },
  { label: 'Compliance', slug: 'compliance' },
  { label: 'Audit Services', slug: 'audit-services' },
  { label: 'Financial Advisory', slug: 'financial-advisory' }
];

const dropdownIcons = {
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
  )
};

// TopBar and Navbar are joined so scroll state is shared
export function TopBar() {
  // TopBar is rendered as part of the Navbar component's shared scroll context.
  // This export is kept for API compatibility but the real topbar is inside Navbar.
  return null;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topbarHidden, setTopbarHidden] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const TOPBAR_HEIGHT = 40; // px — topbar height, must match CSS

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setTopbarHidden(window.scrollY > TOPBAR_HEIGHT);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll entry animation triggers: add .animate-in class to cards as they scroll on-screen
  useEffect(() => {
    const cardSelectors = [
      '.service-card',
      '.testimonial-card',
      '.service-listing-card',
      '.benefit-card',
      '.gallery-item-card',
      '.value-card',
      '.leader-card',
      '.staff-card'
    ].join(',');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px', // trigger slightly before it enters the viewport
      threshold: 0.05
    });

    const observeCards = () => {
      const cards = document.querySelectorAll(cardSelectors);
      cards.forEach((card) => {
        if (!card.classList.contains('animate-in')) {
          observer.observe(card);
        }
      });
    };

    observeCards();

    // Since Next.js has client routing, page content changes. We observe DOM additions to capture new cards.
    const mutationObserver = new MutationObserver(() => {
      observeCards();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Team', href: '/team' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Services', href: '/services', dropdown: true },
    { label: 'Query', href: '/query' },
    { label: 'Career', href: '/career' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* ── Topbar ─────────────────────────────────────────────────── */}
      <div className={`topbar${topbarHidden ? ' topbar-hidden' : ''}`}>
        <div className="topbar-inner">
          <div className="topbar-left">
            <span className="topbar-item">
              {icons.phone}
              +91 9773545123
            </span>
            <span className="topbar-item topbar-item-email">
              {icons.mail}
              vineettaral@gmail.com
            </span>
          </div>
          <div className="topbar-socials">
            <a href="#" aria-label="Instagram" id="social-instagram">{icons.instagram}</a>
            <a href="#" aria-label="Facebook" id="social-facebook">{icons.facebook}</a>
            <a href="#" aria-label="Twitter/X" id="social-twitter">{icons.twitter}</a>
            <a href="#" aria-label="LinkedIn" id="social-linkedin">{icons.linkedin}</a>
            <a href="#" aria-label="YouTube" id="social-youtube">{icons.youtube}</a>
          </div>
        </div>
      </div>

      {/* ── Navbar ─────────────────────────────────────────────────── */}
      <nav className={`navbar${topbarHidden ? ' navbar-top' : ''}`}>
        <div className="navbar-inner">

          {/* Logo — LEFT */}
          <Link href="/" className="navbar-brand" id="nav-logo">
            <div className="brand-logo-icon">vt</div>
            <div className="brand-text-wrap">
              <span className="brand-name">Vineet Taral &amp; Associates</span>
              <span className="brand-sub">Chartered Accountants</span>
            </div>
          </Link>

          {/* Nav Links — CENTER */}
          <ul className="nav-links">
            {links.map((l) => {
              if (l.dropdown) {
                return (
                  <li key={l.label} className="nav-item-has-dropdown">
                    <a
                      href="#"
                      id={`nav-${l.label.toLowerCase()}`}
                      className="nav-dropdown-toggle"
                      onClick={(e) => e.preventDefault()}
                    >
                      {l.label}
                      <svg className="dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '10px', height: '10px', marginLeft: '4px', display: 'inline-block', verticalAlign: 'middle' }}>
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </a>
                    <div className="nav-dropdown-menu">
                      {dropdownItems.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/services/${item.slug}`}
                          className="nav-dropdown-item"
                          id={`nav-service-${item.slug}`}
                        >
                          <span className="dropdown-item-icon">
                            {dropdownIcons[item.slug]}
                          </span>
                          <span className="dropdown-item-label">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }
              return (
                <li key={l.label}>
                  <Link href={l.href} id={`nav-${l.label.toLowerCase()}`}>
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA Button — RIGHT */}
          <Link href="/contact" className="nav-cta-btn" id="nav-get-quote">
            Get a Quote
          </Link>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            id="hamburger-btn"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ────────────────────────────────────────────── */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMobileOpen(false)}>✕</button>
        {links.map((l) => {
          if (l.dropdown) {
            return (
              <div key={l.label} className="mobile-dropdown-wrapper">
                <button
                  className="mobile-dropdown-toggle"
                  onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                >
                  {l.label}
                  <svg className={`chevron${mobileDropdownOpen ? ' rotated' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '12px', height: '12px', marginLeft: '6px', transition: 'transform 0.25s ease', display: 'inline-block', verticalAlign: 'middle' }}>
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className={`mobile-dropdown-links${mobileDropdownOpen ? ' open' : ''}`}>
                  {dropdownItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      onClick={() => { setMobileOpen(false); setMobileDropdownOpen(false); }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          }
          return (
            <Link key={l.label} href={l.href} onClick={() => setMobileOpen(false)}>{l.label}</Link>
          );
        })}
        <Link href="/contact" onClick={() => setMobileOpen(false)} style={{ color: '#f59e0b', marginTop: '0.5rem' }}>
          Get a Quote
        </Link>
      </div>
    </>
  );
}
