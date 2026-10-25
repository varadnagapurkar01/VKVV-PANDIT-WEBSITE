import React from 'react';
import { MessageSquare, Phone, Mail, CheckCircle2, Globe2, Sparkles, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { MarigoldDivider } from '../components/Motifs';
import SacredContactSuite from '../components/SacredContactSuite';
import PujaTimeConverter from '../components/PujaTimeConverter';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { content } = useLanguage();
  const { title, subtitle, whatsappCard, formCard } = content.contact;
  const [selectedCity, setSelectedCity] = React.useState('');
  const handleSelectCity = React.useCallback((city) => {
    setSelectedCity(prev => prev === city ? prev : city);
  }, []);

  return (
    <main className="contact-page animate-fade">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="contact-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem' }}>
            <Sparkles style={{ width: '16px', height: '16px', color: '#D4AF37' }} />
            <span>Speak with a Pandit</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>
            {title}
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '1.15rem', maxWidth: '640px', lineHeight: '1.6' }}>
            {subtitle}
          </p>
        </div>
      </section>

      {/* ── PUJA TIME ZONE CONVERTER ── */}
      <PujaTimeConverter onSelectLocation={handleSelectCity} />

      {/* ── CONTENT GRID ─────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#FAF6F0' }}>
        <div className="container contact-grid">
          {/* Main Form Column */}
          <div className="sacred-card">
            <span className="badge-sacred" style={{ marginBottom: '0.75rem' }}>Direct Request</span>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--secondary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
              {formCard.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', marginBottom: '1.5rem', lineHeight: '1.55' }}>
              {formCard.description}
            </p>
            <MarigoldDivider className="mb-6" />
            <ContactForm initialTimezone={selectedCity} />
          </div>

          {/* Sidebar Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Direct WhatsApp Card */}
            <div className="sacred-card-dark" style={{ background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', border: '1px solid var(--accent-gold-border)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(37, 211, 102, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#25D366', marginBottom: '1rem' }}>
                <MessageSquare size={26} />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: '#FFFDF5', marginBottom: '0.5rem', fontFamily: 'var(--font-subheading)' }}>
                {whatsappCard.title}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
                {whatsappCard.description}
              </p>
              <div style={{ color: '#D4AF37', fontWeight: '700', fontSize: '1.1rem', marginBottom: '1.25rem' }}>
                WhatsApp: {whatsappCard.phoneDisplay}
              </div>
              <a 
                href={whatsappCard.ctaLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-whatsapp"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <MessageSquare size={18} />
                <span>{whatsappCard.ctaText}</span>
              </a>
            </div>

            {/* Direct Phone & Email info */}
            <div className="sacred-card" style={{ background: '#FFFFFF', border: '1px solid rgba(212,175,55,0.3)' }}>
              <h4 style={{ color: 'var(--secondary)', fontSize: '1.15rem', marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
                Direct Sanctum Contacts
              </h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Phone size={18} color="#D4AF37" />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Primary Pandit Line</div>
                    <a href="tel:+918600671512" style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.95rem' }}>+91 8600671512</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Phone size={15} color="#A8A29E" />
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Alternate number (if the above is unreachable):</div>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.88rem' }}>+91 94222 11645</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Mail size={18} color="#D4AF37" />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Sanctum Email (Primary)</div>
                    <a href="mailto:vkvvpandit@gmail.com" style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.95rem' }}>vkvvpandit@gmail.com</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Mail size={15} color="#A8A29E" />
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Secondary Email</div>
                    <a href="mailto:varadnagapurkar01@gmail.com" style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.88rem' }}>varadnagapurkar01@gmail.com</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Globe2 size={18} color="#D4AF37" />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Global Operations</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>Serving USA, UK, Canada, Australia, UAE &amp; Worldwide</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="#D4AF37" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Registered Operating Office</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.88rem', lineHeight: '1.45' }}>
                      <strong>Varad Nagapurkar (trading as VKVV Pandit)</strong><br />
                      5/26/11 Ajab Nagar, Kranti Chowk, Chhatrapati Sambhaji Nagar, Maharashtra, India
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <Clock size={18} color="#D4AF37" />
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Operating Hours</div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>Daily: 7:00 AM – 9:00 PM IST (Video sessions 24/7)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SACRED CONTACT & SOCIAL TRUST SUITE ─────────────── */}
      <SacredContactSuite />

      <style>{`
        .contact-hero {
          background: linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%);
          padding: 4.5rem 0 3.5rem;
          color: #FFFDF5;
          border-bottom: 1px solid var(--accent-gold-border);
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 3.5rem;
          align-items: start;
        }
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </main>
  );
}
