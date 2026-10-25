import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, ShieldCheck, HeartHandshake, Globe2, Sparkles, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';
import FeaturedAnnualSeva from '../components/FeaturedAnnualSeva';
import AboutUsHeritage from '../components/AboutUsHeritage';
import SacredContactSuite from '../components/SacredContactSuite';
import PujaTimeConverter from '../components/PujaTimeConverter';

import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function Home({ onOpenGuide }) {
  const { content, language } = useLanguage();
  const { countryData } = usePricing();
  const { hero, institutionStory, servicesSection, quickBooking } = content.home;
  const common = content.common;

  const [bookingBarData, setBookingBarData] = useState({
    ritual: quickBooking?.options?.[0] || 'Diwali Lakshmi Pooja & Chopda Pujan',
    location: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [submittedQuickBar, setSubmittedQuickBar] = useState(false);

  const handleQuickBooking = async (e) => {
    e.preventDefault();
    const waUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20${encodeURIComponent(
      bookingBarData.ritual
    )}%20for%20${encodeURIComponent(bookingBarData.location)}%20on%20${bookingBarData.date}%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details.`;

    // Fire events BEFORE redirect with transport_type: 'beacon'
    trackGenerateLead({
      lead_type: 'booking_form_submission',
      form_name: 'home_quick_booking',
      ritual_name: bookingBarData.ritual,
      customer_location: bookingBarData.location,
      transport_type: 'beacon'
    });

    trackWhatsAppClick({
      link_url: waUrl,
      link_text: 'Check Auspicious Muhurat (Quick Booking)',
      button_location: 'home_hero_quick_bar',
      transport_type: 'beacon'
    });

    leadService.addBooking({
      name: 'Quick Bar Visitor',
      ritual: bookingBarData.ritual,
      location: bookingBarData.location,
      notes: `Requested date: ${bookingBarData.date}`
    });
    setSubmittedQuickBar(true);

    // Send Web3Forms email notification (max 4 sec timeout)
    await sendLeadNotification({
      name: 'Quick Bar Visitor',
      phone: 'Provided on WhatsApp',
      country: bookingBarData.location || 'Not Specified',
      ritual: bookingBarData.ritual,
      preferredLanguage: language || 'en',
      dateTime: bookingBarData.date || new Date().toISOString().split('T')[0],
      message: `Preferred date: ${bookingBarData.date} | Location / Timezone: ${bookingBarData.location || 'Not specified'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  const servicesList = servicesSection?.list || [];

  const handleSelectLocation = React.useCallback((locStr) => {
    setBookingBarData(prev => {
      if (prev.location === locStr) return prev;
      return { ...prev, location: locStr };
    });
  }, []);

  return (
    <main className="home-page">

      {/* ── 1. HERO SECTION ───────────────────────────────────────── */}
      <section
        className="bg-maroon-sanctuary home-hero-section"
        style={{
          position: 'relative',
          minHeight: '76vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '4rem 0'
        }}
      >
        {/* Floating Petal Particles */}
        <div className="floating-petal-container">
          <div className="petal-particle" style={{ left: '10%', animationDelay: '0s' }} />
          <div className="petal-particle" style={{ left: '30%', animationDelay: '2.5s' }} />
          <div className="petal-particle" style={{ left: '55%', animationDelay: '4s' }} />
          <div className="petal-particle" style={{ left: '75%', animationDelay: '1.2s' }} />
          <div className="petal-particle" style={{ left: '88%', animationDelay: '3s' }} />
        </div>

        {/* Ambient Glow - Now Animated via CSS/Framer */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: 'absolute', top: '20%', left: '40%', transform: 'translate(-50%, -50%)', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)', pointerEvents: 'none', filter: 'blur(60px)' }} 
        />
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ position: 'absolute', bottom: '-10%', right: '10%', transform: 'translate(50%, 50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(200,75,31,0.15) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(70px)' }} 
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3.5rem', alignItems: 'center' }}>

            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.9rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.25', marginBottom: '1.1rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                {hero.title.includes('—') ? (
                  <>
                    {hero.title.split('—')[0]}<br />
                    <span style={{ background: 'linear-gradient(135deg, #FFFDF5 0%, #D4AF37 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                      — {hero.title.split('—')[1]}
                    </span>
                  </>
                ) : (
                  hero.title
                )}
              </h1>

              <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '540px' }}>
                {hero.subtitle}
              </p>

              <div className="hero-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.25rem' }}>
                <a
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Diwali%20Lakshmi%20Puja%20with%20live%20guidance."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  onClick={() => {
                    trackWhatsAppClick({
                      link_url: 'https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Diwali%20Lakshmi%20Puja%20with%20live%20guidance.',
                      link_text: hero.ctaWhatsApp || 'Book Diwali Lakshmi Puja on WhatsApp',
                      button_location: 'home_hero_cta',
                      transport_type: 'beacon'
                    });
                  }}
                >
                  <MessageSquare size={18} />
                  <span>{hero.ctaWhatsApp}</span>
                </a>
                <button onClick={onOpenGuide} className="btn-outline-gold">
                  <Sparkles size={16} style={{ color: '#D4AF37' }} />
                  <span>{common.nav.askAI}</span>
                </button>
              </div>

              {/* Quick Discovery Links: How It Works & Pricing */}
              <div className="hero-discovery-row">
                <Link to="/how-it-works" className="hero-discovery-btn">
                  <span>📖 {language === 'mr' ? 'थेट पूजा कशी चालते' : language === 'hi' ? 'लाइव पूजा कैसे कार्य करती है' : 'How Live Video Puja Works'}</span>
                  <ArrowRight size={14} style={{ color: '#D4AF37', flexShrink: 0 }} />
                </Link>
                <Link to="/pricing" className="hero-discovery-btn">
                  <span>🏷️ {language === 'mr' ? 'पारदर्शक दक्षिणा शुल्क' : language === 'hi' ? 'पारदर्शी दक्षिणा शुल्क' : 'Transparent Pricing'} (<span className="price-detect-lock">{countryData.displayPrice}</span>)</span>
                  <ArrowRight size={14} style={{ color: '#D4AF37', flexShrink: 0 }} />
                </Link>
              </div>

              <div className="hero-trust-bar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', paddingTop: '1.5rem', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '50px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <Globe2 size={15} color="#D4AF37" /><span>USA · UK · Canada · AUS</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '50px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <ShieldCheck size={15} color="#D4AF37" /><span>Authentic Sanskrit Vidhi</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '50px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <HeartHandshake size={15} color="#D4AF37" /><span>Zero Samagri Stress</span>
                </div>
              </div>
            </motion.div>

            {/* Right — Quick Booking Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="home-quick-booking-card" style={{ padding: 'clamp(1.25rem, 3.5vw, 2rem)', background: 'rgba(42,14,8,0.92)', border: '1.5px solid var(--accent-gold-border)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', borderRadius: '20px', backdropFilter: 'blur(12px)', boxSizing: 'border-box', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
                  <h3 style={{ color: '#FFFDF5', fontSize: '1.15rem', fontFamily: 'var(--font-heading)', margin: 0 }}>{quickBooking?.title || "Consult on Muhurat & Puja"}</h3>
                  <span style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', fontSize: '0.72rem', fontWeight: '700', padding: '0.2rem 0.55rem', borderRadius: '4px' }}>{quickBooking?.badge || "Live Guided"}</span>
                </div>

                {/* Warm Country Pricing Indicator */}
                <div 
                  style={{ 
                    background: 'rgba(212,175,55,0.12)', 
                    border: '1px solid rgba(212,175,55,0.3)', 
                    borderRadius: '12px', 
                    padding: '0.75rem 0.95rem', 
                    marginBottom: '1.1rem' 
                  }}
                >
                  <div style={{ fontSize: '0.78rem', color: '#FCD34D', fontWeight: '700', marginBottom: '0.25rem' }}>
                    {language === 'mr' ? 'VKVV पंडित यांच्याद्वारे थेट व्हिडिओ मार्गदर्शन' : language === 'hi' ? 'VKVV पंडित द्वारा लाइव वीडियो मार्गदर्शन' : 'One live video-guided session, guided by VKVV Pandit'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="price-detect-lock" style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFFDF5', fontFamily: 'var(--font-heading)' }}>
                      {countryData.displayPrice}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>
                      / session ({countryData.name})
                    </span>
                  </div>
                </div>

                <form onSubmit={handleQuickBooking} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', boxSizing: 'border-box' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '600', color: '#D4AF37', marginBottom: '0.35rem' }}>{quickBooking?.ceremonyLabel || "Ceremony"}</label>
                    <select
                      value={bookingBarData.ritual}
                      onChange={e => setBookingBarData({ ...bookingBarData, ritual: e.target.value })}
                      className="booking-native-input"
                    >
                      {(quickBooking?.options || [
                        "Navratri Ghatasthapana & Daily Puja",
                        "5-10 Min Live Sankalp + Durga Saptashati Path",
                        "Nav Chandi Pooja & Maha Yagna",
                        "Griha Pravesh & Vastu Shanti",
                        "Shri Satyanarayan Puja & Katha",
                        "Shri Rudrabhishek Puja"
                      ]).map((opt, i) => (
                        <option key={i} value={opt} style={{ background: '#2A0E08' }}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="booking-form-row">
                    <div className="booking-field-col">
                      <label className="booking-field-label">
                        {quickBooking?.locationLabel || "Country / Timezone"}{' '}
                        <span style={{ opacity: 0.55, fontWeight: 400, fontSize: '0.72rem' }}>(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={bookingBarData.location}
                        onChange={e => setBookingBarData({ ...bookingBarData, location: e.target.value })}
                        placeholder="e.g. USA (EST)"
                        className="booking-native-input"
                      />
                    </div>
                    <div className="booking-field-col">
                      <label className="booking-field-label">{quickBooking?.dateLabel || "Date"}</label>
                      <input
                        type="date"
                        value={bookingBarData.date}
                        onChange={e => setBookingBarData({ ...bookingBarData, date: e.target.value })}
                        className="booking-native-input booking-date-input"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-saffron-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.25rem', minHeight: '48px' }}>
                    <Calendar size={16} />
                    <span>{quickBooking?.submitBtn || "Check Auspicious Muhurat"}</span>
                  </button>
                </form>

                {submittedQuickBar && (
                  <div style={{ marginTop: '0.85rem', padding: '0.65rem', background: 'rgba(37,211,102,0.15)', border: '1px solid #25D366', borderRadius: '8px', color: '#25D366', fontSize: '0.82rem', textAlign: 'center' }}>
                    {quickBooking?.successMsg || "✔ Opening WhatsApp with Acharya ji..."}
                  </div>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 1.5. PUJA TIME ZONE CONVERTER (GLOBAL ALIGNMENT) ── */}
      <PujaTimeConverter 
        ritualName="Diwali Lakshmi Pooja & Chopda Pujan"
        onSelectLocation={handleSelectLocation}
      />

      {/* ── 2. VEDIC PURITY MEETS MODERN CONVENIENCE (FAMILY STORY) ─ */}
      <section className="section-spacious bg-sacred-pattern" style={{ borderBottom: '1px solid var(--border-gold)' }}>
        <div className="container">
          <div className="home-story-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center' }}>

            {/* Photo — Feature Presentation & Natural Aspect Ratio */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {/* Ambient Golden Glow Halo */}
              <div 
                style={{ 
                  position: 'absolute', 
                  inset: '-10px', 
                  background: 'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, rgba(180, 83, 9, 0.03) 70%, transparent 100%)', 
                  filter: 'blur(35px)', 
                  zIndex: 0,
                  pointerEvents: 'none'
                }} 
              />

              {/* Master Photographic Frame */}
              <div 
                className="home-story-photo-frame"
                style={{ 
                  position: 'relative',
                  zIndex: 1,
                  width: '100%',
                  minHeight: '480px',
                  maxHeight: '520px',
                  background: 'linear-gradient(145deg, #1C0F08 0%, #120A05 100%)',
                  borderRadius: '24px', 
                  padding: '0.85rem', 
                  border: '1.5px solid rgba(212, 175, 55, 0.35)',
                  boxShadow: '0 24px 55px rgba(28, 15, 8, 0.22), 0 0 30px rgba(212, 175, 55, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}
              >
                <img
                  src="/Photos/Own self/photo_2026-08-03_05-51-59.jpg"
                  alt="VKVV Pandit performing authentic Vedic ritual"
                  style={{
                    width: '100%',
                    height: '100%',
                    maxHeight: '495px',
                    objectFit: 'contain',
                    borderRadius: '18px',
                    display: 'block',
                    transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />

                {/* Integrated Trust Lineage Overlay Badge */}
                <div 
                  style={{ 
                    position: 'absolute', 
                    bottom: '1.1rem', 
                    right: '1.1rem', 
                    background: 'rgba(22, 11, 6, 0.92)', 
                    color: '#FAF6F0', 
                    border: '1px solid rgba(212, 175, 55, 0.45)', 
                    borderRadius: '14px', 
                    padding: '0.75rem 1.2rem', 
                    boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <div style={{ fontSize: '1.35rem', fontWeight: '800', color: '#F59E0B', fontFamily: 'var(--font-heading)', lineHeight: 1.1 }}>
                    {institutionStory?.experienceBadge?.years || "20+ Years"}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#D1C7BD', letterSpacing: '0.02em', fontWeight: 500 }}>
                    {institutionStory?.experienceBadge?.label || "Hereditary Pandit Lineage"}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-gold-light)', color: '#7A5B0B', padding: '0.35rem 0.9rem', borderRadius: '50px', fontSize: '0.82rem', fontWeight: '700', marginBottom: '1rem' }}>
                <HeartHandshake size={15} color="#D4AF37" />
                <span>{institutionStory.badge || institutionStory.subtitle}</span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', color: 'var(--secondary)', marginBottom: '1rem', fontFamily: 'var(--font-heading)', lineHeight: '1.3' }}>
                {institutionStory.title}
              </h2>

              {institutionStory.para1 ? (
                <>
                  <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '0.75rem' }}>
                    {institutionStory.para1}
                  </p>
                  <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '1.1rem' }}>
                    {institutionStory.para2}
                  </p>
                </>
              ) : (
                <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '1.25rem' }}>
                  {institutionStory.content}
                </p>
              )}

              {institutionStory.validityQuote && (
                <div style={{
                  margin: '1.1rem 0 1.5rem',
                  padding: '1rem 1.25rem',
                  background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.12) 0%, rgba(180, 83, 9, 0.05) 100%)',
                  borderLeft: '4px solid #D4AF37',
                  borderRadius: '0 12px 12px 0',
                  color: '#2A0E08',
                  fontStyle: 'italic',
                  fontSize: '0.96rem',
                  lineHeight: '1.65',
                  fontWeight: '500'
                }}>
                  "{institutionStory.validityQuote}"
                </div>
              )}

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.75rem', padding: 0 }}>
                {(institutionStory?.bullets || [
                  { title: '1-on-1 Personalized Guidance', desc: 'Pandit leads every family member through Sankalp & mantras step-by-step' },
                  { title: 'Zero Samagri Stress', desc: 'Grocery substitute lists provided days before the ceremony' },
                  { title: 'Gotra & Varna Vidhi', desc: 'Ceremonies conducted per your ancestral lineage' }
                ]).map((bullet, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={18} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span><strong>{bullet.title}:</strong> {bullet.desc}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20consult%20about%20booking%20an%20authentic%20Vedic%20puja."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  onClick={() => {
                    trackWhatsAppClick({
                      link_url: 'https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20consult%20about%20booking%20an%20authentic%20Vedic%20puja.',
                      link_text: institutionStory.ctaWhatsApp || 'Book on WhatsApp',
                      button_location: 'home_trust_section',
                      transport_type: 'beacon'
                    });
                  }}
                >
                  <MessageSquare size={17} />
                  <span>{institutionStory.ctaWhatsApp || 'Book on WhatsApp'}</span>
                </a>

                {institutionStory.ctaAbout && (
                  <Link to="/about" className="btn-outline-gold" style={{ color: 'var(--secondary)', borderColor: 'rgba(212,175,55,0.5)', background: 'transparent' }}>
                    <span>{institutionStory.ctaAbout}</span>
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 3.5. FEATURED ANNUAL VEDIC SEVA SECTION ───────────────── */}
      <FeaturedAnnualSeva />

      {/* ── 4. OUR SERVICES GRID ─────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(180deg, #FDF8EF 0%, #FAF3E0 100%)', borderTop: '1px solid var(--border-gold)', padding: '5.5rem 0' }}>
        <div className="container">

          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.15)', color: '#8B6914', padding: '0.45rem 1.2rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.85rem', border: '1px solid rgba(212,175,55,0.45)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <Sparkles size={14} color="#D4AF37" />
              <span>{servicesSection?.badge || "Our Sacred Services"}</span>
            </div>
            
            <div style={{ fontFamily: 'var(--font-devanagari, serif)', color: '#B45309', fontStyle: 'italic', fontSize: '1.02rem', marginBottom: '0.65rem' }}>
              "{servicesSection?.shloka || "शुभं करोति कल्याणम् आरोग्यं धनसंपदा । शत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते ॥"}"
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.9rem', lineHeight: '1.2', fontWeight: '800' }}>
              {servicesSection?.title || "Pooja & Ritual Services We Perform"}
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#6B4C2A', lineHeight: '1.75', maxWidth: '580px', margin: '0 auto' }}>
              {servicesSection?.subtitle || "Every ritual performed with authentic Sanskrit vidhi. Consult directly on WhatsApp — we guide every step."}
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="services-scroll-track" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.6rem' }}>
            {servicesList.map((service, idx) => (
              <motion.div
                key={idx}
                className="services-scroll-card"
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (idx % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1.5px solid rgba(212,175,55,0.35)',
                  boxShadow: '0 6px 28px rgba(42,14,8,0.07)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 20px 45px rgba(212,175,55,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 28px rgba(42,14,8,0.07)';
                }}
              >
                {/* Image */}
                <img
                  src={service.img}
                  alt={service.name}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />

                {/* Details */}
                <div style={{ padding: '1.25rem 1.2rem 1.3rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0, lineHeight: '1.3' }}>
                    {service.name}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: '#5C3D1A', lineHeight: '1.55', margin: 0 }}>
                    {service.line1}
                  </p>
                  <p style={{ fontSize: '0.78rem', color: '#8C7A5A', lineHeight: '1.5', margin: 0, fontStyle: 'italic' }}>
                    {service.line2}
                  </p>
                  <a
                    href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20${encodeURIComponent(service.name)}%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      padding: '0.65rem 1rem',
                      background: 'linear-gradient(135deg, #25D366 0%, #1aa84f 100%)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '0.84rem',
                      fontWeight: '700',
                      textDecoration: 'none',
                      boxShadow: '0 3px 12px rgba(37,211,102,0.28)',
                      transition: 'opacity 0.2s, transform 0.18s'
                    }}
                    onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'scale(1.02)'; }}
                    onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)'; }}
                  >
                    <MessageSquare size={14} />
                    {servicesSection?.ctaCard || "Consult on WhatsApp"}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 5. ABOUT US & 20+ YEARS HERITAGE SHOWCASE ─────────────── */}
      <AboutUsHeritage />

      {/* ── 6. SACRED CONTACT & CHANNELS SUITE ────────────────────── */}
      <SacredContactSuite />

      <style>{`
        /* ── Hero Discovery Quick Links ── */
        .hero-discovery-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 2rem;
          width: 100%;
        }
        .hero-discovery-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1.15rem;
          min-height: 44px;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: #FFFDF5;
          font-size: 0.84rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
          touch-action: manipulation;
        }
        .hero-discovery-btn:hover {
          background: rgba(212, 175, 55, 0.18);
          border-color: #F59E0B;
          color: #FFFDF5;
          transform: translateY(-1px);
        }

        /* ── Booking Form Grid & Inputs ── */
        .booking-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
          width: 100%;
          box-sizing: border-box;
        }
        .booking-field-col {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .booking-field-label {
          display: block;
          font-size: 0.78rem;
          font-weight: 600;
          color: #D4AF37;
          margin-bottom: 0.35rem;
          word-break: break-word;
        }
        .booking-native-input {
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          min-width: 0;
          min-height: 46px;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 12px;
          color: #FFFDF5;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.3s;
          display: block;
          -webkit-appearance: none;
          appearance: none;
        }
        .booking-native-input:focus {
          border-color: #D4AF37;
          background: rgba(255, 255, 255, 0.09);
        }
        .booking-date-input {
          color-scheme: dark;
        }

        /* ══ HOME PAGE — MOBILE RESPONSIVE OVERRIDES ══ */
        @media (max-width: 768px) {
          .home-hero-section {
            min-height: auto !important;
            padding: 2.5rem 0 !important;
          }
          .home-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .home-story-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .home-story-photo-frame {
            min-height: 260px !important;
            max-height: 340px !important;
          }
          .hero-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .hero-cta-row > a,
          .hero-cta-row > button {
            justify-content: center !important;
            width: 100% !important;
          }
          .hero-discovery-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.65rem !important;
          }
          .hero-discovery-btn {
            width: 100% !important;
            justify-content: space-between !important;
            padding: 0.7rem 1.15rem !important;
          }
          .hero-trust-bar {
            flex-direction: column !important;
            gap: 0.7rem !important;
          }
          .booking-form-row {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
        }

        @media (max-width: 480px) {
          .home-hero-section {
            padding: 1.75rem 0 !important;
          }
          .home-quick-booking-card {
            padding: 1.25rem 1rem !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </main>
  );
}
