'use client';
import { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

const DEFAULT_CONTENT = {
  hero: {
    slides: [
      {
        img: '/hero-boardroom.png',
        title: 'Trusted Financial Partners',
        desc: 'Empowering businesses with strategic accounting and advisory services since 2005.',
      },
      {
        img: '/hero-team.png',
        title: 'Strategic Advisory',
        desc: 'Comprehensive consulting solutions tailored to your unique business needs.',
      },
      {
        img: '/hero-consulting.png',
        title: 'Expert Guidance',
        desc: 'Helping you navigate complex tax planning and corporate compliance seamlessly.',
      }
    ]
  },
  whyChooseUs: {
    heading: 'Why Choose Us?',
    desc: 'With over 18 years of experience, we combine deep industry knowledge with innovative solutions to deliver exceptional financial services. Our team of certified professionals is committed to your success.',
    stats: [
      { value: 500, suffix: '+', label: 'Clients Served' },
      { value: 18, suffix: '+', label: 'Years Experience' },
      { value: 50, suffix: '+', label: 'Team Members' },
      { value: 98, suffix: '%', label: 'Client Satisfaction' },
    ]
  },
  cta: {
    heading: 'Ready to Transform Your Financial Future?',
    desc: 'Let\'s discuss how our expertise can help your business grow and thrive.',
    buttonText: 'Schedule a Consultation'
  },
  services: {
    heading: 'Our Services',
    subheading: 'Comprehensive financial solutions tailored to drive your business forward.',
    services: [
      { id: 1, title: 'Bookkeeping', desc: 'Accurate financial record-keeping and reporting.' },
      { id: 2, title: 'GST Filing', desc: 'Timely and compliant GST return filing.' },
      { id: 3, title: 'Payroll', desc: 'End-to-end payroll management solutions.' },
      { id: 4, title: 'Tax Planning', desc: 'Strategic tax optimization and planning.' },
      { id: 5, title: 'Company Formation', desc: 'Seamless business incorporation services.' },
      { id: 6, title: 'Compliance', desc: 'Regulatory compliance and governance.' },
      { id: 7, title: 'Audit Services', desc: 'Thorough and independent audit assurance.' },
      { id: 8, title: 'Financial Advisory', desc: 'Expert guidance for financial growth.' }
    ]
  },
  industries: {
    heading: 'Industries We Serve',
    subheading: 'Specialized expertise across diverse industry verticals.',
    industries: [
      { id: 1, title: 'Startups', desc: 'Scaling from zero to success' },
      { id: 2, title: 'SMEs', desc: 'Growth-focused financial solutions' },
      { id: 3, title: 'Manufacturing', desc: 'Cost optimization and compliance' },
      { id: 4, title: 'IT & Technology', desc: 'Tech-enabled financial services' }
    ]
  },
  testimonials: {
    heading: 'What Our Clients Say',
    subheading: 'Trusted by businesses across industries.',
    testimonials: [
      {
        id: 1,
        rating: 5,
        text: '"Vineet Taral & Associates transformed our financial operations. Their expertise in tax planning saved us significantly."',
        name: 'Rajesh Sharma',
        role: 'CEO, TechVentures'
      },
      {
        id: 2,
        rating: 5,
        text: '"Professional, responsive, and incredibly knowledgeable. They made compliance feel effortless."',
        name: 'Priya Mehta',
        role: 'Founder, GreenLeaf Organics'
      },
      {
        id: 3,
        rating: 5,
        text: '"Their audit services gave us complete confidence in our financial reporting. Highly recommended."',
        name: 'Amit Patel',
        role: 'Director, BuildRight Constructions'
      }
    ]
  },
  about: {
    title: 'About Vineet Taral & Associates',
    whoWeAre: {
      heading: 'Who We Are',
      desc1: 'Vineet Taral & Associates is a leading chartered accountancy firm with a legacy of excellence spanning nearly two decades. We combine traditional values with modern innovation to deliver world-class financial services.',
      desc2: 'Our team of certified chartered accountants, tax experts, and financial advisors work collaboratively to provide comprehensive solutions tailored to each client\'s unique needs.',
      stats: [
        { value: 500, suffix: '+', label: 'Clients Served' },
        { value: 18, suffix: '+', label: 'Years Experience' },
        { value: 50, suffix: '+', label: 'Team Members' },
        { value: 12, suffix: '', label: 'Industry Awards' }
      ]
    },
    missionVision: {
      mission: {
        title: 'Our Mission',
        desc: 'To empower businesses with innovative financial solutions, ensuring compliance, growth, and long-term success through expert guidance and unwavering commitment.'
      },
      vision: {
        title: 'Our Vision',
        desc: 'To be the most trusted and innovative chartered accountancy firm globally, setting new benchmarks in financial services excellence.'
      }
    },
    coreValues: {
      title: 'Our Core Values',
      values: [
        { key: 'integrity', title: 'Integrity', desc: 'We uphold the highest ethical standards in every engagement.' },
        { key: 'excellence', title: 'Excellence', desc: 'We strive for perfection in all our services and deliverables.' },
        { key: 'clientFocus', title: 'Client Focus', desc: 'Your success is our primary mission and motivation.' },
        { key: 'trust', title: 'Trust', desc: 'We build lasting relationships founded on mutual trust.' }
      ]
    },
    journey: {
      title: 'Our Journey',
      timeline: [
        { year: '2005', title: 'Founded', desc: 'Vineet Taral & Associates established in Mumbai.' },
        { year: '2010', title: 'Expansion', desc: 'Opened offices in Delhi and Bangalore.' },
        { year: '2015', title: '500+ Clients', desc: 'Crossed 500 active clients milestone.' },
        { year: '2020', title: 'Digitalization', desc: 'Launched cloud-based compliance and advisory platform.' }
      ]
    }
  },
  teamContent: {
    title: 'Our Team',
    leadership: {
      heading: 'Leadership',
      subheading: 'Meet the partners driving our firm\'s vision and excellence.',
      leaders: [
        { name: 'Vineet Taral', role: 'Managing Partner', dept: 'Audit & Assurance', img: '/avatar-vineet.png' },
        { name: 'CA Anita Krishnan', role: 'Senior Partner', dept: 'Tax Advisory', img: '/avatar-anita.png' },
        { name: 'CA Rahul Gupta', role: 'Partner', dept: 'Financial Advisory', img: '/avatar-rahul.png' }
      ]
    },
    team: {
      heading: 'Our Team',
      subheading: 'Dedicated professionals committed to delivering exceptional results.',
      members: [
        { name: 'Neha Sharma', role: 'Senior Manager - Audit', initials: 'NS' },
        { name: 'Arun Mehta', role: 'Manager - Tax Compliance', initials: 'AM' },
        { name: 'Sneha Patel', role: 'Manager - GST Services', initials: 'SP' },
        { name: 'Rohan Das', role: 'Manager - Payroll', initials: 'RD' },
        { name: 'Kavita Iyer', role: 'Senior Associate - Bookkeeping', initials: 'KI' },
        { name: 'Suresh Nair', role: 'Associate - Company Formation', initials: 'SN' }
      ]
    },
    certifications: {
      heading: 'Certifications & Expertise',
      list: ['ICAI Certified', 'ISO 27001', 'DISA Qualified', 'GST Practitioner', 'IFRS Expert', 'Forensic Accounting']
    }
  },
  galleryContent: {
    title: 'Gallery',
    bannerImg: '/media__1783326145465.png',
    heading: 'Our Gallery',
    filters: ['All', 'Office', 'Events'],
    items: [
      { id: 1, title: 'Boardroom Meeting', category: 'Office', img: '/hero-boardroom.png' },
      { id: 2, title: 'Partners Discussion', category: 'Events', img: '/media__1783326132057.png' },
      { id: 3, title: 'Strategy Meeting', category: 'Events', img: '/media__1783326132098.png' },
      { id: 4, title: 'Office Infrastructure', category: 'Office', img: '/media__1783326132129.png' },
      { id: 5, title: 'Reception Lobby', category: 'Office', img: '/media__1783324534142.png' },
      { id: 6, title: 'Financial Systems', category: 'Events', img: '/media__1783325382471.png' }
    ]
  },
  queryContent: {
    title: 'Query',
    bannerImg: '/about-banner.png',
    heading: 'Have a Question?',
    subheading: 'Submit your query and our team will respond within 24 hours.',
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      { q: 'What services does your firm offer?', a: 'We offer audit, taxation, corporate advisory, bookkeeping, regulatory compliance, and startup advisory services.' },
      { q: 'How can I schedule a consultation?', a: 'You can schedule a consultation by filling out the query form or calling us directly at our office numbers.' },
      { q: 'Do you serve clients outside India?', a: 'Yes, we provide international taxation and business setup advisory services for NRIs and foreign entities.' },
      { q: 'What industries do you specialize in?', a: 'We specialize in IT & Tech, manufacturing, retail, startups, real estate, and healthcare services.' }
    ]
  },
  careerContent: {
    title: 'Careers',
    bannerImg: '/team-banner.png',
    heading: 'Join Our Team',
    subheading: 'Build your career with a firm that values growth, innovation, and excellence.',
    benefits: [
      { icon: 'growth', title: 'Career Growth', desc: 'Clear progression paths and mentorship.' },
      { icon: 'health', title: 'Health Benefits', desc: 'Comprehensive medical insurance coverage.' },
      { icon: 'culture', title: 'Team Culture', desc: 'Collaborative and inclusive work environment.' },
      { icon: 'learning', title: 'Learning', desc: 'Sponsored certifications and training programs.' }
    ],
    formHeading: 'Submit Your Application'
  },
  contactContent: {
    description: 'Reach out to us for expert accounting, tax, and advisory support tailored to your business needs.',
    phone: '+91 9773545123',
    email: 'vineettaral@gmail.com',
    address: 'Shiv Shankar Nagar, Near Nirmal Vidhyalaya, Salt Pan Road, Wadala East, Mumbai - 400037',
    workingHours: 'Mon - Sat: 10.00 AM - 07.00 PM',
    mapEmbedUrl: ''
  },
  footer: {
    description: 'A premier chartered accountancy firm delivering world-class financial services with integrity, precision, and innovation.',
    phone: '+91 9773545123',
    email: 'vineettaral@gmail.com',
    address: 'Shiv Shankar Nagar, Near Nirmal Vidhyalaya, Salt Pan Road, Wadala East, Mumbai - 400037',
    workingHours: 'Mon - Sat: 10.00 AM - 07.00 PM',
    facebookUrl: 'https://facebook.com/...',
    twitterUrl: 'https://x.com/...'
  }
};

function ImageSelector({ src, onChange, label = "Image" }) {
  return (
    <div className="slide-image-preview">
      {src ? (
        <img src={src} alt={label} style={{ maxWidth: '140px', maxHeight: '80px', objectFit: 'cover' }} />
      ) : (
        <div className="no-image-placeholder">No Image</div>
      )}
      <div className="image-preview-actions">
        <button
          className="btn-small-white"
          type="button"
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  onChange(reader.result);
                };
                reader.readAsDataURL(file);
              }
            };
            input.click();
          }}
        >
          Change Image
        </button>
        <button
          className="btn-small-red"
          type="button"
          onClick={() => onChange('')}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('pages'); // 'pages' | 'footer' | 'contact'
  const [editingPage, setEditingPage] = useState(null); // null | 'home'
  const [statusMessage, setStatusMessage] = useState(null);

  // Dynamic Content States
  const [hero, setHero] = useState(DEFAULT_CONTENT.hero);
  const [whyChooseUs, setWhyChooseUs] = useState(DEFAULT_CONTENT.whyChooseUs);
  const [cta, setCta] = useState(DEFAULT_CONTENT.cta);
  const [services, setServices] = useState(DEFAULT_CONTENT.services);
  const [industries, setIndustries] = useState(DEFAULT_CONTENT.industries);
  const [testimonials, setTestimonials] = useState(DEFAULT_CONTENT.testimonials);
  const [about, setAbout] = useState(DEFAULT_CONTENT.about);
  const [teamContent, setTeamContent] = useState(DEFAULT_CONTENT.teamContent);
  const [galleryContent, setGalleryContent] = useState(DEFAULT_CONTENT.galleryContent);
  const [queryContent, setQueryContent] = useState(DEFAULT_CONTENT.queryContent);
  const [careerContent, setCareerContent] = useState(DEFAULT_CONTENT.careerContent);
  const [contactContent, setContactContent] = useState(DEFAULT_CONTENT.contactContent);
  const [submittedQueries, setSubmittedQueries] = useState([]);
  const [jobApplications, setJobApplications] = useState([]);
  const [submittedContacts, setSubmittedContacts] = useState([]);
  const [servicesContent, setServicesContent] = useState({});
  const [footer, setFooter] = useState(DEFAULT_CONTENT.footer);

  const serviceDefinitions = [
    { slug: 'bookkeeping', label: 'Bookkeeping' },
    { slug: 'gst-filing', label: 'GST Filing' },
    { slug: 'payroll', label: 'Payroll' },
    { slug: 'tax-planning', label: 'Tax Planning' },
    { slug: 'company-formation', label: 'Company Formation' },
    { slug: 'compliance', label: 'Compliance' },
    { slug: 'audit-services', label: 'Audit Services' },
    { slug: 'financial-advisory', label: 'Financial Advisory' },
  ];
  const currentServiceDefinition = serviceDefinitions.find((service) => service.slug === editingPage);

  const buildServiceDefaults = (slug, label) => ({
    title: label,
    slug,
    icon: 'book',
    desc: `${label} page content`,
    benefits: [
      'Expert consultation',
      'Statutory compliance',
      'Timely execution',
      'Transparent pricing'
    ],
    process: [
      { step: 1, title: 'Requirement analysis' },
      { step: 2, title: 'Action planning' },
      { step: 3, title: 'Filing & execution' },
      { step: 4, title: 'Completion review' }
    ],
    faqs: [
      { q: `How do I start ${label.toLowerCase()}?`, a: 'Get in touch with us using the consultation request button or our contact numbers.' }
    ]
  });

  const getServiceContent = (slug, label) => servicesContent[slug] || buildServiceDefaults(slug, label);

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

  // Fetch all settings
  useEffect(() => {
    async function fetchData() {
      try {
        const [
          heroRes, whyRes, ctaRes, servicesRes, industriesRes, testimonialsRes,
          aboutRes, teamRes, galleryRes, queryRes, careerRes, contactRes, queriesListRes,
          careersListRes, contactsListRes, servicesContentRes, footerRes
        ] = await Promise.all([
          fetchJsonSafely(`${API}/content/home_hero`),
          fetchJsonSafely(`${API}/content/home_why_choose_us`),
          fetchJsonSafely(`${API}/content/home_cta`),
          fetchJsonSafely(`${API}/content/home_services`),
          fetchJsonSafely(`${API}/content/home_industries`),
          fetchJsonSafely(`${API}/content/home_testimonials`),
          fetchJsonSafely(`${API}/content/about_page`),
          fetchJsonSafely(`${API}/content/team_page`),
          fetchJsonSafely(`${API}/content/gallery_page`),
          fetchJsonSafely(`${API}/content/query_page`),
          fetchJsonSafely(`${API}/content/career_page`),
          fetchJsonSafely(`${API}/content/contact_page`),
          fetchJsonSafely(`${API}/queries`),
          fetchJsonSafely(`${API}/careers`),
          fetchJsonSafely(`${API}/contacts`),
          fetchJsonSafely(`${API}/content/services_content`),
          fetchJsonSafely(`${API}/footer`),
        ]);

        if (heroRes?.data) setHero(heroRes.data);
        if (whyRes?.data) setWhyChooseUs(whyRes.data);
        if (ctaRes?.data) setCta(ctaRes.data);
        if (servicesRes?.data) setServices(servicesRes.data);
        if (industriesRes?.data) setIndustries(industriesRes.data);
        if (testimonialsRes?.data) setTestimonials(testimonialsRes.data);
        if (aboutRes?.data) setAbout(aboutRes.data);
        if (teamRes?.data) setTeamContent(teamRes.data);
        if (galleryRes?.data) setGalleryContent(galleryRes.data);
        if (queryRes?.data) setQueryContent(queryRes.data);
        if (careerRes?.data) setCareerContent(careerRes.data);
        if (contactRes?.data) setContactContent(contactRes.data);
        if (queriesListRes?.data) setSubmittedQueries(queriesListRes.data);
        if (careersListRes?.data) setJobApplications(careersListRes.data);
        if (contactsListRes?.data) setSubmittedContacts(contactsListRes.data);
        const legacyServices = servicesContentRes?.data || {};
        const serviceEntries = await Promise.all(serviceDefinitions.map(({ slug }) => fetchJsonSafely(`${API}/content/service_${slug}`)));
        const nextServiceContent = {};
        serviceDefinitions.forEach(({ slug, label }, index) => {
          nextServiceContent[slug] = serviceEntries[index]?.data || legacyServices[slug] || buildServiceDefaults(slug, label);
        });
        setServicesContent(nextServiceContent);
        if (footerRes?.data) setFooter(footerRes.data);
      } catch (err) {
        console.error('Error fetching admin data:', err);
      }
    }
    fetchData();
  }, []);

  const handleSave = async (key, data) => {
    setStatusMessage({ type: 'loading', text: 'Saving changes...' });
    try {
      const res = await fetch(`${API}/content/${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatusMessage({ type: 'success', text: 'Changes published successfully!' });
      } else {
        setStatusMessage({ type: 'error', text: 'Failed to publish changes.' });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error connecting to the server.' });
    }
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleHeroSlideChange = (index, field, value) => {
    const newSlides = [...hero.slides];
    newSlides[index] = { ...newSlides[index], [field]: value };
    setHero({ ...hero, slides: newSlides });
  };

  const handleStatChange = (index, field, value) => {
    const newStats = [...whyChooseUs.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setWhyChooseUs({ ...whyChooseUs, stats: newStats });
  };

  const handleServiceChange = (index, field, value) => {
    const newServices = [...services.services];
    newServices[index] = { ...newServices[index], [field]: value };
    setServices({ ...services, services: newServices });
  };

  const handleIndustryChange = (index, field, value) => {
    const newIndustries = [...industries.industries];
    newIndustries[index] = { ...newIndustries[index], [field]: value };
    setIndustries({ ...industries, industries: newIndustries });
  };

  const handleTestimonialChange = (index, field, value) => {
    const newTestimonials = [...testimonials.testimonials];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    setTestimonials({ ...testimonials, testimonials: newTestimonials });
  };

  // About handlers
  const handleAboutWhoStatChange = (index, field, value) => {
    const newStats = [...about.whoWeAre.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setAbout({ ...about, whoWeAre: { ...about.whoWeAre, stats: newStats } });
  };

  const handleAboutValueChange = (index, field, value) => {
    const newValues = [...about.coreValues.values];
    newValues[index] = { ...newValues[index], [field]: value };
    setAbout({ ...about, coreValues: { ...about.coreValues, values: newValues } });
  };

  const handleAboutTimelineChange = (index, field, value) => {
    const newTimeline = [...about.journey.timeline];
    newTimeline[index] = { ...newTimeline[index], [field]: value };
    setAbout({ ...about, journey: { ...about.journey, timeline: newTimeline } });
  };

  const handleLeaderChange = (index, field, value) => {
    if (!teamContent?.leadership?.leaders) return;
    const newLeaders = [...teamContent.leadership.leaders];
    newLeaders[index] = { ...newLeaders[index], [field]: value };
    setTeamContent({
      ...teamContent,
      leadership: { ...teamContent.leadership, leaders: newLeaders }
    });
  };

  const handleMemberChange = (index, field, value) => {
    if (!teamContent?.team?.members) return;
    const newMembers = [...teamContent.team.members];
    newMembers[index] = { ...newMembers[index], [field]: value };
    setTeamContent({
      ...teamContent,
      team: { ...teamContent.team, members: newMembers }
    });
  };

  const handleGalleryItemChange = (index, field, value) => {
    if (!galleryContent?.items) return;
    const newItems = [...galleryContent.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setGalleryContent({
      ...galleryContent,
      items: newItems
    });
  };

  const handleFaqChange = (index, field, value) => {
    if (!queryContent?.faqs) return;
    const newFaqs = [...queryContent.faqs];
    newFaqs[index] = { ...newFaqs[index], [field]: value };
    setQueryContent({ ...queryContent, faqs: newFaqs });
  };

  const handleBenefitChange = (index, field, value) => {
    if (!careerContent?.benefits) return;
    const newBenefits = [...careerContent.benefits];
    newBenefits[index] = { ...newBenefits[index], [field]: value };
    setCareerContent({ ...careerContent, benefits: newBenefits });
  };

  // ── Service content handlers ──────────────────────────────────────
  const handleServiceFieldChange = (slug, field, value) => {
    const label = serviceDefinitions.find((service) => service.slug === slug)?.label || slug;
    const current = getServiceContent(slug, label);
    setServicesContent({ ...servicesContent, [slug]: { ...current, [field]: value } });
  };
  const handleServiceBenefitChange = (slug, index, value) => {
    const label = serviceDefinitions.find((service) => service.slug === slug)?.label || slug;
    const current = getServiceContent(slug, label);
    const newBenefits = [...(current.benefits || [])];
    newBenefits[index] = value;
    setServicesContent({ ...servicesContent, [slug]: { ...current, benefits: newBenefits } });
  };
  const handleServiceProcessChange = (slug, index, value) => {
    const label = serviceDefinitions.find((service) => service.slug === slug)?.label || slug;
    const current = getServiceContent(slug, label);
    const newProcess = [...(current.process || [])];
    newProcess[index] = { ...newProcess[index], title: value };
    setServicesContent({ ...servicesContent, [slug]: { ...current, process: newProcess } });
  };
  const handleServiceFaqChange = (slug, index, field, value) => {
    const label = serviceDefinitions.find((service) => service.slug === slug)?.label || slug;
    const current = getServiceContent(slug, label);
    const newFaqs = [...(current.faqs || [])];
    newFaqs[index] = { ...newFaqs[index], [field]: value };
    setServicesContent({ ...servicesContent, [slug]: { ...current, faqs: newFaqs } });
  };

  const isSaving = statusMessage?.type === 'loading';
  const currentServiceContent = currentServiceDefinition
    ? getServiceContent(currentServiceDefinition.slug, currentServiceDefinition.label)
    : null;

  return (
    <div className="admin-container">
      {/* Admin Header */}
      <header className="admin-header">
        <div className="admin-header-inner">
          <div className="admin-logo">
            <span className="dot-active">●</span> Admin Panel
          </div>
          <div className="admin-user-nav">
            <button className="btn-secondary-link">Change Password</button>
            <button className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="admin-main">
        {statusMessage && (
          <div className={`status-toast ${statusMessage.type}`}>
            {statusMessage.type === 'loading' && <span className="spinner"></span>}
            {statusMessage.text}
          </div>
        )}

        {!editingPage ? (
          <>
            <h1 className="admin-title">Content Management</h1>

            {/* Tabs */}
            <div className="admin-tabs">
              <button
                className={`tab-btn ${activeTab === 'pages' ? 'active' : ''}`}
                onClick={() => setActiveTab('pages')}
              >
                Pages
              </button>
              <button
                className={`tab-btn ${activeTab === 'footer' ? 'active' : ''}`}
                onClick={() => setActiveTab('footer')}
              >
                Footer
              </button>
              <button
                className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
                onClick={() => setActiveTab('contact')}
              >
                Contact Us
              </button>
            </div>

            {/* Tab Contents */}
            <div className="tab-content">
              {activeTab === 'pages' && (
                <div className="pages-list-card">
                  <p className="section-instruction">Select a page to edit its sections.</p>

                  <div className="page-item" onClick={() => setEditingPage('home')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">Home - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/home - 6 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  <div className="page-item" onClick={() => setEditingPage('about')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">About Us - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/about - 5 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  <div className="page-item" onClick={() => setEditingPage('team')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">Our Team - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/team - 3 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  <div className="page-item" onClick={() => setEditingPage('gallery')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">Gallery - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/gallery - 2 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  <div className="page-item" onClick={() => setEditingPage('query')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">Query Page - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/query - 2 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  <div className="page-item" onClick={() => setEditingPage('career')}>
                    <div className="page-item-info">
                      <span className="file-icon">📄</span>
                      <div>
                        <div className="page-item-name">Careers Page - Vineet Taral &amp; Associates</div>
                        <div className="page-item-sub">/career - 3 sections</div>
                      </div>
                    </div>
                    <div className="page-item-status">
                      <span className="badge-published">PUBLISHED</span>
                      <span className="arrow-right">→</span>
                    </div>
                  </div>

                  {serviceDefinitions.map(({ slug, label }) => (
                    <div key={slug} className="page-item" onClick={() => setEditingPage(slug)}>
                      <div className="page-item-info">
                        <span className="file-icon">📄</span>
                        <div>
                          <div className="page-item-name">{label} Service - Vineet Taral &amp; Associates</div>
                          <div className="page-item-sub">/services/{slug} - dedicated service page</div>
                        </div>
                      </div>
                      <div className="page-item-status">
                        <span className="badge-published">PUBLISHED</span>
                        <span className="arrow-right">→</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ── Service Page Editors ─────────────────────────────────────── */}
              {serviceDefinitions.map(({ slug, label }) => editingPage === slug && (
                <div key={slug} className="admin-form-card">
                  <div className="page-editor-header">
                    <button className="back-btn" onClick={() => setEditingPage(null)}>← Back</button>
                    <h3>{label} Service Page</h3>
                  </div>
                  <p className="form-subinstruction">Edit the text for this service page independently from the other services.</p>

                  <div className="editor-sections">
                    <div className="editor-section-block">
                      <h3 className="section-block-title">SECTION 1 — PAGE HEADER</h3>
                      <div className="form-group-full">
                        <label>Page Title</label>
                        <input
                          type="text"
                          value={getServiceContent(slug, label).title || ''}
                          onChange={(e) => handleServiceFieldChange(slug, 'title', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Short Description</label>
                        <textarea
                          rows={4}
                          value={getServiceContent(slug, label).desc || ''}
                          onChange={(e) => handleServiceFieldChange(slug, 'desc', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="editor-section-block">
                      <h3 className="section-block-title">SECTION 2 — KEY BENEFITS</h3>
                      {(getServiceContent(slug, label).benefits || []).map((benefit, index) => (
                        <input
                          key={index}
                          type="text"
                          value={benefit}
                          onChange={(e) => handleServiceBenefitChange(slug, index, e.target.value)}
                          placeholder={`Benefit ${index + 1}`}
                          style={{ marginBottom: '0.75rem', display: 'block', width: '100%' }}
                        />
                      ))}
                    </div>

                    <div className="editor-section-block">
                      <h3 className="section-block-title">SECTION 3 — PROCESS STEPS</h3>
                      {(getServiceContent(slug, label).process || []).map((step, index) => (
                        <input
                          key={index}
                          type="text"
                          value={step.title || ''}
                          onChange={(e) => handleServiceProcessChange(slug, index, e.target.value)}
                          placeholder={`Step ${index + 1} title`}
                          style={{ marginBottom: '0.75rem', display: 'block', width: '100%' }}
                        />
                      ))}
                    </div>

                    <div className="editor-section-block">
                      <h3 className="section-block-title">SECTION 4 — FAQS</h3>
                      {(getServiceContent(slug, label).faqs || []).map((faq, index) => (
                        <div key={index} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                          <div className="form-group-full">
                            <label>Question {index + 1}</label>
                            <input
                              type="text"
                              value={faq.q || ''}
                              onChange={(e) => handleServiceFaqChange(slug, index, 'q', e.target.value)}
                            />
                          </div>
                          <div className="form-group-full" style={{ marginBottom: 0 }}>
                            <label>Answer {index + 1}</label>
                            <textarea
                              value={faq.a || ''}
                              onChange={(e) => handleServiceFaqChange(slug, index, 'a', e.target.value)}
                              rows={3}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="editor-bottom-bar">
                    <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
                    <button
                      className="btn-primary"
                      onClick={async () => {
                        await handleSave(`service_${slug}`, getServiceContent(slug, label));
                        setEditingPage(null);
                      }}
                    >
                      Publish
                    </button>
                  </div>
                </div>
              ))}

              {activeTab === 'footer' && (
                <div className="admin-form-card">
                  <h3>Footer Content</h3>
                  <p className="form-subinstruction">Edit the footer description, contact details, and social media links.</p>

                  <div className="form-group-full">
                    <label>Footer Description</label>
                    <textarea
                      value={footer.description}
                      onChange={(e) => setFooter({ ...footer, description: e.target.value })}
                      placeholder="Brief description shown in the footer..."
                      rows={3}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="text"
                        value={footer.phone}
                        onChange={(e) => setFooter({ ...footer, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={footer.email}
                        onChange={(e) => setFooter({ ...footer, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group-full">
                    <label>Address</label>
                    <input
                      type="text"
                      value={footer.address}
                      onChange={(e) => setFooter({ ...footer, address: e.target.value })}
                    />
                  </div>

                  <div className="form-group-full">
                    <label>Working Hours</label>
                    <input
                      type="text"
                      value={footer.workingHours}
                      onChange={(e) => setFooter({ ...footer, workingHours: e.target.value })}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Facebook URL</label>
                      <input
                        type="text"
                        value={footer.facebookUrl}
                        onChange={(e) => setFooter({ ...footer, facebookUrl: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>X / Twitter URL</label>
                      <input
                        type="text"
                        value={footer.twitterUrl}
                        onChange={(e) => setFooter({ ...footer, twitterUrl: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-actions-bar">
                    <button className="btn-secondary" onClick={() => setActiveTab('pages')}>Cancel</button>
                    <button className="btn-primary" onClick={() => handleSave('footer', footer)}>Publish</button>
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="admin-form-card">
                  <h3>Contact Us Content</h3>
                  <p className="form-subinstruction">Edit the contact page details and Google Maps embed URL.</p>

                  <div className="form-group-full">
                    <label>Contact Page Description</label>
                    <textarea
                      value={contactContent.description}
                      onChange={(e) => setContactContent({ ...contactContent, description: e.target.value })}
                      placeholder="Short description shown on the contact page..."
                      rows={3}
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="text"
                        value={contactContent.phone}
                        onChange={(e) => setContactContent({ ...contactContent, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={contactContent.email}
                        onChange={(e) => setContactContent({ ...contactContent, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group-full">
                    <label>Address</label>
                    <input
                      type="text"
                      value={contactContent.address}
                      onChange={(e) => setContactContent({ ...contactContent, address: e.target.value })}
                    />
                  </div>

                  <div className="form-group-full">
                    <label>Working Hours</label>
                    <input
                      type="text"
                      value={contactContent.workingHours}
                      onChange={(e) => setContactContent({ ...contactContent, workingHours: e.target.value })}
                    />
                  </div>

                  <div className="form-group-full">
                    <label>Google Maps Embed URL</label>
                    <input
                      type="text"
                      value={contactContent.mapEmbedUrl}
                      onChange={(e) => setContactContent({ ...contactContent, mapEmbedUrl: e.target.value })}
                      placeholder="Paste the Google Maps embed src URL here"
                    />
                  </div>

                  <div className="form-actions-bar">
                    <button className="btn-secondary" onClick={() => setActiveTab('pages')}>Cancel</button>
                    <button className="btn-primary" onClick={() => handleSave('contact_page', contactContent)}>Publish</button>
                  </div>
                </div>
              )}

              {activeTab === 'queries' && (
                <div className="admin-form-card">
                  <h3>Submitted Customer Queries</h3>
                  <p className="form-subinstruction">View inquiries received via the /query form.</p>
                  
                  {submittedQueries.length === 0 ? (
                    <div className="no-records-card">No queries submitted yet.</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                          </tr>
                        </thead>
                        <tbody>
                          {submittedQueries.map((q, idx) => (
                            <tr key={q.id || idx}>
                              <td style={{ whiteSpace: 'nowrap' }}>{new Date(q.created_at).toLocaleDateString()}</td>
                              <td style={{ fontWeight: 'bold' }}>{q.name}</td>
                              <td><a href={`mailto:${q.email}`} className="table-email-link">{q.email}</a></td>
                              <td style={{ fontWeight: '600' }}>{q.subject}</td>
                              <td><div className="table-msg-clamp" title={q.message}>{q.message}</div></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'careers' && (
                <div className="admin-form-card">
                  <h3>Job Applications</h3>
                  <p className="form-subinstruction">View candidate job applications received via the /career form.</p>

                  {jobApplications.length === 0 ? (
                    <div className="no-records-card">No job applications submitted yet.</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Contact</th>
                            <th>Position</th>
                            <th>Cover Letter</th>
                          </tr>
                        </thead>
                        <tbody>
                          {jobApplications.map((app, idx) => (
                            <tr key={app.id || idx}>
                              <td style={{ whiteSpace: 'nowrap' }}>{new Date(app.created_at).toLocaleDateString()}</td>
                              <td style={{ fontWeight: 'bold' }}>{app.full_name}</td>
                              <td>
                                <div><a href={`mailto:${app.email}`} className="table-email-link">{app.email}</a></div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>{app.mobile_number}</div>
                              </td>
                              <td style={{ fontWeight: '600' }}>{app.position}</td>
                              <td><div className="table-msg-clamp" title={app.cover_letter}>{app.cover_letter}</div></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'contacts' && (
                <div className="admin-form-card">
                  <h3>Contact Messages</h3>
                  <p className="form-subinstruction">View inquiries received via the /contact form.</p>

                  {submittedContacts.length === 0 ? (
                    <div className="no-records-card">No contact messages submitted yet.</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Subject</th>
                            <th>Message</th>
                          </tr>
                        </thead>
                        <tbody>
                          {submittedContacts.map((c, idx) => (
                            <tr key={c.id || idx}>
                              <td style={{ whiteSpace: 'nowrap' }}>{new Date(c.created_at).toLocaleDateString()}</td>
                              <td style={{ fontWeight: 'bold' }}>{c.name}</td>
                              <td><a href={`mailto:${c.email}`} className="table-email-link">{c.email}</a></td>
                              <td style={{ whiteSpace: 'nowrap' }}>{c.phone || '-'}</td>
                              <td style={{ fontWeight: '600' }}>{c.subject || '-'}</td>
                              <td><div className="table-msg-clamp" title={c.message}>{c.message}</div></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : editingPage === 'home' ? (
          <>
            {/* Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>Home - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('home_hero', hero);
                    await handleSave('home_why_choose_us', whyChooseUs);
                    await handleSave('home_services', services);
                    await handleSave('home_industries', industries);
                    await handleSave('home_testimonials', testimonials);
                    await handleSave('home_cta', cta);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - HERO SLIDER */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — HERO SLIDER</h3>

                {hero.slides.map((slide, idx) => (
                  <div key={idx} className="slide-editor-card">
                    <h4>Slide {idx + 1}</h4>
                    <ImageSelector src={slide.img} onChange={(val) => handleHeroSlideChange(idx, 'img', val)} label={`Slide ${idx + 1}`} />

                    <div className="form-group-full">
                      <label>Heading</label>
                      <input
                        type="text"
                        value={slide.title}
                        onChange={(e) => handleHeroSlideChange(idx, 'title', e.target.value)}
                      />
                    </div>

                    <div className="form-group-full">
                      <label>Subheading / Description</label>
                      <textarea
                        value={slide.desc}
                        onChange={(e) => handleHeroSlideChange(idx, 'desc', e.target.value)}
                        rows={2}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 2 - SERVICES */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — SERVICES</h3>

                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={services.heading}
                    onChange={(e) => setServices({ ...services, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Subheading</label>
                  <input
                    type="text"
                    value={services.subheading}
                    onChange={(e) => setServices({ ...services, subheading: e.target.value })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Services Configuration</h4>
                {services.services && services.services.map((svc, idx) => (
                  <div key={svc.id || idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full" style={{ marginBottom: '0.5rem' }}>
                      <label>Service {idx + 1} Title</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => handleServiceChange(idx, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Service {idx + 1} Description</label>
                      <input
                        type="text"
                        value={svc.desc}
                        onChange={(e) => handleServiceChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 3 - WHY CHOOSE US */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 3 — WHY CHOOSE US</h3>

                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={whyChooseUs.heading}
                    onChange={(e) => setWhyChooseUs({ ...whyChooseUs, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Description</label>
                  <textarea
                    value={whyChooseUs.desc}
                    onChange={(e) => setWhyChooseUs({ ...whyChooseUs, desc: e.target.value })}
                    rows={4}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Stats Configuration</h4>
                <div className="stats-editor-grid">
                  {whyChooseUs.stats && whyChooseUs.stats.map((stat, idx) => (
                    <div key={idx} className="stat-editor-row">
                      <div className="form-group">
                        <label>Value</label>
                        <input
                          type="number"
                          value={stat.value}
                          onChange={(e) => handleStatChange(idx, 'value', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Label</label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 4 - INDUSTRIES */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 4 — INDUSTRIES WE SERVE</h3>

                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={industries.heading}
                    onChange={(e) => setIndustries({ ...industries, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Subheading</label>
                  <input
                    type="text"
                    value={industries.subheading}
                    onChange={(e) => setIndustries({ ...industries, subheading: e.target.value })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Industries Configuration</h4>
                {industries.industries && industries.industries.map((ind, idx) => (
                  <div key={ind.id || idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full" style={{ marginBottom: '0.5rem' }}>
                      <label>Industry {idx + 1} Title</label>
                      <input
                        type="text"
                        value={ind.title}
                        onChange={(e) => handleIndustryChange(idx, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Industry {idx + 1} Description</label>
                      <input
                        type="text"
                        value={ind.desc}
                        onChange={(e) => handleIndustryChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 5 - TESTIMONIALS */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 5 — WHAT OUR CLIENTS SAY</h3>

                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={testimonials.heading}
                    onChange={(e) => setTestimonials({ ...testimonials, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Subheading</label>
                  <input
                    type="text"
                    value={testimonials.subheading}
                    onChange={(e) => setTestimonials({ ...testimonials, subheading: e.target.value })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Testimonials Configuration</h4>
                {testimonials.testimonials && testimonials.testimonials.map((t, idx) => (
                  <div key={t.id || idx} className="slide-editor-card" style={{ padding: '1.25rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full" style={{ marginBottom: '0.5rem' }}>
                      <label>Client {idx + 1} Quote / Review</label>
                      <textarea
                        value={t.text}
                        onChange={(e) => handleTestimonialChange(idx, 'text', e.target.value)}
                        rows={2}
                      />
                    </div>
                    <div className="form-row-2" style={{ marginBottom: 0 }}>
                      <div className="form-group">
                        <label>Client {idx + 1} Name</label>
                        <input
                          type="text"
                          value={t.name}
                          onChange={(e) => handleTestimonialChange(idx, 'name', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Client {idx + 1} Role / Company</label>
                        <input
                          type="text"
                          value={t.role}
                          onChange={(e) => handleTestimonialChange(idx, 'role', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 6 - CTA */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 6 — CTA</h3>

                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={cta.heading}
                    onChange={(e) => setCta({ ...cta, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Description</label>
                  <textarea
                    value={cta.desc}
                    onChange={(e) => setCta({ ...cta, desc: e.target.value })}
                    rows={2}
                  />
                </div>

                <div className="form-group-full">
                  <label>Call to Action Button Text</label>
                  <input
                    type="text"
                    value={cta.buttonText}
                    onChange={(e) => setCta({ ...cta, buttonText: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('home_hero', hero);
                  await handleSave('home_services', services);
                  await handleSave('home_why_choose_us', whyChooseUs);
                  await handleSave('home_industries', industries);
                  await handleSave('home_testimonials', testimonials);
                  await handleSave('home_cta', cta);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : editingPage === 'about' ? (
          <>
            {/* About Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>About Us - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('about_page', about);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - BANNER */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — HEADER BANNER</h3>
                <div className="form-group-full">
                  <label>Banner Page Title</label>
                  <input
                    type="text"
                    value={about.title}
                    onChange={(e) => setAbout({ ...about, title: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Banner Background Image</label>
                  <ImageSelector src={about.bannerImg} onChange={(val) => setAbout({ ...about, bannerImg: val })} label="About Banner Background" />
                </div>
              </div>

              {/* SECTION 2 - WHO WE ARE */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — WHO WE ARE</h3>
                <div className="form-group-full">
                  <label>Heading</label>
                  <input
                    type="text"
                    value={about.whoWeAre?.heading}
                    onChange={(e) => setAbout({
                      ...about,
                      whoWeAre: { ...about.whoWeAre, heading: e.target.value }
                    })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Description Paragraph 1</label>
                  <textarea
                    value={about.whoWeAre?.desc1}
                    onChange={(e) => setAbout({
                      ...about,
                      whoWeAre: { ...about.whoWeAre, desc1: e.target.value }
                    })}
                    rows={3}
                  />
                </div>

                <div className="form-group-full">
                  <label>Description Paragraph 2</label>
                  <textarea
                    value={about.whoWeAre?.desc2}
                    onChange={(e) => setAbout({
                      ...about,
                      whoWeAre: { ...about.whoWeAre, desc2: e.target.value }
                    })}
                    rows={3}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Stats Configuration</h4>
                <div className="stats-editor-grid">
                  {about.whoWeAre?.stats && about.whoWeAre.stats.map((stat, idx) => (
                    <div key={idx} className="stat-editor-row">
                      <div className="form-group">
                        <label>Value</label>
                        <input
                          type="number"
                          value={stat.value}
                          onChange={(e) => handleAboutWhoStatChange(idx, 'value', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Label</label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => handleAboutWhoStatChange(idx, 'label', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3 - MISSION & VISION */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 3 — MISSION &amp; VISION</h3>
                
                <div className="slide-editor-card">
                  <h4>Our Mission</h4>
                  <div className="form-group-full">
                    <label>Title</label>
                    <input
                      type="text"
                      value={about.missionVision?.mission?.title}
                      onChange={(e) => setAbout({
                        ...about,
                        missionVision: {
                          ...about.missionVision,
                          mission: { ...about.missionVision.mission, title: e.target.value }
                        }
                      })}
                    />
                  </div>
                  <div className="form-group-full">
                    <label>Description</label>
                    <textarea
                      value={about.missionVision?.mission?.desc}
                      onChange={(e) => setAbout({
                        ...about,
                        missionVision: {
                          ...about.missionVision,
                          mission: { ...about.missionVision.mission, desc: e.target.value }
                        }
                      })}
                      rows={2}
                    />
                  </div>
                </div>

                <div className="slide-editor-card">
                  <h4>Our Vision</h4>
                  <div className="form-group-full">
                    <label>Title</label>
                    <input
                      type="text"
                      value={about.missionVision?.vision?.title}
                      onChange={(e) => setAbout({
                        ...about,
                        missionVision: {
                          ...about.missionVision,
                          vision: { ...about.missionVision.vision, title: e.target.value }
                        }
                      })}
                    />
                  </div>
                  <div className="form-group-full">
                    <label>Description</label>
                    <textarea
                      value={about.missionVision?.vision?.desc}
                      onChange={(e) => setAbout({
                        ...about,
                        missionVision: {
                          ...about.missionVision,
                          vision: { ...about.missionVision.vision, desc: e.target.value }
                        }
                      })}
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 4 - CORE VALUES */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 4 — CORE VALUES</h3>
                <div className="form-group-full">
                  <label>Section Title</label>
                  <input
                    type="text"
                    value={about.coreValues?.title}
                    onChange={(e) => setAbout({
                      ...about,
                      coreValues: { ...about.coreValues, title: e.target.value }
                    })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Values Configuration</h4>
                {about.coreValues?.values && about.coreValues.values.map((val, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full" style={{ marginBottom: '0.5rem' }}>
                      <label>{val.title} Custom Title</label>
                      <input
                        type="text"
                        value={val.title}
                        onChange={(e) => handleAboutValueChange(idx, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Description</label>
                      <input
                        type="text"
                        value={val.desc}
                        onChange={(e) => handleAboutValueChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 5 - TIMELINE */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 5 — JOURNEY TIMELINE</h3>
                <div className="form-group-full">
                  <label>Section Title</label>
                  <input
                    type="text"
                    value={about.journey?.title}
                    onChange={(e) => setAbout({
                      ...about,
                      journey: { ...about.journey, title: e.target.value }
                    })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Timeline Events</h4>
                {about.journey?.timeline && about.journey.timeline.map((item, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-row-2" style={{ marginBottom: '0.5rem' }}>
                      <div className="form-group">
                        <label>Year</label>
                        <input
                          type="text"
                          value={item.year}
                          onChange={(e) => handleAboutTimelineChange(idx, 'year', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Milestone Title</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleAboutTimelineChange(idx, 'title', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Description</label>
                      <input
                        type="text"
                        value={item.desc}
                        onChange={(e) => handleAboutTimelineChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('about_page', about);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : editingPage === 'team' ? (
          <>
            {/* Team Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>Our Team - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('team_page', teamContent);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - TITLE */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — PAGE TITLE</h3>
                <div className="form-group-full">
                  <label>Page Title</label>
                  <input
                    type="text"
                    value={teamContent.title}
                    onChange={(e) => setTeamContent({ ...teamContent, title: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Banner Background Image</label>
                  <ImageSelector src={teamContent.bannerImg} onChange={(val) => setTeamContent({ ...teamContent, bannerImg: val })} label="Team Banner Background" />
                </div>
              </div>

              {/* SECTION 2 - LEADERSHIP */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — LEADERSHIP</h3>
                <div className="form-group-full">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    value={teamContent.leadership?.heading}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      leadership: { ...teamContent.leadership, heading: e.target.value }
                    })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Section Subheading</label>
                  <input
                    type="text"
                    value={teamContent.leadership?.subheading}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      leadership: { ...teamContent.leadership, subheading: e.target.value }
                    })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Partners &amp; Leaders Configuration</h4>
                {teamContent.leadership?.leaders && teamContent.leadership.leaders.map((leader, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full">
                      <label>Profile Photo</label>
                      <ImageSelector src={leader.img} onChange={(val) => handleLeaderChange(idx, 'img', val)} label={leader.name} />
                    </div>
                    <div className="form-row-2" style={{ marginBottom: '0.5rem' }}>
                      <div className="form-group">
                        <label>Leader {idx + 1} Name</label>
                        <input
                          type="text"
                          value={leader.name}
                          onChange={(e) => handleLeaderChange(idx, 'name', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Leader {idx + 1} Role</label>
                        <input
                          type="text"
                          value={leader.role}
                          onChange={(e) => handleLeaderChange(idx, 'role', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Department / Specialty</label>
                      <input
                        type="text"
                        value={leader.dept}
                        onChange={(e) => handleLeaderChange(idx, 'dept', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 3 - OUR TEAM */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 3 — OUR TEAM</h3>
                <div className="form-group-full">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    value={teamContent.team?.heading}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      team: { ...teamContent.team, heading: e.target.value }
                    })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Section Subheading</label>
                  <input
                    type="text"
                    value={teamContent.team?.subheading}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      team: { ...teamContent.team, subheading: e.target.value }
                    })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Staff Configuration</h4>
                {teamContent.team?.members && teamContent.team.members.map((member, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-row-2" style={{ marginBottom: '0.5rem' }}>
                      <div className="form-group">
                        <label>Member {idx + 1} Name</label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Member {idx + 1} Role</label>
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) => handleMemberChange(idx, 'role', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Initials Badge (e.g. NS)</label>
                      <input
                        type="text"
                        value={member.initials}
                        onChange={(e) => handleMemberChange(idx, 'initials', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 4 - CERTIFICATIONS */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 4 — CERTIFICATIONS &amp; EXPERTISE</h3>
                <div className="form-group-full">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    value={teamContent.certifications?.heading}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      certifications: { ...teamContent.certifications, heading: e.target.value }
                    })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Certifications (Comma separated list)</label>
                  <input
                    type="text"
                    value={teamContent.certifications?.list ? teamContent.certifications.list.join(', ') : ''}
                    onChange={(e) => setTeamContent({
                      ...teamContent,
                      certifications: {
                        ...teamContent.certifications,
                        list: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                      }
                    })}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('team_page', teamContent);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : editingPage === 'gallery' ? (
          <>
            {/* Gallery Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>Gallery - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('gallery_page', galleryContent);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - BANNER */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — HEADER BANNER</h3>
                <div className="form-group-full">
                  <label>Banner Page Title</label>
                  <input
                    type="text"
                    value={galleryContent.title}
                    onChange={(e) => setGalleryContent({ ...galleryContent, title: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Banner Background Image</label>
                  <ImageSelector src={galleryContent.bannerImg} onChange={(val) => setGalleryContent({ ...galleryContent, bannerImg: val })} label="Gallery Banner Background" />
                </div>
              </div>

              {/* SECTION 2 - GALLERY CONFIG */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — GALLERY IMAGES</h3>
                <div className="form-group-full">
                  <label>Gallery Heading</label>
                  <input
                    type="text"
                    value={galleryContent.heading}
                    onChange={(e) => setGalleryContent({ ...galleryContent, heading: e.target.value })}
                  />
                </div>

                <div className="form-group-full">
                  <label>Filter Categories (Comma separated list)</label>
                  <input
                    type="text"
                    value={galleryContent.filters ? galleryContent.filters.join(', ') : ''}
                    onChange={(e) => setGalleryContent({
                      ...galleryContent,
                      filters: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                    })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Images Configuration</h4>
                {galleryContent.items && galleryContent.items.map((item, idx) => (
                  <div key={item.id || idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full">
                      <label>Photo</label>
                      <ImageSelector src={item.img} onChange={(val) => handleGalleryItemChange(idx, 'img', val)} label={item.title} />
                    </div>
                    <div className="form-row-2" style={{ marginBottom: 0 }}>
                      <div className="form-group">
                        <label>Image {idx + 1} Title</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleGalleryItemChange(idx, 'title', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Category Tag</label>
                        <input
                          type="text"
                          value={item.category}
                          onChange={(e) => handleGalleryItemChange(idx, 'category', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('gallery_page', galleryContent);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : editingPage === 'query' ? (
          <>
            {/* Query Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>Query Page - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('query_page', queryContent);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - BANNER */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — HEADER BANNER</h3>
                <div className="form-group-full">
                  <label>Banner Title</label>
                  <input
                    type="text"
                    value={queryContent.title}
                    onChange={(e) => setQueryContent({ ...queryContent, title: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Banner Background Image</label>
                  <ImageSelector src={queryContent.bannerImg} onChange={(val) => setQueryContent({ ...queryContent, bannerImg: val })} label="Query Banner Background" />
                </div>
              </div>

              {/* SECTION 2 - FORM CONFIG */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — QUERY FORM &amp; FAQS</h3>
                <div className="form-group-full">
                  <label>Form Heading</label>
                  <input
                    type="text"
                    value={queryContent.heading}
                    onChange={(e) => setQueryContent({ ...queryContent, heading: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Form Subheading</label>
                  <input
                    type="text"
                    value={queryContent.subheading}
                    onChange={(e) => setQueryContent({ ...queryContent, subheading: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>FAQ Section Heading</label>
                  <input
                    type="text"
                    value={queryContent.faqHeading}
                    onChange={(e) => setQueryContent({ ...queryContent, faqHeading: e.target.value })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Frequently Asked Questions</h4>
                {queryContent.faqs && queryContent.faqs.map((faq, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full">
                      <label>Question {idx + 1}</label>
                      <input
                        type="text"
                        value={faq.q}
                        onChange={(e) => handleFaqChange(idx, 'q', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Answer {idx + 1}</label>
                      <textarea
                        value={faq.a}
                        onChange={(e) => handleFaqChange(idx, 'a', e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('query_page', queryContent);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : currentServiceDefinition ? (
          <>
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>{currentServiceDefinition.label} - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave(`service_${currentServiceDefinition.slug}`, currentServiceContent);
                    setEditingPage(null);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            <div className="editor-sections">
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — PAGE HEADER</h3>
                <div className="form-group-full">
                  <label>Page Title</label>
                  <input
                    type="text"
                    value={currentServiceContent.title || ''}
                    onChange={(e) => handleServiceFieldChange(currentServiceDefinition.slug, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group-full">
                  <label>Short Description</label>
                  <textarea
                    rows={4}
                    value={currentServiceContent.desc || ''}
                    onChange={(e) => handleServiceFieldChange(currentServiceDefinition.slug, 'desc', e.target.value)}
                  />
                </div>
              </div>

              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — KEY BENEFITS</h3>
                {(currentServiceContent.benefits || []).map((benefit, index) => (
                  <input
                    key={index}
                    type="text"
                    value={benefit}
                    onChange={(e) => handleServiceBenefitChange(currentServiceDefinition.slug, index, e.target.value)}
                    placeholder={`Benefit ${index + 1}`}
                    style={{ marginBottom: '0.75rem', display: 'block', width: '100%' }}
                  />
                ))}
              </div>

              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 3 — PROCESS STEPS</h3>
                {(currentServiceContent.process || []).map((step, index) => (
                  <input
                    key={index}
                    type="text"
                    value={step.title || ''}
                    onChange={(e) => handleServiceProcessChange(currentServiceDefinition.slug, index, e.target.value)}
                    placeholder={`Step ${index + 1} title`}
                    style={{ marginBottom: '0.75rem', display: 'block', width: '100%' }}
                  />
                ))}
              </div>

              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 4 — FAQS</h3>
                {(currentServiceContent.faqs || []).map((faq, index) => (
                  <div key={index} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-group-full">
                      <label>Question {index + 1}</label>
                      <input
                        type="text"
                        value={faq.q || ''}
                        onChange={(e) => handleServiceFaqChange(currentServiceDefinition.slug, index, 'q', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Answer {index + 1}</label>
                      <textarea
                        value={faq.a || ''}
                        onChange={(e) => handleServiceFaqChange(currentServiceDefinition.slug, index, 'a', e.target.value)}
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave(`service_${currentServiceDefinition.slug}`, currentServiceContent);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Career Page Editor Header */}
            <div className="editor-subheader">
              <button className="btn-back" onClick={() => setEditingPage(null)}>
                ← Back
              </button>
              <div className="editor-title-wrap">
                <h2>Careers Page - Vineet Taral &amp; Associates</h2>
                <span className="badge-published">PUBLISHED</span>
              </div>
              <div className="editor-header-actions">
                <button className="btn-secondary">Save Draft</button>
                <button
                  className="btn-primary"
                  onClick={async () => {
                    await handleSave('career_page', careerContent);
                  }}
                >
                  Publish
                </button>
              </div>
            </div>

            {/* Page Sections Form */}
            <div className="editor-sections">
              {/* SECTION 1 - BANNER */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 1 — HEADER BANNER</h3>
                <div className="form-group-full">
                  <label>Banner Page Title</label>
                  <input
                    type="text"
                    value={careerContent.title}
                    onChange={(e) => setCareerContent({ ...careerContent, title: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Banner Background Image</label>
                  <ImageSelector src={careerContent.bannerImg} onChange={(val) => setCareerContent({ ...careerContent, bannerImg: val })} label="Careers Banner Background" />
                </div>
              </div>

              {/* SECTION 2 - JOIN TEAM TEXT */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 2 — JOIN OUR TEAM</h3>
                <div className="form-group-full">
                  <label>Section Heading</label>
                  <input
                    type="text"
                    value={careerContent.heading}
                    onChange={(e) => setCareerContent({ ...careerContent, heading: e.target.value })}
                  />
                </div>
                <div className="form-group-full">
                  <label>Section Subheading</label>
                  <input
                    type="text"
                    value={careerContent.subheading}
                    onChange={(e) => setCareerContent({ ...careerContent, subheading: e.target.value })}
                  />
                </div>

                <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>Benefits &amp; Perks Cards</h4>
                {careerContent.benefits && careerContent.benefits.map((b, idx) => (
                  <div key={idx} className="slide-editor-card" style={{ padding: '1rem', marginBottom: '0.75rem' }}>
                    <div className="form-row-2" style={{ marginBottom: '0.5rem' }}>
                      <div className="form-group">
                        <label>Benefit {idx + 1} Title</label>
                        <input
                          type="text"
                          value={b.title}
                          onChange={(e) => handleBenefitChange(idx, 'title', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Icon Identifier (growth | health | culture | learning)</label>
                        <input
                          type="text"
                          value={b.icon}
                          onChange={(e) => handleBenefitChange(idx, 'icon', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="form-group-full" style={{ marginBottom: 0 }}>
                      <label>Benefit Description</label>
                      <input
                        type="text"
                        value={b.desc}
                        onChange={(e) => handleBenefitChange(idx, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* SECTION 3 - APPLICATION INTAKE FORM */}
              <div className="editor-section-block">
                <h3 className="section-block-title">SECTION 3 — APPLICATION INTAKE FORM</h3>
                <div className="form-group-full">
                  <label>Form Section Heading</label>
                  <input
                    type="text"
                    value={careerContent.formHeading}
                    onChange={(e) => setCareerContent({ ...careerContent, formHeading: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="editor-bottom-bar">
              <button className="btn-secondary" onClick={() => setEditingPage(null)}>Cancel</button>
              <button
                className="btn-primary"
                onClick={async () => {
                  await handleSave('career_page', careerContent);
                  setEditingPage(null);
                }}
              >
                Publish
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
