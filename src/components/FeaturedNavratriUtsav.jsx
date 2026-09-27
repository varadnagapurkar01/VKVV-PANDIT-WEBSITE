import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight, Sparkles, ShieldCheck, HeartHandshake, Video, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FeaturedNavratriUtsav() {
  const { content } = useLanguage();
  const fn = content?.home?.featuredNavratri || {
    badge: "🔱 Navratri Maha Utsav 2026",
    seasonTag: "🌺 Sharad Navratri Special",
    seasonSub: "Ghatasthapana • Durga Saptashati • Navchandi",
    shloka: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके । शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥",
    title: "Invite Maa Durga's Supreme Grace into Your Home This Navratri",
    story1: "Whether you are in India or living abroad in the USA, UK, Canada, or Australia, VKVV Pandit brings the divine energy of Navratri directly to your home with complete Vedic sanctity.",
    story2: "Choose between Live 1-on-1 Video Guidance to perform Ghatasthapana at home, OR connect for a 5-10 min Live Video Sankalp while our Pandits perform the complete Durga Saptashati Path on your family's behalf.",
    trustItems: [
      "Live Video-Guided Ghatasthapana",
      "5-10 Min Live Video Sankalp Option",
      "Supermarket-Friendly Samagri Guide"
    ],
    ctaEnquire: "Explore Navratri Services",
    ctaWhatsApp: "Book on WhatsApp"
  };

  return (
    <section className="featured-navratri-section">
      <div className="navratri-ambient-halo" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* ── MAIN 2-COLUMN EMOTIONAL SHOWCASE ──────────────── */}
        <div className="navratri-hero-grid">
          
          {/* Left: Premium Navratri Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="navratri-image-wrapper"
          >
            <div className="navratri-image-frame">
              <img
                src="/ritule-photo/Navratri pooja.png"
                alt="Navratri Maha Utsav Ghatasthapana & Durga Puja"
                className="navratri-master-img"
              />
              <div className="navratri-image-glow-badge">
                <span className="festival-season-tag">{fn.seasonTag}</span>
                <span className="festival-season-sub">{fn.seasonSub}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Headline, Narrative & Dual Service Options */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="navratri-content-block"
          >
            <div className="navratri-badge">
              <Sparkles size={14} className="badge-sparkle" />
              <span>{fn.badge}</span>
            </div>

            <div className="navratri-sanskrit-shloka" style={{ fontFamily: 'var(--font-devanagari, serif)', color: '#F59E0B', fontStyle: 'italic', fontSize: '1.05rem', marginBottom: '0.65rem' }}>
              "{fn.shloka}"
            </div>

            <h2 className="navratri-title">
              {fn.title}
            </h2>

            <div className="navratri-story-text">
              <p>
                {fn.story1}
              </p>
              <p className="navratri-emotion-highlight">
                {fn.story2}
              </p>
            </div>

            {/* Dual Service Cards Box for Maximum Clarity */}
            <div className="navratri-dual-modes">
              <div className="mode-pill-card">
                <div className="mode-pill-icon">
                  <Video size={18} color="#D4AF37" />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.92rem', color: '#FFFDF5', fontWeight: 700 }}>Live Video at Home</h4>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#D1C7BD' }}>Pandit guides you 1-on-1 at your altar</p>
                </div>
              </div>

              <div className="mode-pill-card">
                <div className="mode-pill-icon">
                  <Clock size={18} color="#D4AF37" />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.92rem', color: '#FFFDF5', fontWeight: 700 }}>5-10 Min Live Sankalp</h4>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: '#D1C7BD' }}>Pandit performs Saptashati Path for you</p>
                </div>
              </div>
            </div>

            {/* Trust Matrix Pillars */}
            <div className="navratri-trust-row">
              <div className="trust-item">
                <ShieldCheck size={18} className="trust-icon" />
                <span>{fn.trustItems?.[0]}</span>
              </div>
              <div className="trust-item">
                <HeartHandshake size={18} className="trust-icon" />
                <span>{fn.trustItems?.[1]}</span>
              </div>
              <div className="trust-item">
                <Sparkles size={18} className="trust-icon" />
                <span>{fn.trustItems?.[2]}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="navratri-cta-row">
              <Link to="/navratri" className="btn-navratri-primary">
                <span>{fn.ctaEnquire}</span>
                <ArrowRight size={17} />
              </Link>

              <a
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20inquire%20about%20Navratri%20Ghatasthapana%20%26%20Durga%20Saptashati%20Path%20guidance.%20Please%20share%20the%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-navratri-whatsapp"
              >
                <MessageSquare size={18} />
                <span>{fn.ctaWhatsApp}</span>
              </a>
            </div>
          </motion.div>

        </div>

      </div>

      <style>{`
        .featured-navratri-section {
          position: relative;
          background: linear-gradient(180deg, #1C0908 0%, #2A0E0B 50%, #1A0706 100%);
          padding: 5.5rem 0 5rem;
          color: #FAF4EB;
          border-top: 1px solid rgba(220, 38, 38, 0.35);
          border-bottom: 1px solid rgba(217, 119, 6, 0.25);
          overflow: hidden;
        }

        .navratri-ambient-halo {
          position: absolute;
          top: 25%;
          left: 5%;
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.22) 0%, rgba(217, 119, 6, 0.08) 60%, transparent 100%);
          filter: blur(120px);
          pointer-events: none;
          z-index: 0;
        }

        .navratri-hero-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          align-items: center;
        }

        /* Image Wrapper */
        .navratri-image-wrapper {
          position: relative;
        }
        .navratri-image-frame {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          background: #140807;
          border: 1.5px solid rgba(217, 119, 6, 0.45);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(220, 38, 38, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem;
        }
        .navratri-master-img {
          width: 100%;
          height: auto;
          max-height: 480px;
          object-fit: contain;
          border-radius: 18px;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .navratri-image-frame:hover .navratri-master-img {
          transform: scale(1.025);
        }

        .navratri-image-glow-badge {
          position: absolute;
          bottom: 1.25rem;
          left: 1.25rem;
          right: 1.25rem;
          background: rgba(26, 8, 8, 0.92);
          border: 1px solid rgba(217, 119, 6, 0.4);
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
        .navratri-content-block {
          display: flex;
          flex-direction: column;
        }

        .navratri-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(220, 38, 38, 0.18);
          border: 1px solid rgba(217, 119, 6, 0.45);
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

        .navratri-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.9rem, 3.2vw, 2.7rem);
          color: #FFFDF5;
          line-height: 1.25;
          margin-bottom: 1.25rem;
          letter-spacing: -0.01em;
        }

        .navratri-story-text p {
          color: #D1C7BD;
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 0.9rem;
        }
        .navratri-emotion-highlight {
          color: #FEF3C7 !important;
          font-size: 1.08rem !important;
          border-left: 2.5px solid #F59E0B;
          padding-left: 1rem;
          margin: 1.1rem 0 1.4rem !important;
          line-height: 1.6;
        }

        /* Dual Delivery Modes */
        .navratri-dual-modes {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
          margin-bottom: 1.5rem;
        }
        .mode-pill-card {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(217, 119, 6, 0.3);
          border-radius: 12px;
          padding: 0.75rem 0.9rem;
          backdrop-filter: blur(6px);
        }
        .mode-pill-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(217, 119, 6, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .navratri-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          margin-bottom: 2rem;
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

        .navratri-cta-row {
          display: flex;
          gap: 1.1rem;
          flex-wrap: wrap;
          align-items: center;
        }

        .btn-navratri-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: linear-gradient(135deg, #DC2626 0%, #B91C1C 50%, #D97706 100%);
          color: #FFFDF5;
          font-size: 0.98rem;
          font-weight: 700;
          padding: 0.9rem 1.8rem;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-navratri-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(245, 158, 11, 0.5);
          color: #FFFFFF;
        }

        .btn-navratri-whatsapp {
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
        .btn-navratri-whatsapp:hover {
          background: #25D366;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
        }

        @media (max-width: 900px) {
          .navratri-hero-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .navratri-title {
            font-size: 1.8rem;
          }
          .navratri-dual-modes {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .featured-navratri-section {
            padding: 2.5rem 0 2rem;
          }
          .navratri-master-img {
            max-height: 280px;
          }
          .navratri-image-frame {
            padding: 0.5rem;
          }
          .navratri-trust-row {
            gap: 0.75rem;
          }
          .navratri-cta-row {
            flex-direction: column;
            align-items: stretch;
          }
          .btn-navratri-primary,
          .btn-navratri-whatsapp {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
