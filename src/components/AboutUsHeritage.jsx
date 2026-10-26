import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartHandshake, Globe2, MessageSquare, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutUsHeritage() {
  const { content } = useLanguage();
  const [showStory, setShowStory] = React.useState(false);
  const hs = content?.home?.heritageStory || {
    badge: "A Living Vedic Heritage",
    shloka: "सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ॥",
    headline: "A Family Tradition Rooted in Devotion, Authenticity, and Care",
    para1: "For more than 20 years, our family has been performing Vedic rituals, sacred pujas, and spiritual ceremonies with deep devotion and uncompromising authenticity.",
    para2: "Over the decades, we have had the honor of guiding countless families through life’s most cherished milestones—from sanctifying new homes during Griha Pravesh to blessing newborns, performing ancestral Shraddha, and invoking divine grace during festive celebrations.",
    para3: "Today, VKVV Pandit brings that exact same hereditary tradition online, helping families across India and around the world stay deeply connected to their ancestral roots.",
    nriBox: "Especially for NRIs & Global Families: Living away from home should never mean compromising on your traditions. We provide patient, step-by-step guidance in English, Hindi, and Marathi, along with simple grocery substitutes for sacred samagri.",
    cta: "Learn More About Our Tradition & Lineage",
    cardBadge: "20+ Years Lineage",
    cardSub: "Hereditary Family Pandit"
  };

  return (
    <section className="about-heritage-section">
      <div className="heritage-ambient-light" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="heritage-grid">
          
          {/* Left: Elegant Sacred Heritage Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.97, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heritage-photo-col"
          >
            <div className="heritage-image-frame">
              <img
                src="/Photos/Own self/photo_2026-08-03_05-51-45.jpg"
                alt="VKVV Pandit in devotional dhyana and Vedic puja sanctuary"
                className="heritage-master-image"
              />
              <div className="heritage-experience-badge">
                <div className="exp-number">{hs.cardBadge}</div>
                <div className="exp-label">{hs.cardSub}</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Storytelling & Trust Narrative */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="heritage-story-col"
          >
            <div className="heritage-badge">
              <HeartHandshake size={15} className="heritage-badge-icon" />
              <span>{hs.badge}</span>
            </div>

            <div style={{ fontFamily: 'var(--font-devanagari, serif)', color: '#F59E0B', fontStyle: 'italic', fontSize: '1.02rem', marginBottom: '0.65rem' }}>
              "{hs.shloka}"
            </div>

            <h2 className="heritage-headline">
              {hs.headline}
            </h2>

            <div className="heritage-narrative-body">
              <p className="heritage-lead-para" style={{ marginBottom: '1.25rem' }}>
                {hs.para1}
              </p>

              {/* 3 Visual Highlights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>🕉️</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FDE68A' }}>20+ Yrs Lineage</div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)' }}>Passed down in family</div>
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>📜</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FDE68A' }}>Vedic Swara</div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)' }}>Sanskrit accuracy</div>
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <span style={{ fontSize: '1.3rem' }}>🌐</span>
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FDE68A' }}>Zero Stress</div>
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)' }}>Pantry grocery lists</div>
                  </div>
                </div>
              </div>

              {/* Collapsible Full Narrative (DOM Preserved for SEO/Prerender) */}
              <div style={{ marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowStory(!showStory)}
                  style={{ background: 'none', border: 'none', color: '#F59E0B', fontWeight: '700', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', padding: 0 }}
                >
                  <span>{showStory ? "Hide In-Depth Story" : "Read Full Lineage Story"}</span>
                  <span>{showStory ? "▲" : "▼"}</span>
                </button>

                {showStory && (
                  <div style={{ marginTop: '0.85rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.2)', fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', lineHeight: '1.65' }}>
                    <p style={{ margin: '0 0 0.65rem' }}>{hs.para2}</p>
                    <p style={{ margin: '0 0 0.75rem' }}>{hs.para3}</p>
                    <div className="nri-dedication-box" style={{ margin: 0 }}>
                      <Globe2 size={18} className="nri-box-icon" />
                      <p style={{ margin: 0, fontSize: '0.85rem' }}>{hs.nriBox}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="heritage-actions">
              <Link to="/about" className="btn-heritage-explore">
                <span>{hs.cta}</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20speak%20with%20a%20family%20pandit%20about%20our%20upcoming%20ritual."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-heritage-whatsapp"
              >
                <MessageSquare size={17} />
                <span>WhatsApp</span>
              </a>
            </div>

          </motion.div>

        </div>
      </div>

      <style>{`
        .about-heritage-section {
          position: relative;
          background: #140C07;
          padding: 6.5rem 0 6rem;
          color: #FAF4EB;
          border-top: 1px solid rgba(217, 119, 6, 0.22);
          overflow: hidden;
        }

        .heritage-ambient-light {
          position: absolute;
          top: 20%;
          right: 5%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.18) 0%, transparent 70%);
          filter: blur(140px);
          pointer-events: none;
        }

        .heritage-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 4rem;
          align-items: center;
        }

        /* Image Column */
        .heritage-photo-col {
          position: relative;
        }

        .heritage-image-frame {
          position: relative;
          background: #1B0F09;
          border: 1.5px solid rgba(217, 119, 6, 0.35);
          border-radius: 24px;
          padding: 0.85rem;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);
        }

        .heritage-master-image {
          width: 100%;
          height: auto;
          max-height: 520px;
          object-fit: contain;
          border-radius: 18px;
          display: block;
        }

        .heritage-experience-badge {
          position: absolute;
          bottom: -15px;
          right: -15px;
          background: linear-gradient(135deg, #2A1208 0%, #170A04 100%);
          border: 1.5px solid #F59E0B;
          border-radius: 18px;
          padding: 1.1rem 1.6rem;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(217, 119, 6, 0.3);
          max-width: 250px;
        }
        .exp-number {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: 1.85rem;
          font-weight: 800;
          color: #F59E0B;
          line-height: 1;
          margin-bottom: 0.3rem;
        }
        .exp-label {
          font-size: 0.82rem;
          color: #FEF3C7;
          line-height: 1.35;
        }

        /* Story Column */
        .heritage-story-col {
          display: flex;
          flex-direction: column;
        }

        .heritage-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(217, 119, 6, 0.12);
          border: 1px solid rgba(217, 119, 6, 0.35);
          color: #F59E0B;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          margin-bottom: 1.25rem;
          align-self: flex-start;
          backdrop-filter: blur(8px);
        }
        .heritage-badge-icon {
          color: #F59E0B;
        }

        .heritage-headline {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          color: #FFFDF5;
          line-height: 1.25;
          margin-bottom: 1.4rem;
          letter-spacing: -0.01em;
        }

        .heritage-narrative-body p {
          color: #D1C7BD;
          font-size: 1.02rem;
          line-height: 1.75;
          margin-bottom: 1rem;
        }
        .heritage-lead-para {
          font-size: 1.1rem !important;
          color: #FEF3C7 !important;
        }
        .heritage-narrative-body strong {
          color: #FFFDF5;
        }

        .nri-dedication-box {
          background: rgba(26, 14, 8, 0.85);
          border: 1px solid rgba(217, 119, 6, 0.3);
          border-left: 3px solid #F59E0B;
          border-radius: 14px;
          padding: 1.1rem 1.3rem;
          margin: 1.3rem 0;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .nri-box-icon {
          color: #F59E0B;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .nri-dedication-box p {
          color: #E2D7CC !important;
          font-size: 0.95rem !important;
          margin: 0 !important;
          line-height: 1.6 !important;
        }

        .heritage-actions {
          display: flex;
          gap: 1.1rem;
          flex-wrap: wrap;
          margin-top: 1.25rem;
          align-items: center;
        }

        .btn-heritage-explore {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: #1A0E08;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 0.85rem 1.6rem;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 4px 18px rgba(217, 119, 6, 0.3);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-heritage-explore:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(245, 158, 11, 0.45);
        }

        .btn-heritage-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(37, 211, 102, 0.1);
          border: 1.5px solid #25D366;
          color: #25D366;
          font-size: 0.95rem;
          font-weight: 700;
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .btn-heritage-whatsapp:hover {
          background: #25D366;
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .heritage-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .heritage-experience-badge {
            position: relative;
            bottom: auto;
            right: auto;
            margin-top: 1rem;
            max-width: 100%;
          }
        }

        @media (max-width: 640px) {
          .about-heritage-section {
            padding: 2.5rem 0 2rem;
          }
          .heritage-grid {
            gap: 1.75rem;
          }
          .heritage-headline {
            font-size: 1.55rem;
          }
          .heritage-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .btn-heritage-explore,
          .btn-heritage-whatsapp {
            justify-content: center;
            text-align: center;
          }
          .heritage-master-image {
            max-height: 320px;
          }
          .nri-dedication-box {
            flex-direction: column;
            gap: 0.65rem;
          }
        }
      `}</style>
    </section>
  );
}
