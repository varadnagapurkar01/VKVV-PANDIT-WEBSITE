import React, { useState } from 'react';
import { videoCatalog, videoCategories, socialLinks } from '../assets/videoCatalog';
import SpiritualVideoCard from './SpiritualVideoCard';
import { Sparkles, MessageSquare, PlayCircle, Video, Share2 } from 'lucide-react';

export default function ReelShortsSection({ title = "Watch Before You Book", subtitle = "See authentic live video-guided rituals, Vedic mantras, and Pandit ji's guidance in action" }) {
  const [selectedCategory, setSelectedCategory] = useState('All Videos');

  const filteredVideos = selectedCategory === 'All Videos'
    ? videoCatalog
    : videoCatalog.filter(v => v.category === selectedCategory);

  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #FAF6F0 0%, #FFFDF9 100%)', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}>
      <div className="container">

        {/* Section Header */}
        <div className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.15)', padding: '0.5rem 1.1rem', borderRadius: '99px', border: '1px solid #D4AF37', color: '#B8860B', fontWeight: 'bold' }}>
            <PlayCircle style={{ width: '16px', height: '16px', color: '#D4AF37' }} />
            <span>Spiritual Reel & Vidhi Showcase</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'var(--secondary)', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
            {title}
          </h2>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
            {subtitle}
          </p>

          {/* Category Filter Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.75rem' }}>
            {videoCategories.map(cat => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.45rem 1.1rem',
                    borderRadius: '50px',
                    fontSize: '0.84rem',
                    fontWeight: '600',
                    border: isActive ? '1.5px solid #D4AF37' : '1px solid var(--border-gold)',
                    background: isActive ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                    color: isActive ? '#1A0B07' : 'var(--text-primary)',
                    boxShadow: isActive ? '0 4px 12px rgba(212, 175, 55, 0.3)' : 'none',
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

        {/* Video Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
          gap: '2rem'
        }}>
          {filteredVideos.map((video) => (
            <SpiritualVideoCard key={video.id} video={video} />
          ))}
        </div>

        {/* Social Media Growth Bar */}
        <div style={{
          marginTop: '3.5rem',
          padding: '1.75rem 2rem',
          background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)',
          borderRadius: '20px',
          border: '1.5px solid var(--accent-gold-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          color: '#FFFDF5'
        }}>
          <div style={{ maxWidth: '520px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: 0, marginBottom: '0.3rem' }}>
              Connect with VKVV Pandit Directly
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', margin: 0 }}>
              Join thousands of Hindu families receiving daily Vedic shlokas, festival muhurat alerts, and live puja highlights.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/918600671512"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ fontSize: '0.85rem', padding: '0.65rem 1.2rem' }}
            >
              <MessageSquare size={16} />
              <span>WhatsApp Inquiry</span>
            </a>

            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: '#FF0000', color: '#FFFFFF', fontSize: '0.85rem', padding: '0.65rem 1.2rem' }}
            >
              <Video size={16} />
              <span>YouTube Channel</span>
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .reel-social-bar {
            flex-direction: column !important;
            align-items: stretch !important;
            text-align: center;
          }
          .reel-social-bar > div {
            max-width: 100% !important;
          }
          .reel-social-bar > div:last-child {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
