const { Pool } = require('pg');

// Default database URL configuration for PostgreSQL
const connectionString = process.env.DATABASE_URL || 'postgresql://postgres@localhost:5432/vineettaral';

let pool = null;
let useMockDb = false;

const mockQueries = [];
const mockCareers = [];
const mockContacts = [];

// Mock database in-memory fallback
const mockDb = {
  'home_hero': {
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
  'home_why_choose_us': {
    heading: 'Why Choose Us?',
    desc: 'With over 18 years of experience, we combine deep industry knowledge with innovative solutions to deliver exceptional financial services. Our team of certified professionals is committed to your success.',
    stats: [
      { value: 500, suffix: '+', label: 'Clients Served' },
      { value: 18,  suffix: '+', label: 'Years Experience' },
      { value: 50,  suffix: '+', label: 'Team Members' },
      { value: 98,  suffix: '%', label: 'Client Satisfaction' },
    ]
  },
  'home_cta': {
    heading: 'Ready to Transform Your Financial Future?',
    desc: 'Let\'s discuss how our expertise can help your business grow and thrive.',
    buttonText: 'Schedule a Consultation'
  },
  'home_services': {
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
  'home_industries': {
    heading: 'Industries We Serve',
    subheading: 'Specialized expertise across diverse industry verticals.',
    industries: [
      { id: 1, title: 'Startups', desc: 'Scaling from zero to success' },
      { id: 2, title: 'SMEs', desc: 'Growth-focused financial solutions' },
      { id: 3, title: 'Manufacturing', desc: 'Cost optimization and compliance' },
      { id: 4, title: 'IT & Technology', desc: 'Tech-enabled financial services' }
    ]
  },
  'home_testimonials': {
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
  'about_page': {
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
  'team_page': {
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
  'gallery_page': {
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
  'query_page': {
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
  'career_page': {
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
  'services_content': {
    'bookkeeping': {
      title: 'Bookkeeping',
      slug: 'bookkeeping',
      icon: 'book',
      desc: 'Our expert bookkeeping services ensure your financial records are accurate, up-to-date, and compliant. We handle everything from daily transaction recording to monthly reconciliations.',
      benefits: [
        'Accurate financial records',
        'Timely bank reconciliations',
        'Monthly financial statements',
        'Real-time reporting access'
      ],
      process: [
        { step: 1, title: 'Initial assessment' },
        { step: 2, title: 'System setup' },
        { step: 3, title: 'Data migration' },
        { step: 4, title: 'Ongoing management' }
      ],
      faqs: [
        { q: 'What software do you use?', a: 'We work with Tally, QuickBooks, Zoho Books, and other leading platforms.' },
        { q: 'How often will I get reports?', a: 'Monthly financial statements with real-time dashboard access.' }
      ]
    },
    'gst-filing': {
      title: 'GST Filing',
      slug: 'gst-filing',
      icon: 'file',
      desc: 'Ensure timely and accurate GST compliance with our expert filing services. We handle all GST return types and keep you updated on regulatory changes.',
      benefits: [
        'Timely return filing',
        'Input tax credit optimization',
        'Compliance monitoring',
        'Advisory on GST regulations'
      ],
      process: [
        { step: 1, title: 'Data collection' },
        { step: 2, title: 'Return preparation' },
        { step: 3, title: 'Review & filing' },
        { step: 4, title: 'Confirmation & reporting' }
      ],
      faqs: [
        { q: 'Which GST returns do you handle?', a: 'GSTR-1, GSTR-3B, GSTR-9, and all applicable returns.' },
        { q: 'Do you handle GST registration?', a: 'Yes, we provide end-to-end GST registration services.' }
      ]
    },
    'payroll': {
      title: 'Payroll',
      slug: 'payroll',
      icon: 'users',
      desc: 'Streamline your payroll administration and ensure full legal compliance. We manage wage calculation, tax deductions, pay slip generation, and statutory filings.',
      benefits: [
        'On-time salary disbursements',
        'Statutory payroll compliance',
        'Detailed salary slip breakdowns',
        'Employee query support'
      ],
      process: [
        { step: 1, title: 'Attendance processing' },
        { step: 2, title: 'Salary computation' },
        { step: 3, title: 'Tax deduction review' },
        { step: 4, title: 'Disbursement & slips' }
      ],
      faqs: [
        { q: 'Do you manage PF and ESI filings?', a: 'Yes, PF, ESI, Professional Tax, and TDS filings are all handled.' },
        { q: 'Can you customize payroll cycles?', a: 'We support monthly, bi-weekly, and customized cycles to match your needs.' }
      ]
    },
    'tax-planning': {
      title: 'Tax Planning',
      slug: 'tax-planning',
      icon: 'calculator',
      desc: 'Minimize your tax liability legally through strategic planning. We advise on tax-saving instruments, investments, and corporate structures.',
      benefits: [
        'Maximise tax exemptions',
        'Advance tax forecasting',
        'Compliance with latest laws',
        'Year-round strategic advice'
      ],
      process: [
        { step: 1, title: 'Income evaluation' },
        { step: 2, title: 'Tax projection' },
        { step: 3, title: 'Investment planning' },
        { step: 4, title: 'Annual return execution' }
      ],
      faqs: [
        { q: 'When should tax planning begin?', a: 'Ideally, planning should start at the beginning of the financial year to maximize savings.' },
        { q: 'Do you handle individual tax returns?', a: 'Yes, we handle tax planning for both corporate organizations and individuals.' }
      ]
    },
    'company-formation': {
      title: 'Company Formation',
      slug: 'company-formation',
      icon: 'building',
      desc: 'Start your business journey with professional guidance. We assist with company registration, partnership deeds, LLP incorporation, and business license acquisitions.',
      benefits: [
        'Hassle-free incorporation',
        'Fast PAN & TAN generation',
        'MoA & AoA drafting support',
        'Startup tax registration help'
      ],
      process: [
        { step: 1, title: 'Name availability check' },
        { step: 2, title: 'Document collection' },
        { step: 3, title: 'Spicex form submission' },
        { step: 4, title: 'Certificate issuance' }
      ],
      faqs: [
        { q: 'How long does incorporation take?', a: 'Usually, incorporation takes 7 to 10 working days, subject to government approvals.' },
        { q: 'What licenses do I need?', a: 'It varies by industry; we help identify and acquire GST, MSME, and shop licenses.' }
      ]
    },
    'compliance': {
      title: 'Compliance',
      slug: 'compliance',
      icon: 'shield',
      desc: 'Keep your business fully compliant with corporate laws and statutory regulations. We manage MCA filings, annual returns, board meetings, and register maintenance.',
      benefits: [
        'Avoid penalty charges',
        'Filing of annual MCA forms',
        'Legal register management',
        'Director KYC updates'
      ],
      process: [
        { step: 1, title: 'Compliance check' },
        { step: 2, title: 'Document compilation' },
        { step: 3, title: 'Annual filings' },
        { step: 4, title: 'Register update' }
      ],
      faqs: [
        { q: 'What are the key MCA compliances?', a: 'Filing AOC-4, MGT-7, and holding regular Board and Annual General Meetings.' },
        { q: 'What happens if we miss a deadline?', a: 'Late fees apply; we send proactive alerts to prevent penalty assessments.' }
      ]
    },
    'audit-services': {
      title: 'Audit Services',
      slug: 'audit-services',
      icon: 'search',
      desc: 'Enhance business credibility and ensure accuracy with our comprehensive audits. We provide statutory audit, tax audit, internal audit, and forensic reviews.',
      benefits: [
        'Accurate financial analysis',
        'Risk management advice',
        'Regulatory legal compliance',
        'Internal control assessment'
      ],
      process: [
        { step: 1, title: 'Audit planning' },
        { step: 2, title: 'Fieldwork execution' },
        { step: 3, title: 'Report drafting' },
        { step: 4, title: 'Management review' }
      ],
      faqs: [
        { q: 'Who needs a statutory audit?', a: 'All registered companies in India are required to conduct an annual statutory audit.' },
        { q: 'What is a tax audit threshold?', a: 'In India, business turnover exceeding ₹10 Crore (varies based on cash transactions) requires a tax audit.' }
      ]
    },
    'financial-advisory': {
      title: 'Financial Advisory',
      slug: 'financial-advisory',
      icon: 'trend-up',
      desc: 'Drive business growth with data-backed financial strategies. We offer capital structuring, feasibility studies, business valuation, and CFO services.',
      benefits: [
        'Informed investment choices',
        'Optimised capital structures',
        'Accurate valuation reports',
        'CFO advisory and dashboard'
      ],
      process: [
        { step: 1, title: 'Financial analysis' },
        { step: 2, title: 'Growth projection' },
        { step: 3, title: 'Valuation modeling' },
        { step: 4, title: 'Strategy delivery' }
      ],
      faqs: [
        { q: 'How do CFO services help?', a: 'They provide high-level financial guidance without the cost of hiring a full-time CFO.' },
        { q: 'Do you assist with startup funding?', a: 'Yes, we assist with business plan preparation, financial projections, and valuation.' }
      ]
    }
  },
  'footer': {
    description: 'A premier chartered accountancy firm delivering world-class financial services with integrity, precision, and innovation.',
    phone: '+91 9773545123',
    email: 'vineettaral@gmail.com',
    address: 'Shiv Shankar Nagar, Near Nirmal Vidhyalaya, Salt Pan Road, Wadala East, Mumbai - 400037',
    workingHours: 'Mon - Sat: 10.00 AM - 07.00 PM',
    facebookUrl: 'https://facebook.com/...',
    twitterUrl: 'https://x.com/...'
  },
  'contact_page': {
    description: 'Reach out to us for expert accounting, tax, and advisory support tailored to your business needs.',
    phone: '+91 9773545123',
    email: 'vineettaral@gmail.com',
    address: 'Shiv Shankar Nagar, Near Nirmal Vidhyalaya, Salt Pan Road, Wadala East, Mumbai - 400037',
    workingHours: 'Mon - Sat: 10.00 AM - 07.00 PM',
    mapEmbedUrl: ''
  }
};

mockDb['service_bookkeeping'] = mockDb['services_content']['bookkeeping'];
mockDb['service_gst_filing'] = mockDb['services_content']['gst-filing'];
mockDb['service_payroll'] = mockDb['services_content']['payroll'];
mockDb['service_tax_planning'] = mockDb['services_content']['tax-planning'];
mockDb['service_company_formation'] = mockDb['services_content']['company-formation'];
mockDb['service_compliance'] = mockDb['services_content']['compliance'];
mockDb['service_audit_services'] = mockDb['services_content']['audit-services'];
mockDb['service_financial_advisory'] = mockDb['services_content']['financial-advisory'];

try {
  pool = new Pool({
    connectionString,
    // Short timeout to fallback quickly if DB is not running
    connectionTimeoutMillis: 2000,
  });
  console.log('📡 Attempting connection to PostgreSQL...');
} catch (err) {
  console.warn('⚠️ Could not initialize Postgres Pool, falling back to mock database:', err.message);
  useMockDb = true;
}

// Check connection and initialize table
async function initDb() {
  if (useMockDb) return;
  try {
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL successfully!');
    
    // Create settings table
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_content (
        key VARCHAR(255) PRIMARY KEY,
        value JSONB NOT NULL
      );
    `);
    
    // Create site_queries table
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_queries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create site_careers table
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_careers (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        mobile_number VARCHAR(50) NOT NULL,
        email VARCHAR(255) NOT NULL,
        position VARCHAR(255) NOT NULL,
        cover_letter TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create site_contacts table
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_contacts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(255),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    // Seed default data if empty
    for (const [key, val] of Object.entries(mockDb)) {
      const res = await client.query('SELECT 1 FROM site_content WHERE key = $1', [key]);
      if (res.rowCount === 0) {
        await client.query(
          'INSERT INTO site_content (key, value) VALUES ($1, $2)',
          [key, JSON.stringify(val)]
        );
        console.log(`🌱 Seeded default data for: ${key}`);
      }
    }
    
    client.release();
  } catch (err) {
    console.warn('⚠️ PostgreSQL connection failed. Operating in Memory/Mock Database Mode.', err.message);
    useMockDb = true;
  }
}

// Initialize database
initDb();

module.exports = {
  async get(key) {
    if (useMockDb) {
      return mockDb[key] || null;
    }
    try {
      const res = await pool.query('SELECT value FROM site_content WHERE key = $1', [key]);
      if (res.rows.length > 0) {
        return res.rows[0].value;
      }
      return mockDb[key] || null; // Fallback to mock defaults if not in db
    } catch (err) {
      console.error(`DB Get Error (${key}):`, err.message);
      return mockDb[key] || null;
    }
  },

  async set(key, value) {
    if (useMockDb) {
      mockDb[key] = value;
      return true;
    }
    try {
      await pool.query(
        'INSERT INTO site_content (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value',
        [key, JSON.stringify(value)]
      );
      return true;
    } catch (err) {
      console.error(`DB Set Error (${key}):`, err.message);
      // Update mock storage even on DB failure to keep session working
      mockDb[key] = value;
      return true;
    }
  },

  async addQuery(data) {
    if (useMockDb) {
      mockQueries.push({ id: mockQueries.length + 1, ...data, created_at: new Date() });
      return true;
    }
    try {
      await pool.query(
        'INSERT INTO site_queries (name, email, subject, message) VALUES ($1, $2, $3, $4)',
        [data.name, data.email, data.subject, data.message]
      );
      return true;
    } catch (err) {
      console.error('DB addQuery Error:', err.message);
      mockQueries.push({ id: mockQueries.length + 1, ...data, created_at: new Date() });
      return true;
    }
  },

  async getQueries() {
    if (useMockDb) {
      return mockQueries;
    }
    try {
      const res = await pool.query('SELECT * FROM site_queries ORDER BY created_at DESC');
      return res.rows;
    } catch (err) {
      console.error('DB getQueries Error:', err.message);
      return mockQueries;
    }
  },

  async addCareer(data) {
    if (useMockDb) {
      mockCareers.push({ id: mockCareers.length + 1, ...data, created_at: new Date() });
      return true;
    }
    try {
      await pool.query(
        'INSERT INTO site_careers (full_name, mobile_number, email, position, cover_letter) VALUES ($1, $2, $3, $4, $5)',
        [data.fullName, data.mobileNumber, data.email, data.position, data.coverLetter]
      );
      return true;
    } catch (err) {
      console.error('DB addCareer Error:', err.message);
      mockCareers.push({ id: mockCareers.length + 1, ...data, created_at: new Date() });
      return true;
    }
  },

  async getCareers() {
    if (useMockDb) {
      return mockCareers;
    }
    try {
      const res = await pool.query('SELECT * FROM site_careers ORDER BY created_at DESC');
      return res.rows;
    } catch (err) {
      console.error('DB getCareers Error:', err.message);
      return mockCareers;
    }
  },

  async addContact(data) {
    if (useMockDb) {
      mockContacts.push({ id: mockContacts.length + 1, ...data, created_at: new Date() });
      return true;
    }
    try {
      await pool.query(
        'INSERT INTO site_contacts (name, email, phone, subject, message) VALUES ($1, $2, $3, $4, $5)',
        [data.name, data.email, data.phone, data.subject, data.message]
      );
      return true;
    } catch (err) {
      console.error('DB addContact Error:', err.message);
      mockContacts.push({ id: mockContacts.length + 1, ...data, created_at: new Date() });
      return true;
    }
  },

  async getContacts() {
    if (useMockDb) {
      return mockContacts;
    }
    try {
      const res = await pool.query('SELECT * FROM site_contacts ORDER BY created_at DESC');
      return res.rows;
    } catch (err) {
      console.error('DB getContacts Error:', err.message);
      return mockContacts;
    }
  }
};
