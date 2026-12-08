import React, { useState, useEffect, useMemo } from 'react';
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
  Home as HomeIcon,
  Award,
  ChevronDown,
  ChevronUp,
  Tag,
  Clock
} from 'lucide-react';
import FeaturedAnnualSeva from '../components/FeaturedAnnualSeva';
import FeaturedGaneshUtsav from '../components/FeaturedGaneshUtsav';
import FeaturedNavratriUtsav from '../components/FeaturedNavratriUtsav';
import SacredContactSuite from '../components/SacredContactSuite';
import PujaTimeConverter from '../components/PujaTimeConverter';
import LifeEventsQuiz from '../components/LifeEventsQuiz';
import ProcessStrip from '../components/ProcessStrip';

import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function Home({ onOpenGuide }) {
  const { content, language } = useLanguage();
  const {
    season,
    offer,
    isOfferActive,
    offerPricing,
    offerCountries,
    offerEligiblePujas,
    offerCountryCode,
    setOfferCountryCode,
    nextFestival,
    isPreviewOverride,
    setPreviewSeason
  } = useSeason();
  const lang = language === 'hi' || language === 'mr' ? language : 'en';

  const { institutionStory, servicesSection, quickBooking } = content.home;
  const common = content.common;

  const seasonHero = season.hero[lang] || season.hero.en;
  const [selectedOfferPujaId, setSelectedOfferPujaId] = useState(
    offerEligiblePujas[0]?.id || 'ganpati-abhishek'
  );
  const selectedOfferPuja =
    offerEligiblePujas.find((p) => p.id === selectedOfferPujaId) || offerEligiblePujas[0];
  const selectedOfferPujaName = selectedOfferPuja?.name?.[lang] || selectedOfferPuja?.name?.en || 'Ganpati Abhishek';

  const [bookingBarData, setBookingBarData] = useState({
    ritual: seasonHero.defaultRitual || quickBooking?.options?.[0] || 'Ganpati Abhishek (New Beginnings)',
    location: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [submittedQuickBar, setSubmittedQuickBar] = useState(false);
  const [showHeritageStory, setShowHeritageStory] = useState(false);

  // Automatically sync quick booking ritual when language or active season changes
  useEffect(() => {
    setBookingBarData(prev => ({
      ...prev,
      ritual: seasonHero.defaultRitual || prev.ritual
    }));
  }, [season.id, lang, seasonHero.defaultRitual]);

  const handleQuickBooking = async (e) => {
    e.preventDefault();
    const offerSuffix = isOfferActive ? ` (First puja 60% off until 31 Dec — ${offerPricing.firstPujaDisplay})` : '';
    const waUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20${encodeURIComponent(
      bookingBarData.ritual
    )}${encodeURIComponent(offerSuffix)}%20for%20${encodeURIComponent(
      bookingBarData.location
    )}%20on%20${bookingBarData.date}%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details.`;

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
      message: `Preferred date: ${bookingBarData.date} | Location / Timezone: ${bookingBarData.location || 'Not specified'} | Season: ${season.id}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  // Prioritize current season's services at the top of the full services catalog
  const sortedServicesList = useMemo(() => {
    const raw = servicesSection?.list || [];
    const prioritySet = new Set(season.priorityServiceImgs || []);
    const prioritized = [];
    const rest = [];
    raw.forEach((item) => {
      if (prioritySet.has(item.img)) {
        prioritized.push({ ...item, isSeasonalPriority: true });
      } else {
        rest.push({ ...item, isSeasonalPriority: false });
      }
    });
    return [...prioritized, ...rest];
  }, [servicesSection, season.priorityServiceImgs]);

  const handleSelectLocation = React.useCallback((locStr) => {
    setBookingBarData(prev => {
      if (prev.location === locStr) return prev;
      return { ...prev, location: locStr };
    });
  }, []);

  const homeLabels = {
    en: {
      chipHome: 'You Perform at Home',
      chipLive: 'Live 1-on-1 Guidance',
      chipLang: 'Marathi · हिन्दी · English',
      offerLabel: 'FIRST-TIME CLIENTS · UNTIL 31 DEC 2026',
      offerTitle: 'First puja 60% off until 31 Dec',
      offerPriceLine: `Regular: ${offerPricing.regularDisplay}, your first puja: ${offerPricing.firstPujaDisplay}`,
      pickPujaLabel: 'Pick any 1 puja:',
      countryLabel: 'Country:',
      claimPujaCta: `Book ${selectedOfferPujaName} (${offerPricing.firstPujaDisplay})`,
      howItWorks: 'How Live Video Puja Works',
      pricingCta: isOfferActive ? 'First puja 60% off until 31 Dec' : 'View Dakshina & Pricing',
      currentSeasonTag: 'Active Season Now',
      featuredTitle: season.isFestival
        ? `Featured Pujas for ${season.label.en}`
        : 'Sacred Pujas for Your Next Big Moment',
      featuredSub: season.isFestival
        ? 'Automatically curated for the ongoing sacred festival window — book with live 1-on-1 Pandit guidance.'
        : 'Starting a new job, moving into a new home, or seeking inner peace? Perform these powerful Vedic rituals live from home.',
      upcomingLabel: 'Next Festival Window',
      viewVidhi: 'View Vidhi',
      bookOffer: isOfferActive ? `Book (${offerPricing.firstPujaDisplay})` : `Book (${offerPricing.regularDisplay})`,
      recommendedBadge: 'Current Season',
      previewReset: 'Preview Mode Active — Reset to Auto Season'
    },
    hi: {
      chipHome: 'घर पर स्वयं पूजा करें',
      chipLive: 'लाइव 1-ऑन-1 मार्गदर्शन',
      chipLang: 'मराठी · हिन्दी · English',
      offerLabel: 'नए यजमानों के लिए · 31 दिसंबर 2026 तक',
      offerTitle: 'पहली पूजा 31 दिसंबर तक 60% छूट',
      offerPriceLine: `नियमित: ${offerPricing.regularDisplay}, आपकी पहली पूजा: ${offerPricing.firstPujaDisplay}`,
      pickPujaLabel: 'कोई 1 पूजा चुनें:',
      countryLabel: 'देश:',
      claimPujaCta: `${selectedOfferPujaName} बुक करें (${offerPricing.firstPujaDisplay})`,
      howItWorks: 'लाइव वीडियो पूजा कैसे कार्य करती है',
      pricingCta: isOfferActive ? 'पहली पूजा 31 दिसंबर तक 60% छूट' : 'दक्षिणा व विवरण देखें',
      currentSeasonTag: 'वर्तमान सक्रिय पर्व',
      featuredTitle: season.isFestival
        ? `${season.label.hi} — विशेष अनुष्ठान`
        : 'आपके अगले शुभ अवसर के लिए पावन पूजाएं',
      featuredSub: season.isFestival
        ? 'वर्तमान पर्व के अनुसार स्वचालित रूप से चयनित वैदिक पूजाएं — लाइव पंडित मार्गदर्शन के साथ।'
        : 'नई नौकरी, नया घर, व्यवसाय या मानसिक शांति — विदेश में रहते हुए भी घर से इन शक्तिशाली वैदिक अनुष्ठानों को संपन्न करें।',
      upcomingLabel: 'आगामी पर्व',
      viewVidhi: 'विधि देखें',
      bookOffer: isOfferActive ? `बुक करें (${offerPricing.firstPujaDisplay})` : `बुक करें (${offerPricing.regularDisplay})`,
      recommendedBadge: 'वर्तमान पर्व',
      previewReset: 'प्रीव्यू मोड सक्रिय — ऑटो पर्व पर लौटें'
    },
    mr: {
      chipHome: 'घरी स्वतः पूजा करा',
      chipLive: 'थेट १-ऑन-१ मार्गदर्शन',
      chipLang: 'मराठी · हिन्दी · English',
      offerLabel: 'नवीन यजमानांसाठी · ३१ डिसेंबर २०२६ पर्यंत',
      offerTitle: 'पहिली पूजा ३१ डिसेंबरपर्यंत ६०% सूट',
      offerPriceLine: `नियमित: ${offerPricing.regularDisplay}, तुमची पहिली पूजा: ${offerPricing.firstPujaDisplay}`,
      pickPujaLabel: 'कोणतीही १ पूजा निवडा:',
      countryLabel: 'देश:',
      claimPujaCta: `${selectedOfferPujaName} बुक करा (${offerPricing.firstPujaDisplay})`,
      howItWorks: 'थेट व्हिडिओ पूजा कशी चालते',
      pricingCta: isOfferActive ? 'पहिली पूजा ३१ डिसेंबरपर्यंत ६०% सूट' : 'दक्षिणा व तपशील पहा',
      currentSeasonTag: 'सध्या सुरू असलेले पर्व',
      featuredTitle: season.isFestival
        ? `${season.label.mr} — विशेष विधी`
        : 'तुमच्या पुढील मोठ्या टप्प्यासाठी पवित्र पूजा',
      featuredSub: season.isFestival
        ? 'सध्याच्या सण व पर्वानुसार आपोआप अद्ययावत केलेल्या वैदिक पूजा — थेट गुरुजींच्या मार्गदर्शनासह.'
        : 'नवीन नोकरी, नवीन घर, व्यवसाय किंवा मनःशांती — परदेशात राहूनही घरबसल्या हे प्रभावी वैदिक विधी संपन्न करा.',
      upcomingLabel: 'पुढील सण',
      viewVidhi: 'विधी पहा',
      bookOffer: isOfferActive ? `बुक करा (${offerPricing.firstPujaDisplay})` : `बुक करा (${offerPricing.regularDisplay})`,
      recommendedBadge: 'सध्याचे पर्व',
      previewReset: 'प्रीव्ह्यू मोड सुरू — ऑटो पर्वावर जा'
    }
  }[lang];

  const whyVkvv = {
    en: {
      badge: "The VKVV Distinction",
      title: "Why Hindu Families Worldwide Choose Us",
      subtitle: "Vedic authenticity without the hassle.",
      cards: [
        {
          icon: <Video size={24} />,
          title: "1-on-1 Google Meet Session",
          desc: "Private personal session over Google Meet with our Pandit guiding your hands in real time."
        },
        {
          icon: <HomeIcon size={24} />,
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
          title: "Gurukul Lineage & Vidhi",
          desc: "Trained Vedic Pandits versed in exact Sanskrit swara resonance and Gotra Vidhi."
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
          title: "१-ऑन-१ Google Meet सत्र",
          desc: "Google Meet द्वारा पंडित जी आपके सम्मुख उपस्थित होकर हाथों-हाथ हर विधि संपन्न कराते हैं।"
        },
        {
          icon: <HomeIcon size={24} />,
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
          title: "गुरुकुल परंपरा एवं विधि",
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
          title: "थेट १-ऑन-१ Google Meet सत्र",
          desc: "Google Meet वरून गुरुजी प्रत्यक्ष समोर उपस्थित राहून पूजा विधींचे थेट मार्गदर्शन करतात."
        },
        {
          icon: <HomeIcon size={24} />,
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
          title: "गुरुकुल परंपरा व विधी",
          desc: "सगोत्र संकल्प आणि शुद्ध संस्कृत मंत्रोच्चारात पारंगत शास्त्रोक्त पंडित."
        }
      ]
    }
  }[lang];

  const heroWhatsAppUrl = isOfferActive
    ? `https://wa.me/918600671512?text=${encodeURIComponent(
        `Namaste VKVV Pandit. I am a first-time client and would like to book ${selectedOfferPuja?.name?.en || 'Ganpati Abhishek'} (${offerPricing.firstPujaDisplay}, First puja 60% off until 31 Dec, ${offerPricing.name}) with live video guidance.`
      )}`
    : `https://wa.me/918600671512?text=${encodeURIComponent(
        `Namaste VKVV Pandit. I would like to book a live guided puja (${offerPricing.name} - ${offerPricing.regularDisplay}).`
      )}`;

  const heroBadgeDisplay = isOfferActive
    ? `${season.emoji} ${homeLabels.offerTitle}`
    : `${season.emoji} ${season.label[lang]}`;

  return (
    <main className="home-page">

      {/* Optional Preview Banner only when owner previews another season via ?season= or Admin */}
      {isPreviewOverride && (
        <div
          style={{
            background: '#D97706',
            color: '#180D07',
            padding: '0.5rem 1rem',
            textAlign: 'center',
            fontSize: '0.84rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap'
          }}
        >
          <span>{season.emoji} {season.label[lang]}</span>
          <button
            type="button"
            onClick={() => setPreviewSeason('auto')}
            style={{
              background: '#180D07',
              color: '#FDE68A',
              padding: '0.25rem 0.75rem',
              borderRadius: '50px',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {homeLabels.previewReset}
          </button>
        </div>
      )}

      {/* ── 1. DYNAMIC HERO + CAMPAIGN POSTER & CURRENT OFFER ──────────── */}
      <section
        className="bg-maroon-sanctuary home-hero-section"
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '3rem 0 3.5rem'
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
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '20%',
            left: '40%',
            transform: 'translate(-50%, -50%)',
            width: '700px',
            height: '700px',
            background: 'radial-gradient(circle, rgba(212,175,55,0.14) 0%, transparent 60%)',
            pointerEvents: 'none',
            filter: 'blur(60px)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.12fr 0.88fr', gap: '2.75rem', alignItems: 'center' }}>

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Dynamic Season + Offer Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.2)', padding: '0.38rem 1rem', borderRadius: '50px', border: '1px solid rgba(245,158,11,0.5)', color: '#FCD34D', fontSize: '0.8rem', fontWeight: '800', marginBottom: '1rem', letterSpacing: '0.03em', maxWidth: '100%', flexWrap: 'wrap' }}>
                <Sparkles size={14} color="#F59E0B" style={{ flexShrink: 0 }} />
                <span>{heroBadgeDisplay}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.95rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.22', marginBottom: '0.85rem', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                {seasonHero.title.includes('—') ? (
                  <>
                    {seasonHero.title.split('—')[0]}
                    <br />
                    <span style={{ background: 'linear-gradient(135deg, #FFFDF5 0%, #F59E0B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                      — {seasonHero.title.split('—')[1]}
                    </span>
                  </>
                ) : (
                  seasonHero.title
                )}
              </h1>

              <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.6', marginBottom: '1.25rem', maxWidth: '540px' }}>
                {seasonHero.subtitle}
              </p>

              {/* 3 Benefit Chips matching campaign image */}
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.38rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <HomeIcon size={14} color="#F59E0B" />
                  <span>{homeLabels.chipHome}</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.38rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <Video size={14} color="#F59E0B" />
                  <span>{homeLabels.chipLive}</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(212,175,55,0.3)', padding: '0.38rem 0.85rem', borderRadius: '50px', fontSize: '0.8rem', color: '#FFFDF5' }}>
                  <Languages size={14} color="#F59E0B" />
                  <span>{homeLabels.chipLang}</span>
                </div>
              </div>

              {/* Active Offer Block — Auto-hides after 31 Dec 2026 (Asia/Kolkata) */}
              {isOfferActive && (
                <div
                  className="hero-offer-card"
                  style={{
                    background: 'linear-gradient(135deg, rgba(185, 28, 28, 0.28) 0%, rgba(217, 119, 6, 0.22) 100%)',
                    border: '1.5px solid rgba(245, 158, 11, 0.55)',
                    borderRadius: '16px',
                    padding: '1rem 1.15rem',
                    marginBottom: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div style={{ minWidth: 0, flex: '1 1 220px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>
                        <Tag size={12} color="#F59E0B" />
                        <span>{homeLabels.offerLabel}</span>
                      </div>
                      <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: 1.25 }}>
                        {homeLabels.offerTitle}
                      </div>
                      <div style={{ fontSize: '0.92rem', color: '#FDE68A', marginTop: '0.25rem', fontWeight: 700 }}>
                        {homeLabels.offerPriceLine}
                      </div>
                    </div>

                    {/* Small Country Selector (Default USA, NO INR) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
                      <label htmlFor="home-offer-country" style={{ fontSize: '0.74rem', color: 'rgba(255,253,245,0.8)', fontWeight: 600 }}>
                        {homeLabels.countryLabel}
                      </label>
                      <select
                        id="home-offer-country"
                        value={offerCountryCode}
                        onChange={(e) => setOfferCountryCode(e.target.value)}
                        aria-label="Select country currency for offer price"
                        style={{
                          background: 'rgba(22, 11, 6, 0.92)',
                          border: '1px solid rgba(245, 158, 11, 0.55)',
                          borderRadius: '10px',
                          color: '#FFFDF5',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          padding: '0.38rem 0.65rem',
                          minHeight: '36px',
                          cursor: 'pointer'
                        }}
                      >
                        {offerCountries.map((c) => (
                          <option key={c.code} value={c.code} style={{ background: '#2A0E08', color: '#FFFDF5' }}>
                            {c.flag} {c.name} ({c.currency})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Customer picks any one of the 4 pujas */}
                  <div>
                    <div style={{ fontSize: '0.74rem', color: 'rgba(255,253,245,0.82)', fontWeight: 600, marginBottom: '0.4rem' }}>
                      {homeLabels.pickPujaLabel}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {offerEligiblePujas.map((puja) => {
                        const selected = puja.id === selectedOfferPujaId;
                        return (
                          <button
                            key={puja.id}
                            type="button"
                            onClick={() => setSelectedOfferPujaId(puja.id)}
                            style={{
                              padding: '0.35rem 0.7rem',
                              minHeight: '34px',
                              borderRadius: '50px',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              border: selected ? '1.5px solid #FDE68A' : '1px solid rgba(212,175,55,0.35)',
                              background: selected ? 'linear-gradient(135deg, #D97706 0%, #B45309 100%)' : 'rgba(22, 11, 6, 0.6)',
                              color: selected ? '#FFFDF5' : 'rgba(255,253,245,0.88)'
                            }}
                          >
                            {puja.name[lang] || puja.name.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Hero CTA Row */}
              <div className="hero-cta-row" style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.15rem' }}>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  onClick={() => {
                    trackWhatsAppClick({
                      link_url: heroWhatsAppUrl,
                      link_text: isOfferActive ? homeLabels.claimPujaCta : seasonHero.ctaWhatsApp,
                      button_location: 'home_hero_cta',
                      transport_type: 'beacon'
                    });
                  }}
                >
                  <MessageSquare size={18} />
                  <span>{isOfferActive ? homeLabels.claimPujaCta : seasonHero.ctaWhatsApp}</span>
                </a>
                <button type="button" onClick={onOpenGuide} className="btn-outline-gold">
                  <Sparkles size={16} style={{ color: '#D4AF37' }} />
                  <span>{common.nav.askAI}</span>
                </button>
              </div>

              {/* Quick Discovery Links */}
              <div className="hero-discovery-row">
                <Link to="/how-it-works" className="hero-discovery-btn">
                  <span>📖 {homeLabels.howItWorks}</span>
                  <ArrowRight size={14} style={{ color: '#D4AF37', flexShrink: 0 }} />
                </Link>
                <Link to="/pricing" className="hero-discovery-btn" style={{ borderColor: 'rgba(245, 158, 11, 0.6)', background: 'rgba(245, 158, 11, 0.14)' }}>
                  <span>🏷️ {homeLabels.pricingCta}</span>
                  <ArrowRight size={14} style={{ color: '#F59E0B', flexShrink: 0 }} />
                </Link>
              </div>

              <div className="hero-trust-bar" style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', paddingTop: '1rem', borderTop: '1px solid rgba(212,175,55,0.18)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.8rem' }}>
                  <Globe2 size={15} color="#D4AF37" /><span>USA · UK · Canada · AUS · UAE</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.8rem' }}>
                  <ShieldCheck size={15} color="#D4AF37" /><span>Authentic Sanskrit Vidhi</span>
                </div>
              </div>
            </motion.div>

            {/* Right — Uploaded Campaign Poster / Seasonal Poster Frame */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="hero-poster-col"
            >
              <div
                style={{
                  position: 'relative',
                  background: 'linear-gradient(145deg, rgba(42,16,8,0.95) 0%, rgba(20,9,5,0.98) 100%)',
                  border: '2px solid rgba(212,175,55,0.55)',
                  borderRadius: '22px',
                  padding: '0.6rem',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.65), 0 0 35px rgba(245,158,11,0.16)',
                  overflow: 'hidden'
                }}
              >
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book Live Guided Puja on WhatsApp (+91 8600671512)"
                  style={{ display: 'block', borderRadius: '16px', overflow: 'hidden' }}
                >
                  <img
                    src={season.posterImage || '/images/nri-first-puja-offer.jpg'}
                    alt={`${season.label[lang]} — ${offer.title[lang]}`}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '540px',
                      objectFit: 'contain',
                      display: 'block',
                      borderRadius: '14px'
                    }}
                  />
                </a>
                {season.isFestival && (
                  <div
                    style={{
                      marginTop: '0.55rem',
                      padding: '0.6rem 0.85rem',
                      background: 'rgba(22, 11, 6, 0.9)',
                      borderRadius: '12px',
                      border: '1px solid rgba(245, 158, 11, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <span style={{ color: '#FDE68A', fontWeight: 700, fontSize: '0.84rem' }}>
                      {season.emoji} {season.label[lang]}
                    </span>
                    {isOfferActive && (
                      <span style={{ background: '#DC2626', color: '#FFF', fontSize: '0.72rem', fontWeight: 800, padding: '0.2rem 0.6rem', borderRadius: '50px' }}>
                        {offer.badgeText[lang]}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. ACTIVE SEASON FEATURED PUJAS + QUICK MUHURAT BOOKING ────── */}
      <section
        id="seasonal-spotlight"
        style={{
          background: 'linear-gradient(180deg, #1E0B06 0%, #2B110A 100%)',
          padding: '3.25rem 0',
          borderTop: '1px solid rgba(212,175,55,0.28)',
          borderBottom: '1px solid rgba(212,175,55,0.35)'
        }}
      >
        <div className="container" style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 1rem' }}>

          {/* Season Header + Upcoming Festival Pill */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(245,158,11,0.16)', border: '1px solid rgba(245,158,11,0.45)', color: '#FCD34D', padding: '0.32rem 0.9rem', borderRadius: '50px', fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
                <span>{season.emoji}</span>
                <span>{homeLabels.currentSeasonTag}: {season.label[lang]}</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.25rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', lineHeight: 1.25 }}>
                {homeLabels.featuredTitle}
              </h2>
              <p style={{ color: 'rgba(255,253,245,0.82)', fontSize: '0.95rem', margin: 0, maxWidth: '640px', lineHeight: 1.55 }}>
                {homeLabels.featuredSub}
              </p>
            </div>

            {nextFestival && (
              <div
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '12px',
                  padding: '0.6rem 0.95rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: '0.8rem',
                  color: '#FDE68A'
                }}
              >
                <Clock size={15} color="#F59E0B" />
                <span>
                  <strong>{homeLabels.upcomingLabel}:</strong> {nextFestival.season?.emoji} {nextFestival.season?.label?.[lang]} ({nextFestival.start})
                </span>
              </div>
            )}
          </div>

          {/* 4 Featured Pujas + Quick Booking Split */}
          <div className="seasonal-hub-grid" style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: '1.75rem', alignItems: 'start' }}>

            {/* 4 Featured Puja Cards (Matches Uploaded Image & Updates per Season) */}
            <div className="featured-four-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              {(season.featuredPujas || []).map((puja) => {
                const pujaTitle = puja.title[lang] || puja.title.en;
                const pujaDesc = puja.desc[lang] || puja.desc.en;
                const pujaWaUrl = `https://wa.me/918600671512?text=${encodeURIComponent(
                  isOfferActive
                    ? `Namaste VKVV Pandit. I am a first-time client and would like to book ${puja.title.en} (${offerPricing.firstPujaDisplay}, First puja 60% off until 31 Dec, ${offerPricing.name}) with live video guidance.`
                    : `Namaste VKVV Pandit. I would like to book ${puja.title.en} (${offerPricing.regularDisplay}, ${offerPricing.name}) with live video guidance.`
                )}`;
                return (
                  <div
                    key={puja.id}
                    style={{
                      background: 'linear-gradient(155deg, rgba(52, 22, 12, 0.95) 0%, rgba(28, 12, 7, 0.98) 100%)',
                      border: '1.5px solid rgba(212,175,55,0.42)',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.4)'
                    }}
                  >
                    <div style={{ background: '#140905', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(212,175,55,0.22)' }}>
                      <img
                        src={puja.img}
                        alt={pujaTitle}
                        loading="lazy"
                        style={{ width: '100%', height: '165px', objectFit: 'contain', borderRadius: '10px', display: 'block' }}
                      />
                    </div>
                    <div style={{ padding: '0.95rem 1rem 1.05rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: '0.75rem' }}>
                      <div>
                        <h3 style={{ color: '#FDE68A', fontSize: '1.05rem', fontFamily: 'var(--font-heading)', margin: '0 0 0.3rem', lineHeight: 1.25 }}>
                          {pujaTitle}
                        </h3>
                        <p style={{ color: 'rgba(255,253,245,0.82)', fontSize: '0.82rem', lineHeight: 1.48, margin: 0 }}>
                          {pujaDesc}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link
                          to={puja.route}
                          style={{
                            flex: '1 1 95px',
                            minHeight: '38px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem',
                            padding: '0.45rem 0.65rem',
                            borderRadius: '10px',
                            border: '1px solid rgba(212,175,55,0.45)',
                            color: '#FDE68A',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            textDecoration: 'none'
                          }}
                        >
                          <span>{homeLabels.viewVidhi}</span>
                          <ArrowRight size={13} />
                        </Link>
                        <a
                          href={pujaWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            flex: '1 1 115px',
                            minHeight: '38px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.35rem',
                            padding: '0.45rem 0.7rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #25D366 0%, #1aa84f 100%)',
                            color: '#FFFFFF',
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            textDecoration: 'none'
                          }}
                        >
                          <MessageSquare size={13} />
                          <span>{homeLabels.bookOffer}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Muhurat & Puja Booking Card */}
            <div className="home-quick-booking-card" style={{ padding: 'clamp(1.25rem, 3vw, 1.75rem)', background: 'rgba(42,14,8,0.96)', border: '1.5px solid var(--accent-gold-border)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', borderRadius: '20px', backdropFilter: 'blur(12px)', boxSizing: 'border-box', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.9rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
                <h3 style={{ color: '#FFFDF5', fontSize: '1.1rem', fontFamily: 'var(--font-heading)', margin: 0 }}>{seasonHero.quickTitle || quickBooking?.title}</h3>
                <span style={{ background: 'rgba(220,38,38,0.22)', border: '1px solid rgba(245,158,11,0.5)', color: '#FDE68A', fontSize: '0.72rem', fontWeight: '800', padding: '0.22rem 0.55rem', borderRadius: '50px', whiteSpace: 'nowrap' }}>
                  {isOfferActive ? (seasonHero.quickBadge || offer.badgeText[lang]) : season.label[lang]}
                </span>
              </div>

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
                  {lang === 'mr' ? 'VKVV पंडित यांच्याद्वारे थेट Google Meet मार्गदर्शन' : lang === 'hi' ? 'VKVV पंडित द्वारा लाइव Google Meet मार्गदर्शन' : 'Live Google Meet guidance by VKVV Pandit'}
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: '700', color: '#FFFDF5' }}>
                  {isOfferActive
                    ? homeLabels.offerPriceLine
                    : `${offerPricing.name}: ${offerPricing.regularDisplay}`}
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
                    {(seasonHero.options || quickBooking?.options || []).map((opt, i) => (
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

          </div>
        </div>
      </section>

      {/* Automatically show dedicated festival spotlight when Ganpati or Navratri season is active */}
      {season.featuredComponent === 'ganpati' && <FeaturedGaneshUtsav />}
      {season.featuredComponent === 'navratri' && <FeaturedNavratriUtsav />}

      {/* ── 3. QUICK OCCASION FINDER (MINI QUIZ) ───────────────────── */}
      <LifeEventsQuiz />

      {/* ── 4. VISUAL 4-STEP PROCESS STRIP ─────────────────────────── */}
      <ProcessStrip />

      {/* ── 5. WHY VKVV PANDIT VISUAL GRID ─────────────────────────── */}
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

      {/* ── 6. PUJA TIME ZONE CONVERTER (GLOBAL ALIGNMENT) ─────────── */}
      <PujaTimeConverter
        ritualName={seasonHero.defaultRitual}
        onSelectLocation={handleSelectLocation}
      />

      {/* ── 7. REAL PHOTO TRUST & HERITAGE SHOWCASE ─────────────────── */}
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
                    {institutionStory?.experienceBadge?.years || "Vedic Tradition"}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#D1C7BD', fontWeight: 500 }}>
                    {institutionStory?.experienceBadge?.label || "Authentic Pandit Lineage"}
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
                {(institutionStory?.bullets || []).map((bullet, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                    <CheckCircle2 size={17} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span><strong>{bullet.title}:</strong> {bullet.desc}</span>
                  </div>
                ))}
              </div>

              {/* Collapsible Full Heritage Story */}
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

      {/* ── 8. FEATURED ANNUAL VEDIC SEVA SECTION ─────────────────── */}
      <FeaturedAnnualSeva />

      {/* ── 9. OUR SACRED SERVICES GRID (AUTO-PRIORITIZED BY SEASON) ── */}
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
            {sortedServicesList.map((service, idx) => (
              <div
                key={`${service.name}-${idx}`}
                className="services-scroll-card"
                style={{
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: service.isSeasonalPriority ? '2px solid #D97706' : '1.5px solid rgba(212,175,55,0.3)',
                  boxShadow: service.isSeasonalPriority ? '0 10px 28px rgba(217,119,6,0.14)' : '0 6px 24px rgba(42,14,8,0.06)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                }}
              >
                {service.isSeasonalPriority && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      zIndex: 2,
                      background: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)',
                      color: '#FFFDF5',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '50px',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.25)'
                    }}
                  >
                    ✨ {homeLabels.recommendedBadge}
                  </div>
                )}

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
                      minHeight: '42px',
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

      {/* ── 10. SACRED CONTACT SUITE ──────────────────────────────── */}
      <SacredContactSuite />

      <style>{`
        .hero-discovery-row {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 1.35rem;
          width: 100%;
        }
        .hero-discovery-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1.1rem;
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
          font-size: 16px;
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

        @media (max-width: 960px) {
          .home-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .seasonal-hub-grid {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
        }

        @media (max-width: 768px) {
          .home-hero-section {
            min-height: auto !important;
            padding: 2rem 0 2.5rem !important;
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

        @media (max-width: 580px) {
          .featured-four-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
