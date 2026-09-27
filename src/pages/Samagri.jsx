import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Info, MessageSquare } from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';

export default function Samagri() {
  const { content } = useLanguage();
  const sm = content.samagri || {};

  const categoriesObj = sm.categories || {
    all: "All Items",
    daily: "Altar Essentials",
    havan: "Havan & Sacred Fire",
    abhishek: "Abhishek & Liquids",
    offerings: "Fruits & Naivedya",
    cloth: "Vastra & Sacred Threads"
  };

  const categoryList = [
    categoriesObj.all,
    categoriesObj.daily,
    categoriesObj.havan,
    categoriesObj.abhishek,
    categoriesObj.offerings,
    categoriesObj.cloth
  ];

  const [selectedCat, setSelectedCat] = useState(categoriesObj.all);

  const items = sm.items || [];
  const filteredItems = selectedCat === categoriesObj.all
    ? items
    : items.filter(item => item.category === selectedCat);

  const getIconForCategory = (catName) => {
    switch(catName) {
      case categoriesObj.daily: return '🪔';
      case categoriesObj.havan: return '🔥';
      case categoriesObj.abhishek: return '💧';
      case categoriesObj.offerings: return '🥥';
      case categoriesObj.cloth: return '🧵';
      default: return '🌸';
    }
  };

  return (
    <main className="samagri-page" style={{ background: '#FFFDF9', minHeight: '100vh', padding: '4rem 0 0' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.15)', padding: '0.5rem 1.1rem', borderRadius: '99px', border: '1px solid #D4AF37', color: '#B8860B', fontWeight: 'bold' }}>
            <Sparkles style={{ width: '16px', height: '16px', color: '#D4AF37' }} />
            <span>{sm.header?.badge || "Vedic Puja Preparation Guide"}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: 'var(--secondary, #2A3B4C)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            {sm.header?.title || "Sacred Offerings & Puja Samagri"}
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary, #5C6B7A)', lineHeight: '1.65' }}>
            {sm.header?.subtitle || "Authentic materials required for complete Vedic Vidhi. We provide step-by-step guidance so NRI households can easily source all items locally or from Indian supermarkets."}
          </p>

          {/* Category Filter Buttons */}
          <div className="samagri-chip-carousel" style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            {categoryList.map((cat, idx) => {
              const isActive = selectedCat === cat || (idx === 0 && selectedCat === categoriesObj.all);
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedCat(cat)}
                  className="samagri-filter-chip"
                  style={{
                    padding: '0.55rem 1.2rem',
                    borderRadius: '50px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    border: isActive ? '1.5px solid #D4AF37' : '1px solid #E5E7EB',
                    background: isActive ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                    color: isActive ? '#1A0B07' : 'var(--text-primary)',
                    boxShadow: isActive ? '0 4px 14px rgba(212, 175, 55, 0.3)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Samagri Grid */}
        <div className="services-scroll-track" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.6rem' }}>
          {filteredItems.map((item, idx) => (
            <div 
              key={idx} 
              className="services-scroll-card"
              style={{ 
                background: '#FFFFFF',
                borderRadius: '18px',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 4px 20px rgba(42, 14, 8, 0.06)',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>
                      {getIconForCategory(item.category)}
                    </span>
                    <h3 style={{ fontSize: '1.15rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0, fontWeight: '700' }}>
                      {item.name}
                    </h3>
                  </div>
                  <span style={{ background: 'rgba(217,119,6,0.12)', color: '#D97706', padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: '700' }}>
                    {item.qty}
                  </span>
                </div>
                <p style={{ color: '#6B5645', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                  {item.desc}
                </p>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px dashed rgba(212,175,55,0.25)', display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#8B6914', fontSize: '0.78rem', fontWeight: '600' }}>
                <CheckCircle2 size={14} color="#D4AF37" />
                <span>{item.category}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div style={{ marginTop: '4rem', marginBottom: '4rem', padding: '2.5rem', background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', borderRadius: '20px', border: '1.5px solid var(--accent-gold-border)', textAlign: 'center', color: '#FFFDF5' }}>
          <Sparkles style={{ width: '32px', height: '32px', margin: '0 auto 1rem', color: '#D4AF37' }} />
          <h2 style={{ fontSize: '1.8rem', color: '#FFFDF5', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
            {sm.banner?.title || "Need Assistance Sourcing Samagri in USA / UK / Abroad?"}
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', maxWidth: '650px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
            {sm.banner?.desc || "Don't worry if certain items are unavailable in your local area. Our Pandits provide simple, authentic alternative recommendations using everyday items found in standard supermarkets."}
          </p>
          <a
            href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20have%20questions%20about%20the%20Puja%20Samagri%20list%20and%20substitutes%20for%20our%20upcoming%20ritual."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-primary"
            style={{ fontSize: '0.95rem', padding: '0.85rem 1.8rem' }}
          >
            <MessageSquare size={18} />
            <span>{sm.banner?.cta || "Consult Pandit for Samagri List"}</span>
          </a>
        </div>
      </div>

      {/* ── SACRED CONTACT & SOCIAL TRUST SUITE ─────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 768px) {
          .samagri-page {
            padding: 2.5rem 0 0 !important;
          }
          .samagri-chip-carousel {
            justify-content: flex-start !important;
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.5rem;
            margin-left: -1rem;
            margin-right: -1rem;
            padding-left: 1rem;
            padding-right: 1rem;
            scrollbar-width: none;
          }
          .samagri-chip-carousel::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
