import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  ShieldCheck, 
  HeartHandshake, 
  Globe2, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ArrowRight,
  Video,
  Languages,
  ShoppingBag,
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import FeaturedAnnualSeva from '../components/FeaturedAnnualSeva';
import SacredContactSuite from '../components/SacredContactSuite';
import PujaTimeConverter from '../components/PujaTimeConverter';
import LifeEventsQuiz from '../components/LifeEventsQuiz';
import ProcessStrip from '../components/ProcessStrip';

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
  const [showHeritageStory, setShowHeritageStory] = useState(false);

  const handleQuickBooking = async (e) => {
    e.preventDefault();
    const waUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20${encodeURIComponent(
      bookingBarData.ritual
    )}%20for%20${encodeURIComponent(bookingBarData.location)}%20on%20${bookingBarData.date}%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details.`;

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

  const whyVkvv = {
    en: {
      badge: "The VKVV Distinction",
      title: "Why Hindu Families Worldwide Choose Us",
      subtitle: "Vedic authenticity without the hassle.",
      cards: [
        {
          icon: <Video size={24} />,
          title: "1-on-1 Live HD Video",
          desc: "Private personal session with our Pandit guiding your hands in real time."
        },
        {
          icon: <ShoppingBag size={24} />,
          title: "Zero Samagri Stress",
          desc: "Simple grocery substitute lists tailored for USA, UK, Canada & global stores."
        },
        {
          icon: <Languages size={24} />,
          title: "Trilingual Guidance",
          desc: "Clear explanations in English, Hindi, or Marathi so children understand every shloka."
        },
        {
          icon: <Award size={24} />,
          title: "20+ Yrs Gurukul Lineage",
          desc: "Hereditary Pandits trained in exact Sanskrit swara resonance and Gotra Vidhi."
        }
      ]
    },
    hi: {
      badge: "हमारी विशेषता",
      title: "विश्व भर के परिवार हमें क्यों चुनते हैं?",
      subtitle: "पूर्ण वैदिक शुचिता, बिना किसी असुविधा के।",
      cards: [
        {
          icon: <Video size={24} />,
          title: "१-ऑन-१ लाइव वीडियो कॉल",
          desc: "पंडित जी आपके सम्मुख उपस्थित होकर हाथों-हाथ हर विधि संपन्न कराते हैं।"
        },
        {
          icon: <ShoppingBag size={24} />,
          title: "सामग्री का कोई तनाव नहीं",
          desc: "विदेशों में सुपरमार्केट में मिलने वाली सामान्य वस्तुओं के साथ सरल विकल्प।"
        },
        {
          icon: <Languages size={24} />,
          title: "सरल भाषा में भावार्थ",
          desc: "हिन्दी, मराठी या अंग्रेजी में स्पष्ट अर्थ ताकि बच्चे भी परंपरा से जुड़ें।"
        },
        {
          icon: <Award size={24} />,
          title: "२०+ वर्ष गुरुकुल परंपरा",
          desc: "सगोत्र संकल्प और शुद्ध संस्कृत मंत्रोच्चार में प्रशिक्षित पारंपरिक पंडित।"
        }
      ]
    },
    mr: {
      badge: "आमचे वैशिष्ट्य",
      title: "जगभरातील कुटुंबे आमची निवड का करतात?",
      subtitle: "पूर्ण शास्त्रोक्त शुद्धता, कोणताही ताण न घेता.",
      cards: [
        {
          icon: <Video size={24} />,
          title: "थेट १-ऑन-१ व्हिडिओ कॉल",
          desc: "गुरुजी प्रत्यक्ष समोर उपस्थित राहून पूजा विधींचे थेट मार्गदर्शन करतात."
        },
        {
          icon: <ShoppingBag size={24} />,
          title: "साहित्याचा ताण नाही",
          desc: "परदेशातील साध्या किराणा मालामध्ये मिळणाऱ्या पर्यायी साहित्याची सुलभ यादी."
        },
        {
          icon: <Languages size={24} />,
          title: "सोप्या भाषेत स्पष्टीकरण",
          desc: "मराठी, इंग्रजी किंवा हिंदीत विधींचा अर्थ जेणेकरून मुलेही उत्साहाने सहभागी होतील."
        },
        {
          icon: <Award size={24} />,
          title: "२०+ वर्षे गुरुकुल परंपरा",
          desc: "सगोत्र संकल्प आणि शुद्ध संस्कृत मंत्रोच्चारात पारंगत वंशपरंपरागत पंडित."
        }
      ]
    }
  }[language] || {};

  return (
    <main className="home-page">

      {/* ── 1. HERO SECTION ───────────────────────────────────────── */}
      <section
        className="bg-maroon-sanctuary home-hero-section"
        style={{
          position: 'relative',
          minHeight: '74vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '3.5rem 0'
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

        {/* Ambient Glow */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: 'absolute', top: '20%', left: '40%', transform: 'translate(-50%, -50%)', width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)', pointerEvents: 'none', filter: 'blur(60px)' }} 
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3.5rem', alignItems: 'center' }}>

            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.18)', padding: '0.35rem 1rem', borderRadius: '50px', border: '1px solid rgba(245,158,11,0.45)', color: '#FCD34D', fontSize: '0.8rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '0.04em' }}>
                <Sparkles size={14} color="#F59E0B" />
                <span>{hero.badge || "🪔 Auspicious Diwali & Vedic Pujas 2026"}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.9rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.25', marginBottom: '0.85rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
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

              {/* Max 1-2 Short Lines Subtitle */}
              <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.88)', lineHeight: '1.6', marginBottom: '1.5rem', maxWidth: '520px' }}>
                {hero.subtitle}
              </p>

              {/* 3 Prominent Visual Benefit Chips */}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.35rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <Video size={14} color="#F59E0B" />
                  <span>Live 1-on-1 HD Video</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.35rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <ShoppingBag size={14} color="#F59E0B" />
                  <span>Pantry Substitutes</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.35rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <Languages size={14} color="#F59E0B" />
                  <span>EN · हिन्दी · मराठी</span>
                </div>
              </div>

              {/* Hero CTA Row */}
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
                <button type="button" onClick={onOpenGuide} className="btn-outline-gold">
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

              <div className="hero-trust-bar" style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', paddingTop: '1.25rem', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.8rem' }}>
                  <Globe2 size={15} color="#D4AF37" /><span>USA · UK · Canada · AUS</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.8rem' }}>
                  <ShieldCheck size={15} color="#D4AF37" /><span>Authentic Sanskrit Vidhi</span>
                </div>
              </div>
            </motion.div>

            {/* Right — Quick Booking Card */}
            <motion.div 
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="home-quick-booking-card" style={{ padding: 'clamp(1.25rem, 3vw, 1.85rem)', background: 'rgba(42,14,8,0.94)', border: '1.5px solid var(--accent-gold-border)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', borderRadius: '20px', backdropFilter: 'blur(12px)', boxSizing: 'border-box', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
                  <h3 style={{ color: '#FFFDF5', fontSize: '1.12rem', fontFamily: 'var(--font-heading)', margin: 0 }}>{quickBooking?.title || "Consult on Muhurat & Puja"}</h3>
                  <span style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', fontSize: '0.72rem', fontWeight: '700', padding: '0.2rem 0.55rem', borderRadius: '4px' }}>{quickBooking?.badge || "Live Guided"}</span>
                </div>

                {/* Country Pricing Indicator */}
                <div 
                  style={{ 
                    background: 'rgba(212,175,55,0.12)', 
                    border: '1px solid rgba(212,175,55,0.3)', 
                    borderRadius: '12px', 
                    padding: '0.7rem 0.9rem', 
                    marginBottom: '1rem' 
                  }}
                >
                  <div style={{ fontSize: '0.76rem', color: '#FCD34D', fontWeight: '700', marginBottom: '0.2rem' }}>
                    {language === 'mr' ? 'VKVV पंडित यांच्याद्वारे थेट व्हिडिओ मार्गदर्शन' : language === 'hi' ? 'VKVV पंडित द्वारा लाइव वीडियो मार्गदर्शन' : 'One live video-guided session, guided by VKVV Pandit'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <span className="price-detect-lock" style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFFDF5', fontFamily: 'var(--font-heading)' }}>
                      {countryData.displayPrice}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)' }}>
                      / session ({countryData.name})
                    </span>
                  </div>
                </div>

                <form onSubmit={handleQuickBooking} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', width: '100%', boxSizing: 'border-box' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: '700', color: '#D4AF37', marginBottom: '0.3rem' }}>{quickBooking?.ceremonyLabel || "Ceremony"}</label>
                    <select
                      value={bookingBarData.ritual}
                      onChange={e => setBookingBarData({ ...bookingBarData, ritual: e.target.value })}
                      className="booking-native-input"
                    >
                      {(quickBooking?.options || [
                        "Diwali Lakshmi Pooja & Chopda Pujan",
                        "Griha Pravesh & Vastu Shanti",
                        "Shri Satyanarayan Puja & Katha",
                        "Shri Rudrabhishek Puja",
                        "Janmotsav / Birthday Pooja",
                        "Nav Chandi Pooja & Maha Yagna"
                      ]).map((opt, i) => (
                        <option key={i} value={opt} style={{ background: '#2A0E08' }}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="booking-form-row">
                    <div className="booking-field-col">
                      <label className="booking-field-label">
                        {quickBooking?.locationLabel || "Country / Timezone"}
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

                  <button type="submit" className="btn-saffron-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.2rem', minHeight: '48px' }}>
                    <Calendar size={16} />
                    <span>{quickBooking?.submitBtn || "Check Auspicious Muhurat"}</span>
                  </button>
                </form>

                {submittedQuickBar && (
                  <div style={{ marginTop: '0.75rem', padding: '0.55rem', background: 'rgba(37,211,102,0.15)', border: '1px solid #25D366', borderRadius: '8px', color: '#25D366', fontSize: '0.8rem', textAlign: 'center' }}>
                    {quickBooking?.successMsg || "✔ Opening WhatsApp with Acharya ji..."}
                  </div>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. QUICK OCCASION FINDER (MINI QUIZ) ───────────────────── */}
      <LifeEventsQuiz />

      {/* ── 3. VISUAL 4-STEP PROCESS STRIP ─────────────────────────── */}
      <ProcessStrip />

      {/* ── 4. WHY VKVV PANDIT VISUAL GRID ─────────────────────────── */}
      <section style={{ padding: '3.75rem 0', background: '#FAF6F0', borderBottom: '1px solid rgba(212,175,55,0.25)' }}>
        <div className="container" style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 1rem' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <ShieldCheck size={14} color="#D4AF37" />
              <span>{whyVkvv.badge}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', lineHeight: '1.25' }}>
              {whyVkvv.title}
            </h2>
            <p style={{ color: '#6B4C2A', fontSize: '0.98rem', margin: 0 }}>
              {whyVkvv.subtitle}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.25rem' }}>
            {(whyVkvv.cards || []).map((card, idx) => (
              <div 
                key={idx}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(212,175,55,0.3)',
                  padding: '1.5rem 1.25rem',
                  boxShadow: '0 6px 20px rgba(42,14,8,0.05)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(212,175,55,0.14)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  {card.icon}
                </div>
                <h3 style={{ fontSize: '1.08rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.45rem', fontWeight: '800' }}>
                  {card.title}
                </h3>
                <p style={{ color: '#5C4E43', fontSize: '0.86rem', lineHeight: '1.55', margin: 0 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 5. PUJA TIME ZONE CONVERTER (GLOBAL ALIGNMENT) ─────────── */}
      <PujaTimeConverter 
        ritualName="Diwali Lakshmi Pooja & Chopda Pujan"
        onSelectLocation={handleSelectLocation}
      />

      {/* ── 6. REAL PHOTO TRUST & HERITAGE SHOWCASE ─────────────────── */}
      <section style={{ padding: '3.75rem 0', background: '#FFFDF9', borderBottom: '1px solid var(--border-gold)' }}>
        <div className="container" style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 1rem' }}>
          
          <div className="home-story-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
            
            {/* Real Photographic Proof */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div 
                className="home-story-photo-frame"
                style={{ 
                  position: 'relative',
                  width: '100%',
                  minHeight: '340px',
                  maxHeight: '440px',
                  background: 'linear-gradient(145deg, #1C0F08 0%, #120A05 100%)',
                  borderRadius: '22px', 
                  padding: '0.75rem', 
                  border: '1.5px solid rgba(212, 175, 55, 0.35)',
                  boxShadow: '0 20px 45px rgba(28, 15, 8, 0.2)',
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
                    maxHeight: '420px',
                    objectFit: 'contain',
                    borderRadius: '16px',
                    display: 'block'
                  }}
                />

                <div 
                  style={{ 
                    position: 'absolute', 
                    bottom: '1rem', 
                    right: '1rem', 
                    background: 'rgba(22, 11, 6, 0.94)', 
                    color: '#FAF6F0', 
                    border: '1px solid rgba(212, 175, 55, 0.45)', 
                    borderRadius: '12px', 
                    padding: '0.65rem 1rem', 
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#F59E0B', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                    {institutionStory?.experienceBadge?.years || "20+ Years"}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#D1C7BD', fontWeight: 500 }}>
                    {institutionStory?.experienceBadge?.label || "Hereditary Pandit Lineage"}
                  </div>
                </div>
              </div>
            </div>

            {/* Concise Visual Narrative */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'var(--accent-gold-light)', color: '#7A5B0B', padding: '0.35rem 0.9rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.85rem' }}>
                <HeartHandshake size={14} color="#D4AF37" />
                <span>{institutionStory.badge || "Living Vedic Lineage"}</span>
              </div>

              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', color: 'var(--secondary)', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)', lineHeight: '1.25' }}>
                {institutionStory.title}
              </h2>

              <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: '1.65', marginBottom: '1.25rem' }}>
                {institutionStory.para1 || "Guiding Hindu families across India and the globe through life's most sacred milestones with authentic Sanskrit vidhi and heartfelt care."}
              </p>

              {/* 3 Metric Pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
                {(institutionStory?.bullets || [
                  { title: '1-on-1 Personalized Guidance', desc: 'Step-by-step mantra chanting with live feedback' },
                  { title: 'Zero Samagri Stress', desc: 'Supermarket substitutes sent days before the puja' },
                  { title: 'Gotra & Varna Vidhi', desc: 'Ceremonies performed per your ancestral heritage' }
                ]).map((bullet, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={17} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span><strong>{bullet.title}:</strong> {bullet.desc}</span>
                  </div>
                ))}
              </div>

              {/* Collapsible Full Heritage Story (Preserves Complete Text in DOM for SEO) */}
              <div style={{ marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowHeritageStory(!showHeritageStory)}
                  style={{ background: 'none', border: 'none', color: '#B45309', fontWeight: '700', fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer', padding: 0 }}
                >
                  <span>{showHeritageStory ? "Hide In-Depth Story" : "Read Full Family Heritage Story"}</span>
                  {showHeritageStory ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {showHeritageStory && (
                  <div style={{ marginTop: '0.75rem', padding: '1rem', background: '#FAF6F0', borderRadius: '12px', border: '1px solid #EFE5D5', fontSize: '0.88rem', color: '#5C4E43', lineHeight: '1.65' }}>
                    <p style={{ margin: '0 0 0.5rem' }}>{institutionStory.para2}</p>
                    {institutionStory.validityQuote && (
                      <div style={{ fontStyle: 'italic', color: '#92400E', fontWeight: '600' }}>
                        "{institutionStory.validityQuote}"
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20consult%20about%20booking%20an%20authentic%20Vedic%20puja."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  style={{ padding: '0.8rem 1.6rem', fontSize: '0.92rem' }}
                >
                  <MessageSquare size={17} />
                  <span>{institutionStory.ctaWhatsApp || 'Book on WhatsApp'}</span>
                </a>

                {institutionStory.ctaAbout && (
                  <Link to="/about" className="btn-outline-gold" style={{ color: 'var(--secondary)', borderColor: 'rgba(212,175,55,0.5)', background: 'transparent', padding: '0.8rem 1.4rem', fontSize: '0.92rem' }}>
                    <span>{institutionStory.ctaAbout}</span>
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── 7. FEATURED ANNUAL VEDIC SEVA SECTION ─────────────────── */}
      <FeaturedAnnualSeva />

      {/* ── 8. OUR SACRED SERVICES GRID ───────────────────────────── */}
      <section style={{ background: 'linear-gradient(180deg, #FDF8EF 0%, #FAF3E0 100%)', borderTop: '1px solid var(--border-gold)', padding: '4.5rem 0' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>

          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(212,175,55,0.15)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.65rem', border: '1px solid rgba(212,175,55,0.45)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <Sparkles size={14} color="#D4AF37" />
              <span>{servicesSection?.badge || "Our Sacred Services"}</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.8rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.65rem', lineHeight: '1.2', fontWeight: '800' }}>
              {servicesSection?.title || "Pooja & Ritual Services We Perform"}
            </h2>
            <p style={{ fontSize: '0.98rem', color: '#6B4C2A', lineHeight: '1.6', margin: '0 auto' }}>
              {servicesSection?.subtitle || "Every ritual performed with authentic Sanskrit vidhi. Consult directly on WhatsApp — we guide every step."}
            </p>
          </div>

          <div className="services-scroll-track" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1.35rem' }}>
            {servicesList.map((service, idx) => (
              <div
                key={idx}
                className="services-scroll-card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 6px 24px rgba(42,14,8,0.06)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                }}
              >
                <img
                  src={service.img}
                  alt={service.name}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />

                <div style={{ padding: '1.15rem 1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: '800', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem', lineHeight: '1.3' }}>
                      {service.name}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#5C3D1A', lineHeight: '1.5', margin: 0 }}>
                      {service.line1}
                    </p>
                  </div>

                  <a
                    href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20${encodeURIComponent(service.name)}%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      marginTop: '0.65rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      padding: '0.65rem 0.85rem',
                      background: 'linear-gradient(135deg, #25D366 0%, #1aa84f 100%)',
                      color: '#fff',
                      borderRadius: '10px',
                      fontSize: '0.82rem',
                      fontWeight: '700',
                      textDecoration: 'none',
                      boxShadow: '0 3px 10px rgba(37,211,102,0.25)'
                    }}
                  >
                    <MessageSquare size={14} />
                    <span>{servicesSection?.ctaCard || "Consult on WhatsApp"}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 9. SACRED CONTACT SUITE ───────────────────────────────── */}
      <SacredContactSuite />

      <style>{`
        .hero-discovery-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 1.75rem;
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
          font-size: 0.76rem;
          font-weight: 700;
          color: #D4AF37;
          margin-bottom: 0.3rem;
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

        @media (max-width: 768px) {
          .home-hero-section {
            min-height: auto !important;
            padding: 2.25rem 0 !important;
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
            min-height: 250px !important;
            max-height: 320px !important;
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
          .booking-form-row {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>
    </main>
  );
}
