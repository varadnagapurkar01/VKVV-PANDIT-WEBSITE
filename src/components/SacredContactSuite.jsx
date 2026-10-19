import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, Mail, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SacredContactSuite() {
  const { content } = useLanguage();
  const cs = content?.contactSuite || {
    status: "Acharyas Available for Live Guidance & Muhurat Consultation",
    badge: "Direct Sanctum Communication",
    headline: "Connect Directly with Our Family Pandits",
    subtitle: "Whether you need Muhurat calculation, samagri substitution guidance, or a customized family ritual, we are always here to guide you with patience and warmth.",
    shloka: "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥",
    primaryLine: {
      tag: "Primary Line & WhatsApp",
      desc: "Immediate response for ritual consultations, samagri queries, and auspicious Muhurats.",
      btnCall: "Direct Call",
      btnWhatsApp: "Chat on WhatsApp"
    },
    secondaryLine: {
      tag: "Secondary / Alternative Line",
      desc: "If the primary line is busy or unreachable, please connect directly on this alternative number.",
      btnCall: "Call Alternative Line"
    },
    emailSanctum: {
      tag: "Sanctum Email",
      desc: "Send detailed ceremonial requirements, institutional requests, or event invites.",
      btnEmail: "Send Email"
    },
    socialTag: "Explore Official Channels & Video Archives:",
    mantraBanner: "🙏 Perform Hindu Rituals Online | Authentic | Live Participation"
  };

  return (
    <section className="sacred-contact-suite">
      <div className="contact-suite-glow" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Top Header & Shloka */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="contact-suite-header"
        >
          <div className="live-status-pill">
            <span className="live-pulse-dot" />
            <span>{cs.status}</span>
          </div>

          <div className="sanskrit-blessing-quote">
            "{cs.shloka}"
          </div>

          <h2 className="suite-title">
            {cs.headline}
          </h2>

          <p className="suite-motto">
            {cs.mantraBanner}
          </p>
        </motion.div>

        {/* Interactive Direct Communication Grid */}
        <div className="contact-suite-grid">
          
          {/* Card 1: Primary Line & WhatsApp */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="contact-suite-card primary-contact-card"
          >
            <div className="card-icon-halo whatsapp-halo">
              <MessageSquare size={26} />
            </div>
            <span className="contact-role-tag">{cs.primaryLine.tag}</span>
            <h3 className="contact-number-display">+91 8600671512</h3>
            <p className="contact-card-desc">
              {cs.primaryLine.desc}
            </p>
            <div className="card-action-btns">
              <a
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20speak%20with%20a%20family%20pandit%20about%20our%20upcoming%20ritual."
                target="_blank"
                rel="noopener noreferrer"
                className="suite-btn-whatsapp"
              >
                <MessageSquare size={16} />
                <span>{cs.primaryLine.btnWhatsApp}</span>
              </a>
              <a href="tel:+918600671512" className="suite-btn-call">
                <Phone size={15} />
                <span>{cs.primaryLine.btnCall}</span>
              </a>
            </div>
          </motion.div>

          {/* Card 2: Direct Phone Support */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="contact-suite-card"
          >
            <div className="card-icon-halo phone-halo">
              <Phone size={24} />
            </div>
            <span className="contact-role-tag">{cs.secondaryLine?.tag || "Direct Phone Support"}</span>
            <h3 className="contact-number-display">+91 8600671512</h3>
            <p className="contact-card-desc">
              {cs.secondaryLine?.desc || "Speak directly with our Vedic Acharyas for immediate ritual queries and Muhurat guidance."}
            </p>
            <div className="card-action-btns">
              <a href="tel:+918600671512" className="suite-btn-call full-width">
                <Phone size={15} />
                <span>{cs.secondaryLine?.btnCall || "Call Directly"}</span>
              </a>
            </div>
          </motion.div>

          {/* Card 3: Email Sanctum */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="contact-suite-card"
          >
            <div className="card-icon-halo email-halo">
              <Mail size={24} />
            </div>
            <span className="contact-role-tag">{cs.emailSanctum.tag}</span>
            <h3 className="contact-number-display email-text">vkvvpandit@gmail.com</h3>
            <p className="contact-card-desc">
              {cs.emailSanctum.desc}
            </p>
            <div className="card-action-btns">
              <a href="mailto:vkvvpandit@gmail.com" className="suite-btn-email full-width">
                <Mail size={15} />
                <span>{cs.emailSanctum.btnEmail}</span>
              </a>
            </div>
          </motion.div>

        </div>

        {/* Verified Social Media Channels */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="social-channels-bar"
        >
          <span className="social-bar-label">{cs.socialTag}</span>
          
          <div className="social-pill-group">
            <a 
              href="https://youtube.com/@vkvvpandit" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-chip youtube-chip"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>YouTube: VKVV PANDIT</span>
            </a>

            <a 
              href="https://instagram.com/vkvv-pandit19" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-chip instagram-chip"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Instagram: @vkvv-pandit19</span>
            </a>

            <a 
              href="https://facebook.com/vkvv-pandit" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-chip facebook-chip"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook: vkvv-pandit</span>
            </a>
          </div>
        </motion.div>

      </div>

      <style>{`
        .sacred-contact-suite {
          position: relative;
          background: radial-gradient(circle at 50% 30%, #201007 0%, #150A05 70%, #0D0603 100%);
          padding: 5.5rem 0 5rem;
          color: #FAF4EB;
          border-top: 1px solid rgba(217, 119, 6, 0.3);
          border-bottom: 1px solid rgba(217, 119, 6, 0.2);
          overflow: hidden;
        }
        .contact-suite-glow {
          position: absolute;
          top: 20%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.15) 0%, transparent 70%);
          filter: blur(140px);
          pointer-events: none;
        }

        .contact-suite-header {
          text-align: center;
          max-width: 820px;
          margin: 0 auto 3.5rem;
        }
        .live-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(37, 211, 102, 0.1);
          border: 1px solid rgba(37, 211, 102, 0.35);
          color: #25D366;
          font-size: 0.82rem;
          font-weight: 700;
          padding: 0.35rem 1rem;
          border-radius: 50px;
          margin-bottom: 1.1rem;
        }
        .live-pulse-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #25D366;
          box-shadow: 0 0 10px #25D366;
          animation: pulseGreen 1.8s infinite;
        }
        @keyframes pulseGreen {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }

        .sanskrit-blessing-quote {
          font-family: var(--font-devanagari, serif);
          color: #F59E0B;
          font-size: 1.05rem;
          font-style: italic;
          margin-bottom: 0.75rem;
        }
        .suite-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(2rem, 3.2vw, 2.7rem);
          color: #FFFDF5;
          margin-bottom: 0.65rem;
          line-height: 1.25;
        }
        .suite-motto {
          color: #FEF3C7;
          font-size: 0.96rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          margin: 0;
        }

        /* Grid */
        .contact-suite-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
          gap: 1.75rem;
          margin-bottom: 3.5rem;
        }

        .contact-suite-card {
          background: rgba(26, 14, 8, 0.85);
          border: 1px solid rgba(217, 119, 6, 0.25);
          border-radius: 22px;
          padding: 2rem 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          backdrop-filter: blur(12px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .contact-suite-card:hover {
          transform: translateY(-5px);
          border-color: #F59E0B;
          box-shadow: 0 18px 40px rgba(217, 119, 6, 0.2);
        }
        .primary-contact-card {
          border-color: rgba(217, 119, 6, 0.5);
          background: linear-gradient(180deg, rgba(38, 20, 10, 0.95) 0%, rgba(22, 11, 6, 0.95) 100%);
        }

        .card-icon-halo {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.1rem;
        }
        .whatsapp-halo {
          background: rgba(37, 211, 102, 0.15);
          color: #25D366;
          border: 1px solid rgba(37, 211, 102, 0.35);
        }
        .phone-halo {
          background: rgba(217, 119, 6, 0.15);
          color: #F59E0B;
          border: 1px solid rgba(217, 119, 6, 0.35);
        }
        .email-halo {
          background: rgba(59, 130, 246, 0.15);
          color: #60A5FA;
          border: 1px solid rgba(59, 130, 246, 0.35);
        }

        .contact-role-tag {
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #D97706;
          margin-bottom: 0.4rem;
        }
        .contact-number-display {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: 1.45rem;
          color: #FFFDF5;
          margin-bottom: 0.65rem;
          letter-spacing: 0.5px;
        }
        .email-text {
          font-size: 1.15rem;
        }

        .contact-card-desc {
          color: #D1C7BD;
          font-size: 0.88rem;
          line-height: 1.55;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }

        .card-action-btns {
          display: flex;
          gap: 0.75rem;
          width: 100%;
        }
        .suite-btn-whatsapp {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          background: #25D366;
          color: #FFFFFF;
          font-size: 0.86rem;
          font-weight: 700;
          padding: 0.75rem 1rem;
          border-radius: 50px;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .suite-btn-whatsapp:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(37, 211, 102, 0.4);
        }
        .suite-btn-call {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          background: rgba(217, 119, 6, 0.15);
          border: 1px solid #D97706;
          color: #F59E0B;
          font-size: 0.86rem;
          font-weight: 700;
          padding: 0.75rem 1rem;
          border-radius: 50px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .suite-btn-call:hover {
          background: #D97706;
          color: #180D07;
          transform: translateY(-2px);
        }
        .suite-btn-email {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          background: rgba(59, 130, 246, 0.15);
          border: 1px solid #3B82F6;
          color: #93C5FD;
          font-size: 0.86rem;
          font-weight: 700;
          padding: 0.75rem 1rem;
          border-radius: 50px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .suite-btn-email:hover {
          background: #3B82F6;
          color: #FFFFFF;
          transform: translateY(-2px);
        }
        .full-width {
          width: 100%;
        }

        /* Social Channels */
        .social-channels-bar {
          background: rgba(20, 10, 5, 0.9);
          border: 1px solid rgba(217, 119, 6, 0.25);
          border-radius: 20px;
          padding: 1.25rem 1.8rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.2rem;
        }
        .social-bar-label {
          font-size: 0.9rem;
          color: #FEF3C7;
          font-weight: 600;
        }
        .social-pill-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }
        .social-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1.1rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .youtube-chip {
          background: rgba(255, 0, 0, 0.12);
          border: 1px solid rgba(255, 0, 0, 0.35);
          color: #FF6B6B;
        }
        .youtube-chip:hover {
          background: #FF0000;
          color: #FFFFFF;
          transform: translateY(-2px);
        }
        .instagram-chip {
          background: rgba(225, 48, 108, 0.12);
          border: 1px solid rgba(225, 48, 108, 0.35);
          color: #FF85A2;
        }
        .instagram-chip:hover {
          background: #E1306C;
          color: #FFFFFF;
          transform: translateY(-2px);
        }
        .facebook-chip {
          background: rgba(24, 119, 242, 0.12);
          border: 1px solid rgba(24, 119, 242, 0.35);
          color: #70B4FF;
        }
        .facebook-chip:hover {
          background: #1877F2;
          color: #FFFFFF;
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .social-channels-bar {
            flex-direction: column;
            text-align: center;
          }
          .social-pill-group {
            justify-content: center;
          }
        }

        @media (max-width: 640px) {
          .sacred-contact-suite {
            padding: 2.5rem 0 2rem;
          }
          .contact-suite-grid {
            gap: 1.25rem;
            margin-bottom: 2rem;
          }
          .contact-number-display {
            font-size: 1.1rem;
          }
          .email-text {
            font-size: 0.95rem;
          }
          .contact-suite-header {
            margin-bottom: 2rem;
          }
          .social-channels-bar {
            padding: 1rem;
          }
          .social-pill-group {
            gap: 0.5rem;
          }
          .card-action-btns {
            flex-direction: column;
          }
          .suite-btn-whatsapp,
          .suite-btn-call,
          .suite-btn-email {
            flex: none;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
