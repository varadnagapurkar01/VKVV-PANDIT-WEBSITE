import React, { useState } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Video, 
  Globe, 
  Clock, 
  ArrowRight,
  Flame,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Languages
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { trackWhatsAppClick } from '../services/analytics';
import { openWhatsApp } from '../services/leadService';
import PujaTimeConverter from '../components/PujaTimeConverter';
import SacredContactSuite from '../components/SacredContactSuite';

export default function Diwali() {
  const { language, content } = useLanguage();
  const { countryData } = usePricing();
  const diwaliContent = content.diwali || {};
  const {
    sections = {}
  } = diwaliContent;

  const [showInDepth, setShowInDepth] = useState(false);

  const t = {
    en: {
      badge: "🪔 Auspicious Diwali Maha Lakshmi Puja 2026",
      title: "Diwali Lakshmi Puja, Live from Home",
      subtitle: "Perform authentic Diwali Lakshmi Puja, Chopda Pujan & Kuber Aradhana at home with live Google Meet guidance wherever you live.",
      atAGlance: "Diwali Puja At A Glance",
      duration: "60 - 75 mins",
      languages: "English · हिन्दी · मराठी",
      prep: "Household Items (Diya, Coins, Books)",
      flowTitle: "Diwali Lakshmi Puja in 4 Sacred Steps",
      steps: [
        { num: "01", title: "Shubh Deep & Ganesh Pujan", desc: "Lighting the altar ghee lamps and seeking Lord Ganesha's blessings for obstacle-free prosperity." },
        { num: "02", title: "Maha Lakshmi & Kuber Avahan", desc: "Invoking Goddess Lakshmi and Lord Kuber to your home with authentic Shri Suktam chanting." },
        { num: "03", title: "Chopda Pujan & Account Books", desc: "Drawing the sacred Swastik on new account books, diaries, or laptops for business success." },
        { num: "04", title: "Maha Aarti & Prosperity Blessings", desc: "Family-wide Deep Aarti, Pushpanjali, and personalized Gotra blessings from our Pandit." }
      ],
      neededTitle: "Simple Diwali Altar Items Needed",
      neededItems: [
        { icon: "🪔", title: "Ghee Diya", desc: "Altar deepak & cotton wicks" },
        { icon: "🪙", title: "Coins & Notes", desc: "Silver/gold or regular currency coins" },
        { icon: "📖", title: "Chopda / Diary", desc: "New ledger, notebook, or laptop" },
        { icon: "🌸", title: "Fresh Flowers", desc: "Marigolds, roses, or fresh petals" },
        { icon: "🥥", title: "Fruits & Prasad", desc: "Sweets (Kaju Katli/Peda) & fruits" },
        { icon: "📱", title: "Phone / Tablet", desc: "Facing your family altar on a small table" }
      ],
      inDepthToggle: "Read Complete Shastra Vidhi & Ritual Background",
      inDepthSub: "Tap to view scriptural details and Chopda Pujan traditions",
      ctaBtn: `Book Diwali Puja (${countryData.displayPrice})`,
      ctaConverter: "Check Auspicious Puja Time"
    },
    hi: {
      badge: "🪔 पावन दीपावली महालक्ष्मी पूजन २०२६",
      title: "दीपावली महालक्ष्मी पूजा, घर बैठे लाइव",
      subtitle: "घर पर षोडशोपचार विधि, चोपड़ा पूजन एवं कुबेर आराधना सहित संपन्न करें दीपावली लक्ष्मी पूजा।",
      atAGlance: "दीपावली पूजा सारांश",
      duration: "६० - ७५ मिनट",
      languages: "हिन्दी · मराठी · English",
      prep: "सरल वस्तुएं (दीपक, सिक्के, बहीखाता)",
      flowTitle: "दीपावली पूजा के ४ पावन चरण",
      steps: [
        { num: "०१", title: "दीप प्रज्वलन एवं गणेश पूजन", desc: "मंगल दीप जलाकर विघ्नहर्ता भगवान श्री गणेश का स्मरण एवं पूजन।" },
        { num: "०२", title: "महालक्ष्मी एवं कुबेर आवाहन", desc: "श्री सूक्त पाठ सहित महालक्ष्मी व धनपति कुबेर का घर में शुभ आवाहन।" },
        { num: "०३", title: "चोपड़ा एवं बहीखाता पूजन", desc: "व्यापारिक डायरी, बहीखाता अथवा लैपटॉप पर पावन स्वस्तिक अंकन।" },
        { num: "०४", title: "महाआरती एवं मंगल आशीर्वचन", desc: "पारिवारिक दीप आरती, पुष्पांजलि एवं सगोत्र समृद्धि आशीर्वाद।" }
      ],
      neededTitle: "दीपावली पूजा हेतु आवश्यक सरल सामग्री",
      neededItems: [
        { icon: "🪔", title: "घी का दीपक", desc: "दीपक, रुई बत्ती एवं तेल/घी" },
        { icon: "🪙", title: "सिक्के व मुद्रा", desc: "चांदी अथवा साधारण धातु के सिक्के" },
        { icon: "📖", title: "चोपड़ा / डायरी", desc: "नई बही, डायरी अथवा लैपटॉप" },
        { icon: "🌸", title: "ताजे पुष्प", desc: "गेंदे, गुलाब अथवा ताजे फूल" },
        { icon: "🥥", title: "फल व मिष्ठान्न", desc: "मिठाई (पेड़ा/बर्फी) एवं ऋतु फल" },
        { icon: "📱", title: "फोन / टैबलेट", desc: "वेदी के सम्मुख टेबल पर स्थापित" }
      ],
      inDepthToggle: "संपूर्ण शास्त्रोक्त विधि एवं पृष्ठभूमि पढ़ें",
      inDepthSub: "चोपड़ा पूजन एवं पौराणिक महत्व देखने हेतु टैप करें",
      ctaBtn: `दीपावली पूजा बुक करें (${countryData.displayPrice})`,
      ctaConverter: "शुभ मुहूर्त देखें"
    },
    mr: {
      badge: "🪔 पावन दिवाळी महालक्ष्मी पूजन २०२६",
      title: "दिवाळी महालक्ष्मी पूजा, थेट घरबसल्या",
      subtitle: "घरी बसून शास्त्रोक्त षोडशोपचार विधी, वह्या पूजन आणि कुबेर आराधनेसह करा पावन दिवाळी पूजा.",
      atAGlance: "दिवाळी पूजा थोडक्यात",
      duration: "६० - ७५ मिनिटे",
      languages: "मराठी · English · हिन्दी",
      prep: "घरगुती साहित्य (दिवे, नाणी, वह्या)",
      flowTitle: "दिवाळी पूजेच्या ४ पवित्र पायऱ्या",
      steps: [
        { num: "०१", title: "दीप प्रज्वलन व गणपती पूजन", desc: "मंगल दीप लावून विघ्नहर्ता श्री गणेशाचे स्मरण व पूजा." },
        { num: "०२", title: "महालक्ष्मी व कुबेर आवाहन", desc: "श्री सूक्त पठणासह महालक्ष्मी आणि कुबेर देवाचे घरात मंगल आवाहन." },
        { num: "०३", title: "वह्या व चोपडा पूजन", desc: "नवीन वह्या, डायरी किंवा लॅपटॉपवर हळद-कुंकवाने स्वस्तिक काढून पूजन." },
        { num: "०४", title: "महाआरती व आशीर्वचन", desc: "कुटुंबासह दीप आरती, मंत्रपुष्पांजली आणि गुरुजींचे विशेष आशीर्वचन." }
      ],
      neededTitle: "दिवाळी पूजेसाठी लागणारे साधे साहित्य",
      neededItems: [
        { icon: "🪔", title: "तुपाचा दिवा", desc: "दिवा, वाती व तूप/तेल" },
        { icon: "🪙", title: "नाणी व नोटा", desc: "चांदीची किंवा साधी नाणी" },
        { icon: "📖", title: "वह्या / डायरी", desc: "नवीन वही, डायरी किंवा लॅपटॉप" },
        { icon: "🌸", title: "ताजी फुले", desc: "झेंडू, गुलाब किंवा सुगंधी फुले" },
        { icon: "🥥", title: "फळे व गोड नैवेद्य", desc: "लाडू, पेढे किंवा गोड फळे" },
        { icon: "📱", title: "फोन / लॅपटॉप", desc: "देवघरासमोर व्यवस्थित दिसेल असा ठेवावा" }
      ],
      inDepthToggle: "दिवाळी पूजेची सविस्तर शास्त्रोक्त माहिती वाचा",
      inDepthSub: "चोपडा पूजन व पौराणिक महत्त्व पाहण्यासाठी येथे टॅप करा",
      ctaBtn: `दिवाळी पूजा बुक करा (${countryData.displayPrice})`,
      ctaConverter: "शुभ मुहूर्त तपासा"
    }
  }[language] || t.en;

  const handleWhatsAppBooking = () => {
    const waUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Diwali%20Lakshmi%20Puja%20with%20live%20guidance%20for%20our%20family%20(${countryData.name}%20-%20${countryData.displayPrice}).`;
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: "Diwali Hero WhatsApp CTA",
      button_location: "diwali_page_hero"
    });
    openWhatsApp(waUrl);
  };

  return (
    <main className="diwali-page animate-fade" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section 
        className="diwali-hero"
        style={{ 
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)', 
          padding: '4rem 1rem 3.5rem', 
          position: 'relative', 
          overflow: 'hidden',
          borderBottom: '2px solid rgba(212,175,55,0.3)'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', alignItems: 'center' }} className="diwali-hero-grid">
            
            {/* Left Content */}
            <div>
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.45rem', 
                  marginBottom: '1rem', 
                  background: 'rgba(217,119,6,0.18)', 
                  padding: '0.35rem 1.15rem', 
                  borderRadius: '50px', 
                  border: '1px solid rgba(245,158,11,0.45)'
                }}
              >
                <Sparkles size={14} color="#F59E0B" />
                <span style={{ color: '#FCD34D', fontWeight: '800', fontSize: '0.8rem', letterSpacing: '0.04em' }}>
                  {t.badge}
                </span>
              </div>

              <h1 
                style={{ 
                  fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', 
                  color: '#FFFDF5', 
                  fontFamily: 'var(--font-heading)', 
                  lineHeight: '1.22', 
                  marginBottom: '0.85rem'
                }}
              >
                {t.title}
              </h1>

              <p 
                style={{ 
                  fontSize: '1.02rem', 
                  color: 'rgba(255,255,255,0.9)', 
                  lineHeight: '1.65', 
                  marginBottom: '1.5rem', 
                  maxWidth: '560px' 
                }}
              >
                {t.subtitle}
              </p>

              {/* Price Indicator */}
              <div 
                style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  background: 'rgba(212,175,55,0.14)', 
                  border: '1px solid rgba(212,175,55,0.35)', 
                  borderRadius: '50px', 
                  padding: '0.4rem 1.15rem', 
                  marginBottom: '1.5rem'
                }}
              >
                <span style={{ fontSize: '0.86rem', color: '#FCD34D', fontWeight: '700' }}>
                  Dakshina: <strong className="price-detect-lock" style={{ fontSize: '1.05rem', color: '#FFFDF5' }}>{countryData.displayPrice}</strong> ({countryData.name})
                </span>
              </div>

              {/* Action Buttons */}
              <div 
                className="diwali-cta-row" 
                style={{ 
                  display: 'flex', 
                  gap: '0.85rem', 
                  flexWrap: 'wrap', 
                  alignItems: 'center', 
                  marginBottom: '1.5rem' 
                }}
              >
                <button 
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="btn-gold-primary" 
                  style={{ 
                    fontSize: '0.98rem', 
                    padding: '0.85rem 1.75rem',
                    minHeight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <MessageSquare size={18} />
                  <span>{t.ctaBtn}</span>
                </button>

                <a 
                  href="#time-converter" 
                  className="btn-outline-gold" 
                  style={{ 
                    color: '#FFFDF5', 
                    fontSize: '0.92rem', 
                    padding: '0.85rem 1.35rem',
                    minHeight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    textDecoration: 'none'
                  }}
                >
                  <Clock size={16} color="#F59E0B" />
                  <span>{t.ctaConverter}</span>
                  <ArrowRight size={14} />
                </a>
              </div>

              {/* Trust Pills */}
              <div 
                className="diwali-trust-bar" 
                style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  flexWrap: 'wrap', 
                  paddingTop: '1.15rem', 
                  borderTop: '1px solid rgba(212,175,55,0.2)' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.82rem' }}>
                  <Video size={15} color="#F59E0B" />
                  <span>Live 1-on-1 HD Video</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.82rem' }}>
                  <Globe size={15} color="#F59E0B" />
                  <span>Global Timezone Aligned</span>
                </div>
              </div>

            </div>

            {/* Right Visual Image */}
            <div style={{ position: 'relative' }}>
              <div 
                style={{ 
                  padding: '0.75rem', 
                  background: 'linear-gradient(145deg, #240E06 0%, #150704 100%)', 
                  border: '1.5px solid rgba(217,119,6,0.45)', 
                  borderRadius: '22px', 
                  boxShadow: '0 20px 50px rgba(0,0,0,0.6)' 
                }}
              >
                <img 
                  src="/ritule-photo/Diwali Pooja.png" 
                  alt="Diwali Lakshmi Pooja and Chopda Pujan" 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    borderRadius: '16px', 
                    display: 'block', 
                    maxHeight: '380px', 
                    objectFit: 'contain' 
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. AT A GLANCE CHIPS ────────────────────────────────────── */}
      <section style={{ padding: '2.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div 
            style={{ 
              background: '#FFFFFF', 
              borderRadius: '20px', 
              border: '1.5px solid rgba(212,175,55,0.3)', 
              padding: '1.25rem 1.5rem', 
              boxShadow: '0 6px 20px rgba(42,14,8,0.05)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Duration</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.duration}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Languages size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Languages</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.languages}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingBag size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Prep</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.prep}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', background: 'rgba(212,175,55,0.1)', padding: '0.6rem 0.85rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)' }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#B45309', fontWeight: '800', textTransform: 'uppercase' }}>Dakshina ({countryData.name})</div>
                <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#2A0E08', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  <span className="price-detect-lock">{countryData.displayPrice}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PUJA TIME ZONE CONVERTER ─────────────────────────────── */}
      <section id="time-converter" style={{ padding: '2.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <PujaTimeConverter defaultRitualName="Diwali Lakshmi Pooja & Chopda Pujan" />
        </div>
      </section>

      {/* ── 4. VISUAL 4-STEP DIWALI FLOW & ALTAR CHECKLIST ──────────── */}
      <section style={{ padding: '3.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          {/* 4 Steps Flow */}
          <div style={{ background: '#FFFFFF', borderRadius: '22px', border: '1.5px solid rgba(212,175,55,0.35)', padding: 'clamp(1.25rem, 3vw, 2.5rem)', boxShadow: '0 8px 30px rgba(42,14,8,0.05)', marginBottom: '2.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', background: 'rgba(212,175,55,0.14)', padding: '0.35rem 0.95rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <Flame size={13} color="#D97706" />
                <span>Vedic Shastra Vidhi</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {t.flowTitle}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.25rem' }}>
              {t.steps.map((st, i) => (
                <div key={i} style={{ background: '#FAF6F0', padding: '1.35rem 1.15rem', borderRadius: '16px', border: '1px solid #EFE5D5', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '1.45rem', fontWeight: '900', color: 'rgba(212,175,55,0.5)', fontFamily: 'var(--font-heading)', marginBottom: '0.4rem' }}>
                    {st.num}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', fontWeight: '800' }}>
                    {st.title}
                  </h4>
                  <p style={{ color: '#5C4E43', fontSize: '0.86rem', lineHeight: '1.5', margin: 0 }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Simple Altar Checklist */}
          <div style={{ background: '#FFFFFF', borderRadius: '22px', border: '1.5px solid rgba(212,175,55,0.3)', padding: 'clamp(1.25rem, 3vw, 2.5rem)', boxShadow: '0 8px 30px rgba(0,0,0,0.04)', marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 1.25rem', textAlign: 'center', fontWeight: '800' }}>
              {t.neededTitle}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
              {t.neededItems.map((item, idx) => (
                <div key={idx} style={{ background: '#FAF6F0', padding: '1rem 0.85rem', borderRadius: '14px', border: '1px solid #EFE5D5', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>{item.icon}</div>
                  <div style={{ fontWeight: '800', fontSize: '0.9rem', color: '#2A0E08', marginBottom: '0.2rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#6B5645' }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible Shastra Context (Preserved in DOM for SEO/Prerender) */}
          <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1.5px solid rgba(212,175,55,0.3)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.03)', marginBottom: '3.5rem' }}>
            <button
              type="button"
              onClick={() => setShowInDepth(!showInDepth)}
              style={{ width: '100%', padding: '1.2rem 1.4rem', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', cursor: 'pointer', outline: 'none' }}
            >
              <div>
                <div style={{ fontWeight: '800', fontSize: '1.02rem', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
                  {t.inDepthToggle}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#8C7A5A' }}>
                  {t.inDepthSub}
                </div>
              </div>
              {showInDepth ? <ChevronUp size={22} color="#B45309" /> : <ChevronDown size={22} color="#B45309" />}
            </button>

            {showInDepth && (
              <div style={{ padding: '0 1.4rem 1.5rem', borderTop: '1px solid rgba(212,175,55,0.18)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ marginTop: '1.25rem' }}>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--secondary)', margin: '0 0 0.4rem', fontFamily: 'var(--font-heading)' }}>
                    {sections.what?.title || "What is Diwali Lakshmi Puja?"}
                  </h4>
                  <p style={{ color: '#5C4E43', fontSize: '0.9rem', lineHeight: '1.65', margin: 0 }}>
                    {sections.what?.desc}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--secondary)', margin: '0 0 0.4rem', fontFamily: 'var(--font-heading)' }}>
                    {sections.why?.title || "Why Perform This Ritual?"}
                  </h4>
                  <p style={{ color: '#5C4E43', fontSize: '0.9rem', lineHeight: '1.65', margin: 0 }}>
                    {sections.why?.desc}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* ── 5. SACRED CONTACT SUITE ─────────────────────────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 768px) {
          .diwali-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .diwali-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .diwali-cta-row > button,
          .diwali-cta-row > a {
            justify-content: center !important;
            width: 100% !important;
          }
        }
      `}</style>
    </main>
  );
}
