import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  HeartHandshake, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  Video, 
  BookOpen, 
  Users, 
  ShoppingBag, 
  Clock, 
  Award
} from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { content } = useLanguage();
  const ab = content.about;
  const [showFullLineage, setShowFullLineage] = useState(false);

  const pillarIcons = [
    <Video size={24} className="pillar-icon" />,
    <BookOpen size={24} className="pillar-icon" />,
    <ShoppingBag size={24} className="pillar-icon" />,
    <Users size={24} className="pillar-icon" />,
    <Sparkles size={24} className="pillar-icon" />,
    <Clock size={24} className="pillar-icon" />,
    <HeartHandshake size={24} className="pillar-icon" />
  ];

  return (
    <main className="about-page">
      
      {/* ── 1. HERO SECTION ───────────────────────────────────────── */}
      <section className="about-hero-section bg-maroon-sanctuary">
        <div className="about-hero-glow" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="about-hero-content"
          >
            <div className="badge-sacred-hero">
              <ShieldCheck size={16} color="#D4AF37" />
              <span>{ab.hero?.badge || "Vedic Lineage & Heritage"}</span>
            </div>

            <div className="hero-sanskrit-quote">
              "{ab.hero?.shloka || "सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ॥"}"
            </div>

            <h1 className="about-hero-title">
              {ab.hero?.title || ab.title}
            </h1>

            <p className="about-hero-subtitle">
              {ab.hero?.subtitle || ab.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. 20+ YEARS LINEAGE & MISSION SHOWCASE ──────────────── */}
      <section className="section-padding" style={{ background: '#FAF6F0', borderBottom: '1px solid var(--border-gold)' }}>
        <div className="container">
          <div className="about-story-grid">
            
            {/* Left: Authentic Master Photograph */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lineage-photo-container"
            >
              <div className="lineage-photo-frame">
                <img 
                  src="/Photos/Own self/photo_2026-08-03_05-51-59.jpg" 
                  alt="VKVV Pandit Family Heritage" 
                  className="lineage-master-img"
                />
                <div className="lineage-photo-badge">
                  <span className="badge-title">{ab.lineage?.cardTitle || "20+ Years Family Lineage"}</span>
                  <span className="badge-sub">{ab.lineage?.cardSub || "Gurukul & Sanskrit Traditions"}</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Narrative Story */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lineage-story-block"
            >
              <span className="badge-subheading">{ab.lineage?.badge || "Our Living Lineage"}</span>
              <h2 className="lineage-story-heading">
                {ab.lineage?.title || "A Hereditary Calling Passed Down Through Generations"}
              </h2>
              
              {/* Visual 3 Highlights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', margin: '1.25rem 0' }}>
                <div style={{ background: '#FFFFFF', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span style={{ fontSize: '1.4rem' }}>🕉️</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>20+ Years Lineage</div>
                    <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Passed across generations</div>
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span style={{ fontSize: '1.4rem' }}>📜</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Pure Sanskrit Swara</div>
                    <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Zero phonetic shortcuts</div>
                  </div>
                </div>
                <div style={{ background: '#FFFFFF', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span style={{ fontSize: '1.4rem' }}>🌐</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Global Live Video</div>
                    <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>USA, UK, Canada & India</div>
                  </div>
                </div>
              </div>

              <div className="lineage-text-body">
                <div className="gurukul-trust-box" style={{ marginBottom: '1.25rem' }}>
                  <Award size={22} className="gurukul-icon" />
                  <div>
                    {ab.lineage?.gurukulBox || "Gurukul-Trained Pandits: Mastered in exact swara (phonetic resonance), Vedic mantras, Gotra sankalp, and traditional ritual Vidhi with zero shortcuts."}
                  </div>
                </div>

                {/* Collapsible Detailed Narrative (Preserved in DOM for SEO/Prerender) */}
                <div style={{ marginTop: '1rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowFullLineage(!showFullLineage)}
                    style={{ background: 'none', border: 'none', color: '#B45309', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', padding: 0 }}
                  >
                    <span>{showFullLineage ? "Hide Detailed Story" : "Read Full Family Heritage Story"}</span>
                    {showFullLineage ? "▲" : "▼"}
                  </button>

                  {showFullLineage && (
                    <div style={{ marginTop: '0.75rem', padding: '1.1rem', background: '#FFFFFF', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.25)', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                      <p style={{ margin: '0 0 0.65rem' }}>{ab.lineage?.para1}</p>
                      <p style={{ margin: 0 }}>{ab.lineage?.para2}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 3. THE 7 PILLARS OF NRI GUIDANCE (ANSWERS TO NRI QUESTIONS) ── */}
      <section className="section-padding" style={{ background: '#FFFDF9', borderBottom: '1px solid var(--border-gold)' }}>
        <div className="container">
          
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pillars-section-header"
          >
            <div className="badge-subheading">{ab.pillars?.badge || "Why Families Worldwide Trust Us"}</div>
            <h2 className="pillars-main-title">
              {ab.pillars?.title || "How VKVV Pandit Bridges Ancient Vedic Tradition for Global Homes"}
            </h2>
            <p className="pillars-main-subtitle">
              {ab.pillars?.subtitle || "Clear answers to the most important questions about performing Hindu rituals from abroad."}
            </p>
          </motion.div>

          <div className="nri-pillars-grid">
            {(ab.pillars?.items || []).map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="nri-pillar-card"
              >
                <div className="pillar-icon-box">
                  {pillarIcons[idx % pillarIcons.length]}
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 4. OUR SACRED MISSION & STANDARDS ────────────────────── */}
      <section className="section-padding bg-maroon-sanctuary" style={{ color: '#FAF4EB' }}>
        <div className="container">
          <div className="mission-standards-grid">
            
            {/* Official Mission Asset */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mission-image-card"
            >
              <span className="mission-tag">{ab.commitments?.missionTag || "Official Sacred Vow"}</span>
              <img
                src="/Photos/VKVV PANDIT MISSION.png"
                alt="VKVV Pandit — Our Sacred Mission"
                className="mission-img-element"
              />
            </motion.div>

            {/* Standards & Code of Conduct */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="standards-content-box"
            >
              <span className="badge-subheading-gold">{ab.commitments?.badge || "Our Sacred Code"}</span>
              <h2 className="standards-title">{ab.commitments?.title || "Our 4 Shastric Commitments to Your Family"}</h2>
              
              <div className="standards-list">
                {(ab.commitments?.items || []).map((item, idx) => (
                  <div key={idx} className="standard-item">
                    <CheckCircle2 size={22} className="standard-check-icon" />
                    <div>
                      <h4 className="standard-item-title">{item.title}</h4>
                      <p className="standard-item-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-whatsapp-cta-box">
                <a
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20speak%20with%20a%20family%20pandit%20about%20our%20family%20Vedic%20rituals."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.9rem 1.8rem' }}
                >
                  <MessageSquare size={18} />
                  <span>{ab.commitments?.ctaWhatsApp || "Speak with a Pandit on WhatsApp"}</span>
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 5. SACRED CONTACT SUITE ──────────────────────────────── */}
      <SacredContactSuite />

      <style>{`
        .about-hero-section {
          position: relative;
          padding: 6rem 0 5rem;
          color: #FAF4EB;
          overflow: hidden;
          border-bottom: 1px solid rgba(217, 119, 6, 0.25);
          text-align: center;
        }
        .about-hero-glow {
          position: absolute;
          top: 30%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.2) 0%, transparent 70%);
          filter: blur(120px);
          pointer-events: none;
        }
        .about-hero-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .badge-sacred-hero {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(217, 119, 6, 0.15);
          border: 1px solid rgba(217, 119, 6, 0.4);
          color: #F59E0B;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 0.4rem 1.1rem;
          border-radius: 50px;
          margin-bottom: 1.25rem;
        }
        .hero-sanskrit-quote {
          font-family: var(--font-devanagari, serif);
          color: #FEF3C7;
          font-size: 1.15rem;
          font-style: italic;
          margin-bottom: 1rem;
        }
        .about-hero-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          color: #FFFDF5;
          margin-bottom: 1.1rem;
          line-height: 1.2;
        }
        .about-hero-subtitle {
          color: #D1C7BD;
          font-size: 1.15rem;
          line-height: 1.65;
          max-width: 650px;
          margin: 0 auto;
        }

        /* Story Grid */
        .about-story-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 3.5rem;
          align-items: center;
        }
        .lineage-photo-container {
          position: relative;
        }
        .lineage-photo-frame {
          position: relative;
          background: #140B07;
          border: 1.5px solid rgba(217, 119, 6, 0.35);
          border-radius: 24px;
          overflow: hidden;
          padding: 0.85rem;
          box-shadow: 0 20px 50px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lineage-master-img {
          width: 100%;
          height: auto;
          max-height: 490px;
          object-fit: contain;
          border-radius: 18px;
        }
        .lineage-photo-badge {
          position: absolute;
          bottom: 1.25rem;
          left: 1.25rem;
          right: 1.25rem;
          background: rgba(22, 11, 6, 0.92);
          border: 1px solid rgba(217, 119, 6, 0.4);
          border-radius: 14px;
          padding: 0.75rem 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 2px;
          backdrop-filter: blur(10px);
        }
        .badge-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          color: #F59E0B;
          font-size: 1.1rem;
          font-weight: 700;
        }
        .badge-sub {
          color: #D1C7BD;
          font-size: 0.78rem;
        }

        .lineage-story-block {
          display: flex;
          flex-direction: column;
        }
        .badge-subheading {
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #8B6914;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }
        .badge-subheading-gold {
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #F59E0B;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }
        .lineage-story-heading {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: #2A0E08;
          margin-bottom: 1.25rem;
          line-height: 1.25;
        }
        .lineage-text-body p {
          color: var(--text-secondary, #5C4A3A);
          font-size: 1.05rem;
          line-height: 1.75;
          margin-bottom: 1.1rem;
        }
        .gurukul-trust-box {
          display: flex;
          gap: 0.9rem;
          align-items: flex-start;
          background: #FFFDF9;
          border: 1px solid rgba(217, 119, 6, 0.3);
          border-left: 4px solid #D97706;
          border-radius: 12px;
          padding: 1.1rem 1.3rem;
          margin-top: 1rem;
          color: #2A0E08;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .gurukul-icon {
          color: #D97706;
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Pillars */
        .pillars-section-header {
          text-align: center;
          max-width: 820px;
          margin: 0 auto 3.5rem;
        }
        .pillars-main-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.9rem, 3.2vw, 2.6rem);
          color: #2A0E08;
          margin-bottom: 0.85rem;
          line-height: 1.25;
        }
        .pillars-main-subtitle {
          color: #6B4C2A;
          font-size: 1.05rem;
          line-height: 1.6;
          margin: 0;
        }
        .nri-pillars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.6rem;
        }
        .nri-pillar-card {
          background: #FFFFFF;
          border: 1px solid rgba(217, 119, 6, 0.25);
          border-radius: 20px;
          padding: 1.8rem 1.6rem;
          box-shadow: 0 8px 24px rgba(42, 14, 8, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .nri-pillar-card:hover {
          transform: translateY(-5px);
          border-color: #D97706;
          box-shadow: 0 16px 36px rgba(217, 119, 6, 0.15);
        }
        .pillar-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(217, 119, 6, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #D97706;
          margin-bottom: 1.1rem;
        }
        .pillar-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: 1.1rem;
          color: #2A0E08;
          margin-bottom: 0.65rem;
          line-height: 1.35;
        }
        .pillar-desc {
          color: #6B5645;
          font-size: 0.92rem;
          line-height: 1.65;
          margin: 0;
        }

        /* Mission & Standards */
        .mission-standards-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          align-items: center;
        }
        .mission-image-card {
          background: #180D07;
          border: 1.5px solid rgba(217, 119, 6, 0.35);
          border-radius: 24px;
          padding: 1.25rem;
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
        }
        .mission-tag {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #F59E0B;
          margin-bottom: 0.85rem;
        }
        .mission-img-element {
          width: 100%;
          height: auto;
          border-radius: 16px;
          display: block;
          object-fit: contain;
        }

        .standards-content-box {
          display: flex;
          flex-direction: column;
        }
        .standards-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: #FFFDF5;
          margin-bottom: 1.5rem;
        }
        .standards-list {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          margin-bottom: 2rem;
        }
        .standard-item {
          display: flex;
          gap: 0.9rem;
          align-items: flex-start;
        }
        .standard-check-icon {
          color: #F59E0B;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .standard-item-title {
          color: #FFFDF5;
          font-size: 1rem;
          margin: 0 0 0.25rem;
          font-family: var(--font-heading, 'Cinzel', serif);
        }
        .standard-item-desc {
          color: #D1C7BD;
          font-size: 0.88rem;
          line-height: 1.55;
          margin: 0;
        }

        @media (max-width: 900px) {
          .about-story-grid,
          .mission-standards-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </main>
  );
}
