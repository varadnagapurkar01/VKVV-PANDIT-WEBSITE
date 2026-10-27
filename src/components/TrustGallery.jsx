import React, { useState } from 'react';
import { ShieldCheck, Maximize2, X } from 'lucide-react';
import { allGalleryPhotos } from '../assets/photoCatalog';

export default function TrustGallery() {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <section
      className="section-padding bg-sacred-pattern"
      style={{ background: '#FFFDF9', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}
    >
      <div className="container">

        {/* Header */}
        <div className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.12)', color: '#7A5B0B', border: '1px solid var(--border-gold)', padding: '0.35rem 0.9rem', borderRadius: '50px', fontSize: '0.82rem', fontWeight: '700', marginBottom: '0.9rem' }}>
            <ShieldCheck style={{ width: '15px', height: '15px', color: '#D4AF37' }} />
            <span>Sacred Achievements & Ceremony Moments</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--secondary)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
            Moments of Sacred Heritage
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
            A visual showcase of authentic rituals, altars, and Pandit ji felicitations performed for families across India and worldwide.
          </p>
        </div>

        {/* Gallery Grid — ZERO TEXT inside Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.5rem' }}>
          {allGalleryPhotos.map((item, idx) => (
            <div
              key={item.id || idx}
              className="sacred-card animate-fade-up"
              style={{
                padding: 0,
                overflow: 'hidden',
                borderRadius: '16px',
                border: '1.5px solid var(--accent-gold-border, #D4AF37)',
                boxShadow: '0 10px 25px rgba(42, 14, 8, 0.08)',
                cursor: 'pointer',
                background: '#1A0B07',
                animationDelay: `${(idx % 4) * 0.08}s`
              }}
              onClick={() => setActivePhoto(item)}
            >
              {/* Uncropped Pure Image Container — ZERO TEXT */}
              <div 
                className="sacred-image-frame-dark"
                style={{ height: '260px', width: '100%', position: 'relative', overflow: 'hidden' }}
              >
                <img
                  src={item.src}
                  alt="Sacred Achievement"
                  className="img-contain-fit"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />

                <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(212,175,55,0.9)', color: '#1A0B07', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                  <Maximize2 size={16} />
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
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(18, 10, 7, 0.94)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
        >
          <div 
            style={{ 
              maxWidth: '850px', 
              width: '100%', 
              background: '#2A0E08', 
              border: '2px solid var(--accent-gold-border, #D4AF37)',
              borderRadius: '20px', 
              overflow: 'hidden', 
              position: 'relative',
              boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(212,175,55,0.9)',
                color: '#1A0B07',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              <X size={20} />
            </button>

            <div style={{ height: '75vh', width: '100%', background: '#120A07', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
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
