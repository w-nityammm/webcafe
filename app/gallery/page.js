'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TopBar, Navbar } from '../components/Header';
import { Footer, WAFloat } from '../components/Footer';

const API = 'http://localhost:5000/api';

export default function GalleryPage() {
  const [galleryData, setGalleryData] = useState(null);
  const [footerData, setFooterData] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    async function loadData() {
      try {
        const [galleryRes, footerRes] = await Promise.all([
          fetch(`${API}/content/gallery_page`, { cache: 'no-store' }).then(r => r.json()),
          fetch(`${API}/content/footer`, { cache: 'no-store' }).then(r => r.json())
        ]);
        if (galleryRes.data) setGalleryData(galleryRes.data);
        if (footerRes.data) setFooterData(footerRes.data);
      } catch (err) {
        console.error('Error loading gallery data:', err);
      }
    }
    loadData();
  }, []);

  // Fallback defaults
  const title = galleryData?.title || 'Gallery';
  const bannerImg = galleryData?.bannerImg || '/media__1783326145465.png';
  const heading = galleryData?.heading || 'Our Gallery';
  const filters = galleryData?.filters || ['All', 'Office', 'Events'];
  const items = galleryData?.items || [
    { id: 1, title: 'Boardroom Meeting', category: 'Office', img: '/hero-boardroom.png' },
    { id: 2, title: 'Partners Discussion', category: 'Events', img: '/media__1783326132057.png' },
    { id: 3, title: 'Strategy Meeting', category: 'Events', img: '/media__1783326132098.png' },
    { id: 4, title: 'Office Infrastructure', category: 'Office', img: '/media__1783326132129.png' },
    { id: 5, title: 'Reception Lobby', category: 'Office', img: '/media__1783324534142.png' },
    { id: 6, title: 'Financial Systems', category: 'Events', img: '/media__1783325382471.png' }
  ];

  const filteredItems = items.filter(item => 
    activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <>
      <Navbar />

      {/* Page Banner */}
      <section className="about-banner" style={{ backgroundImage: `url('${bannerImg}')` }}>
        <div className="about-banner-overlay" />
        <div className="about-banner-content">
          <h1>{title}</h1>
          <div className="about-breadcrumbs">
            <Link href="/">Home</Link> <span>›</span> <span className="active">Gallery</span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="about-section bg-white">
        <div className="about-container text-center">
          <h2 className="about-heading text-center" style={{ display: 'inline-block' }}>{heading}</h2>

          {/* Filter Pills */}
          <div className="gallery-filters">
            {filters.map((filter, idx) => (
              <button
                key={idx}
                className={`gallery-filter-btn${activeFilter === filter ? ' active' : ''}`}
                onClick={() => setActiveFilter(filter)}
                id={`filter-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid">
            {filteredItems.map((item, idx) => (
              <div key={item.id || idx} className="gallery-item-card" id={`gallery-item-${item.id || idx}`}>
                <div className="gallery-img-wrap">
                  <img src={item.img} alt={item.title} />
                  <div className="gallery-item-overlay">
                    <span className="gallery-item-cat">{item.category}</span>
                    <h3 className="gallery-item-title">{item.title}</h3>
                  </div>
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
