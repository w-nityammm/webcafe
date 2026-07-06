'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

export default function TeamPage() {
  const [teamData, setTeamData] = useState(null);
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [teamRes, footerRes] = await Promise.all([
          fetch(`${API}/content/team_page`, { cache: 'no-store' }).then(r => r.json()),
          fetch(`${API}/content/footer`, { cache: 'no-store' }).then(r => r.json())
        ]);
        if (teamRes.data) setTeamData(teamRes.data);
        if (footerRes.data) setFooterData(footerRes.data);
      } catch (err) {
        console.error('Error loading team data:', err);
      }
    }
    loadData();
  }, []);

  // Fallback defaults
  const title = teamData?.title || 'Our Team';
  
  const leadership = teamData?.leadership || {
    heading: 'Leadership',
    subheading: 'Meet the partners driving our firm\'s vision and excellence.',
    leaders: [
      { name: 'Vineet Taral', role: 'Managing Partner', dept: 'Audit & Assurance', img: '/avatar-vineet.png' },
      { name: 'CA Anita Krishnan', role: 'Senior Partner', dept: 'Tax Advisory', img: '/avatar-anita.png' },
      { name: 'CA Rahul Gupta', role: 'Partner', dept: 'Financial Advisory', img: '/avatar-rahul.png' }
    ]
  };

  const team = teamData?.team || {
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
  };

  const certifications = teamData?.certifications || {
    heading: 'Certifications & Expertise',
    list: ['ICAI Certified', 'ISO 27001', 'DISA Qualified', 'GST Practitioner', 'IFRS Expert', 'Forensic Accounting']
  };

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${teamData?.bannerImg || '/team-banner.png'}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>{title}</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">Team</span>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="about-section bg-white">
        <div className="about-container">
          <h2 className="about-heading text-center">{leadership.heading}</h2>
          <p className="section-sub text-center" style={{ marginBottom: '3.5rem' }}>{leadership.subheading}</p>

          <div className="leader-grid">
            {leadership.leaders.map((leader, idx) => (
              <div key={idx} className="leader-card">
                <div className="leader-avatar-wrap">
                  <img src={leader.img} alt={leader.name} />
                </div>
                <h3>{leader.name}</h3>
                <p className="leader-role">{leader.role}</p>
                <span className="leader-dept">{leader.dept}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="about-section bg-gray">
        <div className="about-container">
          <h2 className="about-heading text-center">{team.heading}</h2>
          <p className="section-sub text-center" style={{ marginBottom: '3.5rem' }}>{team.subheading}</p>

          <div className="staff-grid">
            {team.members.map((member, idx) => (
              <div key={idx} className="staff-card">
                <div className="staff-initials-badge">
                  {member.initials || member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="staff-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Row */}
      <section className="about-section bg-white" style={{ padding: '5rem 1.5rem' }}>
        <div className="about-container">
          <h2 className="about-heading text-center" style={{ marginBottom: '2.5rem' }}>
            {certifications.heading}
          </h2>
          <div className="certifications-pills-wrap">
            {certifications.list.map((cert, idx) => (
              <span key={idx} className="cert-pill">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer data={footerData} />
      <WAFloat />
    </>
  );
}
