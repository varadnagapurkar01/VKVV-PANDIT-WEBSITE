import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Sparkles, MessageSquare, Clock, Globe, HeartHandshake } from 'lucide-react';
import { MarigoldDivider } from '../components/Motifs';
import { usePricing } from '../context/PricingContext';
import { useLanguage } from '../context/LanguageContext';
import { trackWhatsAppClick } from '../services/analytics';

export default function Pricing() {
  const { country, countryData, isIndia } = usePricing();
  const { language } = useLanguage();

  const pricingTitles = {
    en: 'One live video-guided session, guided by VKVV Pandit',
    mr: 'VKVV पंडित यांच्याद्वारे थेट व्हिडिओ मार्गदर्शन',
    hi: 'VKVV पंडित द्वारा लाइव वीडियो मार्गदर्शन'
  };

  const bookingBtnLabels = {
    en: 'Book Live Session on WhatsApp',
    mr: 'WhatsApp वर थेट पूजा बुक करा',
    hi: 'WhatsApp पर लाइव पूजा बुक करें'
  };

  const whatsappMessage = `Namaste VKVV Pandit. I would like to book a live video-guided ritual session for our family (${countryData.name} - ${countryData.displayPrice}).`;
  const whatsappUrl = `https://wa.me/918600671512?text=${encodeURIComponent(whatsappMessage)}`;

  const sessionIncludes = [
    'Live 1-on-1 HD Video Guidance (Zoom, Google Meet, or WhatsApp)',
    'Traditional Vedic Gotra & Family Sankalpa with Sanskrit chanting',
    'Localized supermarket prep checklist provided in advance (easy pantry substitutes)',
    'Full step-by-step guidance in English, Hindi, or Marathi',
    'Auspicious Muhurat alignment tailored to your local timezone',
    'Real-time guidance through every step: Dhyan, Avahan, Abhishek, and Aarti',
    'Covers Satyanarayan, Vastu Shanti, Janmotsav, Diwali Lakshmi Puja, or Shanti Paat'
  ];

  return (
    <main className="pricing-page" style={{ background: '#FAF6F0', minHeight: '100vh' }}>
      
      {/* ── HERO ─────────────────────────────────────────── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{ 
          padding: '4.5rem 1rem 3.5rem', 
          textAlign: 'center',
          color: '#FFFDF5',
          borderBottom: '1px solid var(--accent-gold-border)',
          position: 'relative',
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '820px', margin: '0 auto' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(212,175,55,0.18)', 
              border: '1px solid rgba(212,175,55,0.4)', 
              color: '#F59E0B', 
              padding: '0.4rem 1.2rem', 
              borderRadius: '50px', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              marginBottom: '1.25rem' 
            }}
          >
            <Sparkles size={16} />
            <span>Transparent & Honest Dakshina</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontFamily: 'var(--font-heading)', marginBottom: '1rem', color: '#FFFDF5' }}>
            Transparent Ritual Guidance Fees
          </h1>
          
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.08rem', lineHeight: '1.7', marginBottom: '2rem' }}>
            Clear, honest pricing for Hindu families worldwide. Every session includes personalized 1-on-1 live video guidance, authentic Gotra chanting, and pantry-friendly preparation lists.
          </p>
        </div>
      </section>

      {/* ── MAIN OFFERING CARD (WARM, NO COMPARISON TABLE) ── */}
      <section className="section-padding" style={{ padding: '4rem 1rem' }}>
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          
          <div 
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '2px solid #D4AF37',
              boxShadow: '0 16px 45px rgba(212,175,55,0.18)',
              padding: 'clamp(1.25rem, 4vw, 3.5rem)',
              position: 'relative',
              boxSizing: 'border-box'
            }}
          >
            {/* Top pill */}
            <div 
              style={{ 
                display: 'inline-block',
                background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)', 
                color: '#2A0E08', 
                fontSize: '0.78rem', 
                fontWeight: '800', 
                padding: '0.35rem 1.15rem', 
                borderRadius: '50px', 
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '1.25rem'
              }}
            >
              Live 1-on-1 Vedic Guidance
            </div>

            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.75rem', lineHeight: '1.3', wordBreak: 'break-word' }}>
              {pricingTitles[language] || pricingTitles.en}
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: '1.65', margin: '0 0 2rem' }}>
              Personalized ceremony conducted live for your family milestone, festival, or sankalp with authentic Sanskrit recitations, Gotra invocation, and step-by-step guidance.
            </p>

            {/* Price Box */}
            <div 
              style={{ 
                background: 'linear-gradient(135deg, #FAF6F0 0%, #F5EDE0 100%)',
                border: '1px solid rgba(212,175,55,0.4)',
                borderRadius: '16px',
                padding: 'clamp(1rem, 3vw, 2rem)',
                margin: '0 0 2.25rem',
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                boxSizing: 'border-box'
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', color: '#7A5B0B', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  Dakshina ({countryData.name})
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  <span className="price-detect-lock" style={{ fontSize: 'clamp(2.5rem, 6vw, 3.4rem)', fontWeight: '800', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
                    {countryData.displayPrice}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
                    / session
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#6B4C2A', marginTop: '0.35rem' }}>
                  Complete family session · Typical duration: 60 - 90 mins
                </div>
              </div>
            </div>

            {/* Inclusions */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#2A0E08', marginBottom: '1.1rem', fontFamily: 'var(--font-heading)' }}>
                What is included in your live session:
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {sessionIncludes.map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.95rem', color: '#374151', lineHeight: '1.5' }}>
                    <Check size={18} color="#059669" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
              style={{ 
                width: '100%', 
                justifyContent: 'center', 
                padding: '1rem 1.5rem', 
                textAlign: 'center', 
                textDecoration: 'none',
                fontSize: '1.05rem',
                fontWeight: '800',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem'
              }}
              onClick={() => {
                trackWhatsAppClick({
                  link_url: whatsappUrl,
                  link_text: `Book Session (${countryData.name} ${countryData.displayPrice})`,
                  button_location: 'pricing_page_main_card'
                });
              }}
            >
              <MessageSquare size={20} />
              <span>{bookingBtnLabels[language] || bookingBtnLabels.en}</span>
            </a>

            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: '#8C7A5A', marginTop: '1rem', marginBottom: 0 }}>
              Direct connection via WhatsApp (+91 8600671512) · We confirm your Muhurat and share the altar prep list immediately.
            </p>
          </div>

          {/* ── 3 WARM TRUST PILLARS ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
            <div style={{ background: '#FFFFFF', padding: '1.6rem', borderRadius: '16px', border: '1px solid rgba(212,175,55,0.25)' }}>
              <Globe size={24} color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
              <h4 style={{ margin: '0 0 0.4rem', color: '#2A0E08', fontSize: '1rem', fontWeight: '700' }}>Global Timezone Alignment</h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                Convenient scheduling around your family's calendar in USA, UK, Canada, Australia, UAE, Singapore & Europe.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.6rem', borderRadius: '16px', border: '1px solid rgba(212,175,55,0.25)' }}>
              <HeartHandshake size={24} color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
              <h4 style={{ margin: '0 0 0.4rem', color: '#2A0E08', fontSize: '1rem', fontWeight: '700' }}>Zero Samagri Stress</h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                We provide practical supermarket substitutes readily found in local grocery stores anywhere in the world.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.6rem', borderRadius: '16px', border: '1px solid rgba(212,175,55,0.25)' }}>
              <Clock size={24} color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
              <h4 style={{ margin: '0 0 0.4rem', color: '#2A0E08', fontSize: '1rem', fontWeight: '700' }}>Flexible Rescheduling</h4>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                Flight or meeting changes? Reschedule your ceremony session with 24 hours notice at no extra charge.
              </p>
            </div>
          </div>

          {/* ── SECURITY & COMPLIANCE NOTICE ── */}
          <div style={{ marginTop: '2.5rem', padding: '1.5rem', borderRadius: '16px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ShieldCheck size={26} color="#D4AF37" style={{ flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#5C3D1A', lineHeight: '1.55' }}>
              <strong>Payment Transparency:</strong> Session bookings are secured upon full advance payment; payments are processed by a third-party PCI-DSS compliant payment processor; we do not store card details on our servers.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
