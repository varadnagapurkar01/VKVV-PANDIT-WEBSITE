import React, { useState } from 'react';
import { Maximize2, X, Sparkles } from 'lucide-react';
import { allGalleryPhotos, sacredMemoriesPhotos, vastushantiPhotos, navchandiPhotos, satkarPhotos } from '../assets/photoCatalog';

const categories = ['All Achievements', 'Sacred Memories', 'Vastu Shanti', 'Navchandi Havan', 'Honors & Satkar'];

export default function LifeEventsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Achievements');
  const [activePhoto, setActivePhoto] = useState(null);

  // Dynamic photo filtering based on active category tab
  const getFilteredPhotos = () => {
    switch (selectedCategory) {
      case 'Sacred Memories': return sacredMemoriesPhotos;
      case 'Vastu Shanti': return vastushantiPhotos;
      case 'Navchandi Havan': return navchandiPhotos;
      case 'Honors & Satkar': return satkarPhotos;
      default: return allGalleryPhotos;
    }
  };

  const currentPhotos = getFilteredPhotos();

  return (
    <section 
      className="section-padding bg-sacred-pattern" 
      style={{ background: '#FFFDF9', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 2.5rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.15)', padding: '0.5rem 1.2rem', borderRadius: '99px', border: '1px solid #D4AF37', color: '#B8860B', fontWeight: 'bold' }}>
            <Sparkles style={{ width: '16px', height: '16px', color: '#D4AF37' }} />
            <span>Sacred Milestones & Achievements</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', color: 'var(--secondary, #2A3B4C)', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
            Moments of Authentic Vedic Tradition
          </h2>

          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary, #5C6B7A)', lineHeight: '1.65' }}>
            A dynamic visual showcase representing what we have achieved and performed for Hindu families worldwide.
          </p>

          {/* Dynamic Category Filter Tabs */}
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
                    fontSize: '0.86rem',
                    fontWeight: '700',
                    border: isActive ? '1.5px solid #D4AF37' : '1px solid #E5E7EB',
                    background: isActive ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                    color: isActive ? '#1A0B07' : 'var(--text-primary)',
                    boxShadow: isActive ? '0 4px 14px rgba(212, 175, 55, 0.35)' : '0 2px 6px rgba(0,0,0,0.03)',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Visual Sacred Gallery Grid — ZERO TEXT INSIDE CARDS */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', 
          gap: '1.75rem' 
        }}>
          {currentPhotos.map((img, idx) => (
            <div 
              key={img.id || idx} 
              className="sacred-card animate-fade-up"
              style={{ 
                padding: 0, 
                overflow: 'hidden', 
                borderRadius: '18px', 
                border: '1.5px solid var(--accent-gold-border, #D4AF37)', 
                boxShadow: '0 12px 30px rgba(42, 14, 8, 0.08)',
                cursor: 'pointer',
                background: '#1A0B07',
                transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s ease',
                animationDelay: `${(idx % 6) * 0.05}s`
              }}
              onClick={() => setActivePhoto(img)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 45px rgba(212, 175, 55, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(42, 14, 8, 0.08)';
              }}
            >
              {/* Pure High-Definition Image Representation — ZERO TEXT */}
              <div 
                className="sacred-image-frame-dark" 
                style={{ height: '260px', width: '100%', position: 'relative', overflow: 'hidden' }}
              >
                <img 
                  src={img.src} 
                  alt="Sacred Achievement"
                  className="img-contain-fit"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback to primary verified photo if network glitch occurs
                    e.target.src = '/Photos/Sacred Memories/photo_2026-08-24_06-26-30.jpg';
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />

                {/* Expand Overlay Icon */}
                <div style={{ 
                  position: 'absolute', 
                  bottom: '14px', 
                  right: '14px', 
                  width: '38px', 
                  height: '38px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)', 
                  color: '#1A0B07', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.5)',
                  border: '1px solid #FFFDF5'
                }}>
                  <Maximize2 size={17} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full-Screen Interactive Lightbox Viewer */}
      {activePhoto && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(18, 10, 7, 0.94)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
          onClick={() => setActivePhoto(null)}
        >
          <div 
            style={{
              maxWidth: '920px',
              width: '100%',
              maxHeight: '90vh',
              background: '#2A0E08',
              border: '2px solid #D4AF37',
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)'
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
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                color: '#1A0B07',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
                boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
              }}
            >
              <X size={22} />
            </button>

            {/* Uncropped Lightbox Photo Display */}
            <div style={{ width: '100%', height: '75vh', background: '#120A07', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
              <img 
                src={activePhoto.src} 
                alt="Sacred Achievement Full View" 
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
