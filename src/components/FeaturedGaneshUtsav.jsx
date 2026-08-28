import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FeaturedGaneshUtsav() {
  const { content } = useLanguage();
  const fg = content?.home?.featuredGanesh || {
    badge: "Sacred Festival Experience",
    seasonTag: "🔱 Ganeshotsav 2026",
    seasonSub: "Auspicious Sthapana & Aarti",
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    title: "Celebrate Ganesh Utsav with Authentic Vedic Lineage & Devotion",
    story1: "Whether you are in India, living abroad, or an NRI away from home, VKVV Pandit helps your family perform Ganesh Utsav with complete scriptural authenticity, traditional swara chanting, and personalized vidhi.",
    story2: "Experience the warmth of Home, Family, Tradition, Faith, and Connection as Lord Ganesha arrives at your threshold.",
    trustItems: [
      "Complete Prana Pratishtha Vidhi",
      "Pantry-Friendly Samagri Guidance",
      "Global Timezone Adaptable"
    ],
    ctaEnquire: "Enquire About Ganesh Utsav",
    ctaWhatsApp: "Talk on WhatsApp"
  };

  return (
    <section className="featured-ganesh-section">
      <div className="ganesh-ambient-halo" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* ── MAIN 2-COLUMN EMOTIONAL SHOWCASE ──────────────── */}
        <div className="ganesh-hero-grid">
          
          {/* Left: Large Premium Ganesh Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="ganesh-image-wrapper"
          >
            <div className="ganesh-image-frame">
              <img
                src="/ritule-photo/Ganesh Uthsav.png"
                alt="Shri Ganesh Utsav Sacred Ritual"
                className="ganesh-master-img"
              />
              <div className="ganesh-image-glow-badge">
                <span className="festival-season-tag">{fg.seasonTag}</span>
                <span className="festival-season-sub">{fg.seasonSub}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Headline, Emotional Narrative & Spiritual CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="ganesh-content-block"
          >
            <div className="ganesh-badge">
              <Sparkles size={14} className="badge-sparkle" />
              <span>{fg.badge}</span>
            </div>

            <div className="ganesh-sanskrit-shloka" style={{ fontFamily: 'var(--font-devanagari, serif)', color: '#F59E0B', fontStyle: 'italic', fontSize: '1.05rem', marginBottom: '0.65rem' }}>
              "{fg.shloka}"
            </div>

            <h2 className="ganesh-title">
              {fg.title}
            </h2>

            <div className="ganesh-story-text">
              <p>
                {fg.story1}
              </p>
              <p className="ganesh-emotion-highlight">
                {fg.story2}
              </p>
            </div>

            {/* Trust Matrix Pillars */}
            <div className="ganesh-trust-row">
              <div className="trust-item">
                <ShieldCheck size={18} className="trust-icon" />
                <span>{fg.trustItems?.[0]}</span>
              </div>
              <div className="trust-item">
                <HeartHandshake size={18} className="trust-icon" />
                <span>{fg.trustItems?.[1]}</span>
              </div>
              <div className="trust-item">
                <Sparkles size={18} className="trust-icon" />
                <span>{fg.trustItems?.[2]}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="ganesh-cta-row">
              <Link to="/ganpati" className="btn-ganesh-primary">
                <span>{fg.ctaEnquire}</span>
                <ArrowRight size={17} />
              </Link>

              <a
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20Ganesh%20Utsav%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ganesh-whatsapp"
              >
                <MessageSquare size={18} />
                <span>{fg.ctaWhatsApp}</span>
              </a>
            </div>
          </motion.div>

        </div>

      </div>

      <style>{`
        .featured-ganesh-section {
          position: relative;
          background: linear-gradient(180deg, #180D07 0%, #241109 50%, #170C06 100%);
          padding: 5.5rem 0 5rem;
          color: #FAF4EB;
          border-top: 1px solid rgba(217, 119, 6, 0.25);
          border-bottom: 1px solid rgba(217, 119, 6, 0.25);
          overflow: hidden;
        }

        .ganesh-ambient-halo {
          position: absolute;
          top: 30%;
          left: 5%;
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.22) 0%, rgba(180, 83, 9, 0.04) 70%, transparent 100%);
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
        }

        .ganesh-hero-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          align-items: center;
          margin-bottom: 0;
        }

        /* Image Wrapper */
        .ganesh-image-wrapper {
          position: relative;
        }
        .ganesh-image-frame {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          background: #140B07;
          border: 1.5px solid rgba(217, 119, 6, 0.4);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65), 0 0 35px rgba(217, 119, 6, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem;
        }
        .ganesh-master-img {
          width: 100%;
          height: auto;
          max-height: 480px;
          object-fit: contain;
          border-radius: 18px;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ganesh-image-frame:hover .ganesh-master-img {
          transform: scale(1.025);
        }

        .ganesh-image-glow-badge {
          position: absolute;
          bottom: 1.25rem;
          left: 1.25rem;
          right: 1.25rem;
          background: rgba(26, 14, 8, 0.9);
          border: 1px solid rgba(217, 119, 6, 0.35);
          backdrop-filter: blur(14px);
          padding: 0.75rem 1.1rem;
          border-radius: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .festival-season-tag {
          font-family: var(--font-heading, 'Cinzel', serif);
          color: #F59E0B;
          font-weight: 700;
          font-size: 0.95rem;
        }
        .festival-season-sub {
          color: #D1C7BD;
          font-size: 0.8rem;
        }

        /* Content Block */
        .ganesh-content-block {
          display: flex;
          flex-direction: column;
        }

        .ganesh-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(217, 119, 6, 0.12);
          border: 1px solid rgba(217, 119, 6, 0.35);
          color: #F59E0B;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          margin-bottom: 1.1rem;
          align-self: flex-start;
          backdrop-filter: blur(8px);
        }
        .badge-sparkle {
          color: #F59E0B;
        }

        .ganesh-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.9rem, 3.2vw, 2.7rem);
          color: #FFFDF5;
          line-height: 1.25;
          margin-bottom: 1.25rem;
          letter-spacing: -0.01em;
        }

        .ganesh-story-text p {
          color: #D1C7BD;
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 0.9rem;
        }
        .ganesh-story-text strong {
          color: #FFFDF5;
        }
        .ganesh-emotion-highlight {
          color: #FEF3C7 !important;
          font-size: 1.1rem !important;
          border-left: 2px solid #F59E0B;
          padding-left: 1rem;
          margin: 1.1rem 0 1.6rem !important;
          line-height: 1.6;
        }

        .ganesh-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          margin-bottom: 2.2rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(217, 119, 6, 0.2);
        }
        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.88rem;
          color: #FEF3C7;
        }
        .trust-icon {
          color: #F59E0B;
        }

        .ganesh-cta-row {
          display: flex;
          gap: 1.1rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .btn-ganesh-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: #1A0E08;
          font-size: 0.98rem;
          font-weight: 700;
          padding: 0.9rem 1.8rem;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(217, 119, 6, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-ganesh-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(245, 158, 11, 0.5);
        }

        .btn-ganesh-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(37, 211, 102, 0.12);
          border: 1.5px solid #25D366;
          color: #25D366;
          font-size: 0.98rem;
          font-weight: 700;
          padding: 0.85rem 1.6rem;
          border-radius: 50px;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .btn-ganesh-whatsapp:hover {
          background: #25D366;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }

        @media (max-width: 900px) {
          .ganesh-hero-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .ganesh-title {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 640px) {
          .featured-ganesh-section {
            padding: 2.5rem 0 2rem;
          }
          .ganesh-master-img {
            max-height: 280px;
          }
          .ganesh-image-frame {
            padding: 0.5rem;
          }
          .ganesh-trust-row {
            gap: 0.75rem;
          }
          .ganesh-cta-row {
            flex-direction: column;
            align-items: stretch;
          }
          .btn-ganesh-primary,
          .btn-ganesh-whatsapp {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
