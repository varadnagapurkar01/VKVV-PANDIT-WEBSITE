import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, ShieldCheck, Phone, MapPin, Clock, FileText } from 'lucide-react';
import { MarigoldDivider } from './Motifs';
import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';

export default function Footer({ onOpenAdmin }) {
  const currentYear = new Date().getFullYear();
  const { content, language } = useLanguage();
  const { season, offer } = useSeason();
  const lang = language === 'hi' || language === 'mr' ? language : 'en';
  const navText = content.common.nav;

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <MarigoldDivider className="mb-8" />
          
          <div className="footer-grid">
            {/* 1. Brand Information */}
            <div className="footer-brand-sec">
              <Link to="/" className="footer-logo">
                <img 
                  src="/vkvv-logo.png" 
                  alt="VKVV Pandit Logo" 
                  style={{ height: '58px', objectFit: 'contain', filter: 'drop-shadow(0 2px 10px rgba(212, 175, 55, 0.4))' }} 
                />
              </Link>
              <p className="footer-tagline">
                "Preserving authentic Vedic ritual Vidhi for NRI Hindu families worldwide. Perform sacred ceremonies at home with real live pandit guidance."
              </p>
              
              <div style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.72)', lineHeight: '1.5' }}>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                  <MapPin size={15} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    <strong>Registered Sanctum:</strong> 5/26/11 Ajab Nagar, Kranti Chowk, Chhatrapati Sambhaji Nagar, Maharashtra, India
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <Clock size={15} color="#D4AF37" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>Hours:</strong> Daily 7:00 AM – 9:00 PM IST (Video sessions 24/7)
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Sacred Ceremonies */}
            <div className="footer-links-sec">
              <h4>{navText.home ? "Ritual Guidance" : "Sacred Guidance"}</h4>
              <ul>
                <li><Link to="/">{navText.home}</Link></li>
                <li><Link to="/pricing" style={{ color: '#F59E0B', fontWeight: 700 }}>🏷️ {offer.navLabel[lang]}</Link></li>
                <li><Link to="/ganpati">{navText.ganeshFestival || "Ganpati Puja"}</Link></li>
                <li><Link to="/navratri">{navText.navratriFestival || "Navratri Maha Utsav"}</Link></li>
                <li><Link to="/diwali">{navText.diwaliPuja || "Diwali Puja"}</Link></li>
                <li><Link to="/annual-seva" style={{ color: '#F59E0B', fontWeight: 600 }}>✨ {navText.annualSeva || "Annual Vedic Seva"}</Link></li>
                <li><Link to="/birthday">{navText.birthday || "Birthday Puja"}</Link></li>
                <li><Link to="/catalog">{navText.milestones || "Puja Catalog"}</Link></li>
                <li><Link to="/samagri">{navText.samagri || "Samagri Checklist"}</Link></li>
              </ul>
            </div>

            {/* 3. Trust & Compliance */}
            <div className="footer-links-sec">
              <h4>Trust &amp; Transparency</h4>
              <ul>
                <li><Link to="/how-it-works">How It Works (4 Steps)</Link></li>
                <li><Link to="/pricing" style={{ color: '#F59E0B', fontWeight: 600 }}>{season.emoji} Current Offer &amp; Pricing</Link></li>
                <li><Link to="/about">{navText.ourTradition || "About Our Lineage"}</Link></li>
                <li><Link to="/contact">{navText.speakPandit || "Contact Us"}</Link></li>
                <li><Link to="/terms">Terms &amp; Conditions</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/refund-policy">Refund &amp; Cancellation</Link></li>
              </ul>
            </div>

            {/* 4. Direct Contact */}
            <div className="footer-contact-sec">
              <h4>Direct Pandit Contact</h4>
              <p className="footer-contact-desc" style={{ color: '#F59E0B', fontWeight: 600, fontSize: '0.85rem' }}>
                🙏 Perform Hindu Rituals Online | Authentic | Live Participation
              </p>
              <div className="footer-contact-details">
                <a 
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20speak%20with%20a%20family%20pandit%20about%20our%20upcoming%20ritual." 
                  className="footer-contact-item" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} className="whatsapp-green" />
                  <span>Primary / WhatsApp: +91 8600671512</span>
                </a>
                <a 
                  href="tel:+918600671512" 
                  className="footer-contact-item"
                >
                  <Phone size={16} style={{ color: '#25D366' }} />
                  <span>Call: +91 8600671512</span>
                </a>
                <div className="footer-contact-item" style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                  <span style={{ color: '#D4AF37' }}>Alternate: +91 94222 11645</span>
                </div>
                <div className="footer-contact-item">
                  <Mail size={16} className="mail-orange" />
                  <span>vkvvpandit@gmail.com</span>
                </div>
                <div className="footer-contact-item" style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                  <Mail size={14} style={{ color: '#D4AF37' }} />
                  <span>varadnagapurkar01@gmail.com</span>
                </div>
                
                {/* Social Quick Connect */}
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <a href="https://youtube.com/@vkvvpandit" target="_blank" rel="noopener noreferrer" style={{ color: '#FF4D4D', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <span>▶ YouTube</span>
                  </a>
                  <a href="https://instagram.com/vkvv-pandit19" target="_blank" rel="noopener noreferrer" style={{ color: '#FF5E8E', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <span>📸 Instagram</span>
                  </a>
                  <a href="https://facebook.com/vkvv-pandit" target="_blank" rel="noopener noreferrer" style={{ color: '#5B9BFF', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                    <span>📘 Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── MANDATORY COMPLIANCE DISCLAIMER BANNER ── */}
          <div className="footer-compliance-banner">
            <p>
              <strong>Disclaimer:</strong> Our sessions provide ritual guidance and education based on tradition. We do not guarantee any specific outcomes.
            </p>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-flex">
              <p className="copyright">
                &copy; {currentYear} Varad Nagapurkar (trading as VKVV Pandit). All rights reserved.
              </p>
              
              <div className="footer-legal-links">
                <Link to="/terms">Terms</Link>
                <span>•</span>
                <Link to="/privacy">Privacy Policy</Link>
                <span>•</span>
                <Link to="/refund-policy">Refund Policy</Link>
                <span>•</span>
                <Link to="/pricing">Pricing</Link>
                <span>•</span>
                <Link to="/how-it-works">How It Works</Link>
              </div>

              <p className="trust-badge">Serving Families in USA, UK, Canada, Australia &amp; Worldwide</p>
            </div>
          </div>
        </div>

        <style>{`
          .site-footer {
            background: linear-gradient(180deg, #2A0E08 0%, #1A0B07 100%);
            color: #FAF4EB;
            padding: 4.5rem 0 2rem;
            border-top: 1px solid var(--accent-gold-border);
          }
          .footer-grid {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1fr 1.3fr;
            gap: 2.5rem;
            margin-bottom: 2.5rem;
          }
          @media (max-width: 1024px) {
            .footer-grid {
              grid-template-columns: 1fr 1fr;
              gap: 2.5rem;
            }
          }
          @media (max-width: 640px) {
            .footer-grid {
              grid-template-columns: 1fr;
              gap: 2.5rem;
            }
          }
          .footer-logo {
            display: inline-block;
            margin-bottom: 1rem;
          }
          .footer-tagline {
            color: rgba(255, 255, 255, 0.75);
            font-size: 0.92rem;
            line-height: 1.6;
            margin-bottom: 0.75rem;
            font-style: italic;
          }
          .footer-links-sec h4,
          .footer-contact-sec h4 {
            color: #FFFDF5;
            font-size: 1.05rem;
            font-family: var(--font-heading);
            margin-bottom: 1.15rem;
          }
          .footer-links-sec ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.55rem;
          }
          .footer-links-sec a {
            color: rgba(255, 255, 255, 0.75);
            font-size: 0.88rem;
            transition: color 0.2s;
            text-decoration: none;
          }
          .footer-links-sec a:hover {
            color: #D4AF37;
          }
          .footer-contact-details {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .footer-contact-item {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            color: rgba(255, 255, 255, 0.85);
            font-size: 0.88rem;
            text-decoration: none;
          }
          .footer-contact-item:hover {
            color: #FFFDF5;
          }
          .whatsapp-green {
            color: #25D366;
          }
          .mail-orange {
            color: #EA580C;
          }
          .footer-compliance-banner {
            background: rgba(212, 175, 55, 0.08);
            border: 1px solid rgba(212, 175, 55, 0.25);
            border-radius: 12px;
            padding: 1rem 1.5rem;
            margin-bottom: 2rem;
            text-align: center;
          }
          .footer-compliance-banner p {
            margin: 0;
            color: rgba(255, 255, 255, 0.85);
            font-size: 0.85rem;
            line-height: 1.55;
          }
          .footer-compliance-banner strong {
            color: #F59E0B;
          }
          .footer-bottom {
            padding-top: 1.75rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
          .footer-bottom-flex {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
          }
          .footer-legal-links {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            flex-wrap: wrap;
          }
          .footer-legal-links a {
            color: rgba(255, 255, 255, 0.7);
            font-size: 0.82rem;
            text-decoration: none;
            transition: color 0.2s;
          }
          .footer-legal-links a:hover {
            color: #D4AF37;
          }
          .footer-legal-links span {
            color: rgba(255, 255, 255, 0.3);
            font-size: 0.75rem;
          }
          .copyright {
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.82rem;
            margin: 0;
          }
          .trust-badge {
            color: #D4AF37;
            font-size: 0.82rem;
            font-weight: 500;
            margin: 0;
          }
          @media (max-width: 768px) {
            .site-footer {
              padding: 2.5rem 0 calc(2rem + 85px + env(safe-area-inset-bottom, 0px));
            }
            .footer-bottom-flex {
              flex-direction: column;
              text-align: center;
              gap: 0.75rem;
            }
          }
        `}</style>
      </footer>
    </>
  );
}
