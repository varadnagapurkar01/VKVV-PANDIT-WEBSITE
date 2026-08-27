import React, { useState } from 'react';
import { allGalleryPhotos } from '../assets/photoCatalog';
import { Sparkles, Maximize2, X, MessageSquare, ShieldCheck } from 'lucide-react';

const categories = [
  'All',
  'Sacred Milestones',
  'Ganesh Utsav',
  'Festivals',
  'Navchandi',
  'Vastu Shanti',
  'Pandit Credentials'
];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const filteredPhotos = selectedCategory === 'All'
    ? allGalleryPhotos
    : allGalleryPhotos.filter(p => p.category === selectedCategory);

  return (
    <section id="gallery" className="section-padding bg-sacred-pattern" style={{ position: 'relative', borderTop: '1px solid var(--border-gold)' }}>
      <div className="container">
        {/* Header */}
        <div className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem' }}>
            <Sparkles size={14} color="#D4AF37" />
            <span>Authentic Ceremonies & Live Altars</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'var(--secondary)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            Sacred Ritual Gallery
          </h2>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Explore real moments from authentic Vedic rituals, Havans, and Ganesha Sthapana guided by our hereditary Brahmin pandits for families worldwide.
          </p>

          {/* Category Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
            {categories.map(cat => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.5rem 1.25rem',
                    borderRadius: '50px',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    border: isActive ? '1.5px solid #D4AF37' : '1px solid var(--border-gold)',
                    background: isActive ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                    color: isActive ? '#1A0B07' : 'var(--text-primary)',
                    boxShadow: isActive ? '0 4px 14px rgba(212, 175, 55, 0.35)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid — Uncropped & Responsive */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.75rem'
        }}>
          {filteredPhotos.map((item, idx) => (
            <div
              key={item.id || idx}
              className="sacred-card animate-fade-up"
              style={{
                padding: 0,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                animationDelay: `${(idx % 6) * 0.08}s`
              }}
            >
              {/* Image Frame — Object-Fit: Contain to PREVENT CROPPING */}
              <div 
                className="sacred-image-frame"
                style={{ height: '260px', cursor: 'pointer' }}
                onClick={() => setActivePhoto(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="img-contain-fit"
                  loading="lazy"
                />
                
                {/* Category Badge */}
                <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', border: '1px solid rgba(212,175,55,0.3)' }}>
                  {item.category}
                </div>

                {/* Lightbox Trigger Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhoto(item);
                  }}
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(42,14,8,0.85)',
                    color: '#D4AF37',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(212,175,55,0.4)',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                  }}
                  title="View Fullsize"
                >
                  <Maximize2 size={16} />
                </button>
              </div>

              {/* Card Footer */}
              <div style={{ padding: '1.25rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--secondary)', marginBottom: '0.4rem', fontFamily: 'var(--font-heading)' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div 
          className="lightbox-overlay"
          onClick={() => setActivePhoto(null)}
        >
          <div 
            style={{ 
              maxWidth: '850px', 
              width: '100%', 
              background: '#2A0E08', 
              border: '1.5px solid var(--accent-gold-border)',
              borderRadius: '20px', 
              overflow: 'hidden', 
              boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
              position: 'relative',
              animation: 'fadeIn 0.3s ease-out'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhoto(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                color: '#FFFDF5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.2)',
                zIndex: 10,
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            {/* Uncropped Image Display */}
            <div style={{ height: '480px', width: '100%', background: '#120A07', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', position: 'relative' }}>
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
              />
            </div>

            {/* Details & CTA */}
            <div style={{ padding: '1.75rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: '#3A160E', borderTop: '1px solid var(--accent-gold-border)' }}>
              <div>
                <span style={{ display: 'inline-block', background: 'rgba(212,175,55,0.15)', color: '#D4AF37', fontSize: '0.78rem', fontWeight: '700', padding: '2px 8px', borderRadius: '4px', marginBottom: '0.4rem' }}>
                  {activePhoto.category}
                </span>
                <h3 style={{ color: '#FFFDF5', fontSize: '1.3rem', fontFamily: 'var(--font-heading)', margin: 0 }}>
                  {activePhoto.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', marginTop: '0.3rem', maxWidth: '500px' }}>
                  {activePhoto.caption}
                </p>
              </div>

              <a
                href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20saw%20the%20${encodeURIComponent(activePhoto.title)}%20in%20your%20gallery%20and%20would%20like%20to%20inquire%20for%20our%20family.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-primary"
                style={{ fontSize: '0.9rem', padding: '0.75rem 1.4rem' }}
              >
                <MessageSquare size={16} />
                <span>Inquire for Your Ceremony</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
