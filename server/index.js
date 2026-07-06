const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Dynamic Content APIs
app.get('/api/content/:key', async (req, res) => {
  const data = await db.get(req.params.key);
  res.json({ success: true, data });
});

app.post('/api/content/:key', async (req, res) => {
  await db.set(req.params.key, req.body);
  res.json({ success: true, message: 'Content updated successfully' });
});

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    id: 1,
    icon: 'audit',
    title: 'Audit & Assurance',
    description:
      'Comprehensive statutory audits, internal audits, and assurance services to ensure transparency, compliance, and stakeholder confidence.',
    features: ['Statutory Audit', 'Internal Audit', 'Tax Audit', 'Concurrent Audit'],
  },
  {
    id: 2,
    icon: 'tax',
    title: 'Taxation Services',
    description:
      'End-to-end tax planning, compliance, and advisory for individuals, corporates, and trusts covering direct and indirect taxes.',
    features: ['Income Tax', 'GST Compliance', 'Tax Planning', 'Appeals & Representation'],
  },
  {
    id: 3,
    icon: 'corporate',
    title: 'Corporate Advisory',
    description:
      'Strategic advisory services for business structuring, mergers & acquisitions, due diligence, and regulatory compliance.',
    features: ['Business Structuring', 'M&A Advisory', 'Due Diligence', 'Valuations'],
  },
  {
    id: 4,
    icon: 'accounting',
    title: 'Accounting & Bookkeeping',
    description:
      'Accurate and timely bookkeeping, financial statement preparation, and management reporting for businesses of all sizes.',
    features: ['Bookkeeping', 'Financial Statements', 'Payroll', 'MIS Reporting'],
  },
  {
    id: 5,
    icon: 'compliance',
    title: 'Regulatory Compliance',
    description:
      'Comprehensive compliance management including ROC filings, FEMA, RBI, and SEBI regulatory requirements.',
    features: ['ROC Filings', 'FEMA Compliance', 'RBI Reporting', 'SEBI Regulations'],
  },
  {
    id: 6,
    icon: 'startup',
    title: 'Startup Advisory',
    description:
      'Holistic support for startups from incorporation to funding, covering legal, financial, and regulatory aspects.',
    features: ['Incorporation', 'Funding Advisory', 'ESOPs', 'Investor Relations'],
  },
];

const team = [
  {
    id: 1,
    name: 'CA Vineet Taral',
    designation: 'Founder & Managing Partner',
    qualification: 'FCA, B.Com (Hons)',
    experience: '15+ Years',
    expertise: ['Auditing', 'Direct Taxation', 'Corporate Advisory'],
    description:
      'A seasoned Chartered Accountant with over 15 years of experience in audit, taxation, and corporate advisory. Vineet founded the firm with a vision to provide world-class financial services.',
  },
  {
    id: 2,
    name: 'CA Priya Sharma',
    designation: 'Partner – Taxation',
    qualification: 'ACA, LLB',
    experience: '10+ Years',
    expertise: ['GST', 'International Tax', 'Litigation'],
    description:
      'An expert in indirect taxation and international tax planning, Priya brings deep expertise in GST compliance and cross-border transactions.',
  },
  {
    id: 3,
    name: 'CA Rohan Mehta',
    designation: 'Partner – Audit & Assurance',
    qualification: 'ACA, DISA',
    experience: '8+ Years',
    expertise: ['Statutory Audit', 'Internal Audit', 'Risk Advisory'],
    description:
      'Specializing in statutory and internal audits, Rohan leads the firm\'s assurance practice with a focus on quality and compliance.',
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Gupta',
    company: 'MD, Gupta Industries Pvt. Ltd.',
    rating: 5,
    text: 'Vineet Taral & Associates has been our trusted financial partner for over 8 years. Their expertise in taxation and audit has saved us significant costs while ensuring full compliance. Highly recommended!',
  },
  {
    id: 2,
    name: 'Anita Desai',
    company: 'CFO, TechVentures India',
    rating: 5,
    text: 'The team at Vineet Taral is exceptionally professional and responsive. They helped us navigate complex GST requirements and international tax planning seamlessly. Outstanding service!',
  },
  {
    id: 3,
    name: 'Sanjay Patel',
    company: 'Founder, GreenBuild Startups',
    rating: 5,
    text: 'As a startup founder, finding the right CA firm was crucial. VT & Associates provided invaluable guidance on our funding structure, ESOP planning, and compliance. They truly understand startup ecosystems.',
  },
  {
    id: 4,
    name: 'Meera Krishnan',
    company: 'Director, Krishnan Family Trust',
    rating: 5,
    text: 'Managing our family trust\'s finances and compliance has been seamless with Vineet Taral & Associates. Their attention to detail and proactive communication is exemplary.',
  },
];

const stats = [
  { label: 'Years of Excellence', value: '15+' },
  { label: 'Clients Served', value: '500+' },
  { label: 'Expert Professionals', value: '25+' },
  { label: 'Cities Presence', value: '5' },
];

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get('/api/services', (req, res) => {
  res.json({ success: true, data: services });
});

app.get('/api/team', (req, res) => {
  res.json({ success: true, data: team });
});

app.get('/api/testimonials', (req, res) => {
  res.json({ success: true, data: testimonials });
});

app.get('/api/stats', (req, res) => {
  res.json({ success: true, data: stats });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required.',
    });
  }

  try {
    const finalSubject = subject || service || 'Contact Inquiry';
    await db.addContact({ name, email, phone, subject: finalSubject, message });
    res.json({
      success: true,
      message: 'Thank you for reaching out! We will get back to you within 24 hours.',
    });
  } catch (err) {
    console.error('API /contact POST Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.get('/api/contacts', async (req, res) => {
  try {
    const data = await db.getContacts();
    res.json({ success: true, data });
  } catch (err) {
    console.error('API /contacts GET Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.post('/api/queries', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    await db.addQuery({ name, email, subject, message });
    res.json({ success: true, message: 'Query submitted successfully' });
  } catch (err) {
    console.error('API /queries POST Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.get('/api/queries', async (req, res) => {
  try {
    const data = await db.getQueries();
    res.json({ success: true, data });
  } catch (err) {
    console.error('API /queries GET Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.post('/api/careers', async (req, res) => {
  try {
    const { fullName, mobileNumber, email, position, coverLetter } = req.body;
    if (!fullName || !mobileNumber || !email || !position || !coverLetter) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    await db.addCareer({ fullName, mobileNumber, email, position, coverLetter });
    res.json({ success: true, message: 'Application submitted successfully' });
  } catch (err) {
    console.error('API /careers POST Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.get('/api/careers', async (req, res) => {
  try {
    const data = await db.getCareers();
    res.json({ success: true, data });
  } catch (err) {
    console.error('API /careers GET Error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Start ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ Express server running on http://localhost:${PORT}`);
});
