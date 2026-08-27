import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquare, HeartHandshake } from 'lucide-react';
import StorytellingGallery from '../components/StorytellingGallery';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';

export default function Catalog() {
  const { content } = useLanguage();
  const gl = content.gallery || {};

  return (
    <main className="catalog-page">
      {/* ── HERO SECTION ─────────────────────────────────── */}
      <section className="catalog-hero-luxury">
        <div className="catalog-hero-bg-overlay" />
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="hero-header-block"
          >
            <div className="archive-badge">
              <Sparkles size={14} className="gold-sparkle" />
              <span>{gl.hero?.badge || "Sacred Vedic Gallery"}</span>
            </div>

            <h1 className="hero-heading">
              {gl.hero?.title || "A Living Record of Sacred Traditions"}
            </h1>

            <p className="hero-subtext">
              {gl.hero?.subtitle || "Every photograph captures a genuine moment of devotion, scriptural sanctity, and family harmony—from household Griha Pravesh Havans to traditional community celebrations."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── VISUAL STORYTELLING GALLERY ──────────────────────── */}
      <StorytellingGallery />

      {/* ── CUSTOM FAMILY PUJA INQUIRY ───────────────────────── */}
      <section className="catalog-inquiry-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inquiry-card-glass"
          >
            <div className="inquiry-badge">
              <HeartHandshake size={16} className="text-gold" />
              <span>{gl.inquiry?.badge || "Personalized Family Consultations"}</span>
            </div>

            <h2 className="inquiry-title">
              {gl.inquiry?.title || "Looking for a Customized Ceremony?"}
            </h2>

            <p className="inquiry-desc">
              {gl.inquiry?.desc || "We conduct customized family Pujas according to your ancestral tradition, Gotra, and regional customs across all global time zones. Speak directly with our Acharyas on WhatsApp for Muhurat calculations and samagri guidance."}
            </p>

            <div className="inquiry-actions">
              <a 
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20am%20looking%20to%20inquire%20about%20a%20customized%20family%20ritual." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inquiry-whatsapp-btn"
              >
                <MessageSquare size={20} />
                <span>{gl.inquiry?.cta || "Enquire Custom Ceremony on WhatsApp"}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SACRED CONTACT & SOCIAL TRUST SUITE ─────────────── */}
      <SacredContactSuite />

      <style>{`
        .catalog-page {
          background: #110A06;
          color: #FAF4EB;
          min-height: 100vh;
        }

        .catalog-hero-luxury {
          position: relative;
          background: radial-gradient(circle at 50% 20%, #2A1208 0%, #150A05 70%, #0E0603 100%);
          padding: 6.5rem 0 3.5rem;
          text-align: center;
          border-bottom: 1px solid rgba(217, 119, 6, 0.2);
          overflow: hidden;
        }

        .catalog-hero-bg-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(217, 119, 6, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .hero-header-block {
          max-width: 820px;
          margin: 0 auto;
        }

        .archive-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(217, 119, 6, 0.12);
          border: 1px solid rgba(217, 119, 6, 0.35);
          color: #F59E0B;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 0.35rem 1.1rem;
          border-radius: 9999px;
          margin-bottom: 1.25rem;
          backdrop-filter: blur(8px);
        }

        .gold-sparkle {
          color: #F59E0B;
        }

        .hero-heading {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(2.2rem, 4.5vw, 3.4rem);
          color: #FFFDF5;
          margin-bottom: 1.2rem;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }

        .hero-subtext {
          font-size: 1.1rem;
          color: #D1C7BD;
          line-height: 1.7;
          max-width: 700px;
          margin: 0 auto;
        }

        /* Inquiry Section */
        .catalog-inquiry-section {
          padding: 5rem 0;
          background: linear-gradient(180deg, #110A06 0%, #1A0E08 50%, #110A06 100%);
          border-top: 1px solid rgba(217, 119, 6, 0.2);
        }

        .inquiry-card-glass {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(26, 14, 8, 0.8);
          border: 1.5px solid rgba(217, 119, 6, 0.35);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          text-align: center;
          backdrop-filter: blur(14px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        }

        .inquiry-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(217, 119, 6, 0.12);
          border: 1px solid rgba(217, 119, 6, 0.3);
          color: #F59E0B;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          margin-bottom: 1.25rem;
        }

        .text-gold {
          color: #F59E0B;
        }

        .inquiry-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.8rem, 3.2vw, 2.5rem);
          color: #FFFDF5;
          margin-bottom: 1rem;
          line-height: 1.25;
        }

        .inquiry-desc {
          font-size: 1.05rem;
          color: #D1C7BD;
          line-height: 1.7;
          margin-bottom: 2.2rem;
        }

        .inquiry-actions {
          display: flex;
          justify-content: center;
        }

        .inquiry-whatsapp-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          background: linear-gradient(135deg, #25D366 0%, #1ea952 100%);
          color: #FFFFFF;
          font-size: 1rem;
          font-weight: 700;
          padding: 1rem 2.2rem;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .inquiry-whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(37, 211, 102, 0.5);
        }

        @media (max-width: 768px) {
          .inquiry-card-glass {
            padding: 2.2rem 1.5rem;
          }
          .inquiry-whatsapp-btn {
            width: 100%;
            justify-content: center;
            padding: 0.9rem 1.4rem;
            font-size: 0.92rem;
          }
        }
      `}</style>
    </main>
  );
}
