import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, ShieldCheck, Phone } from 'lucide-react';
import { MarigoldDivider } from './Motifs';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onOpenAdmin }) {
  const currentYear = new Date().getFullYear();
  const { content } = useLanguage();
  const navText = content.common.nav;

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <MarigoldDivider className="mb-8" />
          
          <div className="footer-grid">
            {/* Brand Information */}
            <div className="footer-brand-sec">
              <Link to="/" className="footer-logo">
                <img 
                  src="/vkvv-logo.png" 
                  alt="VKVV Pandits Logo" 
                  style={{ height: '58px', objectFit: 'contain', filter: 'drop-shadow(0 2px 10px rgba(212, 175, 55, 0.4))' }} 
                />
              </Link>
              <p className="footer-tagline">
                "Preserving authentic Vedic ritual Vidhi for NRI Hindu families worldwide. Perform sacred ceremonies at home with real live pandit guidance."
              </p>
              <div className="footer-meta-trust">
                <ShieldCheck size={18} className="trust-icon" />
                <span>Vedic Authenticity, Patient Guidance &amp; Timezone Flexibility</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer-links-sec">
              <h4>{navText.home ? "Quick Links" : "Sacred Guidance"}</h4>
              <ul>
                <li><Link to="/">{navText.home}</Link></li>
                <li><Link to="/navratri">{navText.navratriFestival || navText.ganeshFestival}</Link></li>
                <li><Link to="/annual-seva" style={{ color: '#F59E0B', fontWeight: 600 }}>✨ {navText.annualSeva || "Annual Vedic Seva"}</Link></li>
                <li><Link to="/birthday">{navText.birthday || "Birthday Puja"}</Link></li>
                <li><Link to="/about">{navText.ourTradition}</Link></li>
                <li><Link to="/samagri">{navText.samagri}</Link></li>
                <li><Link to="/catalog">{navText.milestones}</Link></li>
                <li><Link to="/contact">{navText.speakPandit}</Link></li>
              </ul>
            </div>

            {/* Direct Contact */}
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
                <div className="footer-contact-item" style={{ fontSize: '0.82rem', opacity: 0.85 }}>
                  <span style={{ color: '#D4AF37' }}>Alternate number (if the above is unreachable): +91 94222 11645</span>
                </div>
                <div className="footer-contact-item">
                  <Mail size={16} className="mail-orange" />
                  <span>vkvvpandit@gmail.com</span>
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

          <div className="footer-bottom">
            <div className="footer-bottom-flex">
              <p className="copyright">
                &copy; {currentYear} VKVV Pandits. All rights reserved. •{' '}
                <button onClick={onOpenAdmin} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Admin Console (Shift+A)
                </button>
              </p>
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
            grid-template-columns: 2fr 1fr 1.5fr;
            gap: 4rem;
            margin-bottom: 3.5rem;
          }
          @media (max-width: 992px) {
            .footer-grid {
              grid-template-columns: 1fr 1fr;
              gap: 2.5rem;
            }
          }
          @media (max-width: 768px) {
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
            font-size: 0.95rem;
            line-height: 1.6;
            margin-bottom: 1.5rem;
            font-style: italic;
          }
          .footer-meta-trust {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #D4AF37;
            font-size: 0.85rem;
            font-weight: 500;
          }
          .trust-icon {
            color: #D4AF37;
            flex-shrink: 0;
          }
          .footer-links-sec h4,
          .footer-contact-sec h4 {
            color: #FFFDF5;
            font-size: 1.15rem;
            font-family: var(--font-heading);
            margin-bottom: 1.25rem;
          }
          .footer-links-sec ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
          }
          .footer-links-sec a {
            color: rgba(255, 255, 255, 0.75);
            font-size: 0.92rem;
            transition: color 0.2s;
            text-decoration: none;
          }
          .footer-links-sec a:hover {
            color: #D4AF37;
          }
          .footer-contact-details {
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
          }
          .footer-contact-item {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            color: rgba(255, 255, 255, 0.85);
            font-size: 0.92rem;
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
          .footer-bottom {
            padding-top: 2rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
          .footer-bottom-flex {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 1rem;
          }
          .copyright {
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.85rem;
            margin: 0;
          }
          .trust-badge {
            color: #D4AF37;
            font-size: 0.85rem;
            font-weight: 500;
            margin: 0;
          }
          @media (max-width: 768px) {
            .site-footer {
              padding: 2.5rem 0 calc(2rem + 75px + env(safe-area-inset-bottom, 0px));
            }
            .footer-bottom-flex {
              flex-direction: column;
              text-align: center;
              gap: 0.5rem;
            }
          }
        `}</style>
      </footer>
    </>
  );
}
