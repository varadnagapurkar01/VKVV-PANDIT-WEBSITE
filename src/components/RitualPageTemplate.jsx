import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  CheckCircle, 
  ArrowLeft, 
  Sparkles, 
  Clock, 
  Languages, 
  ShoppingBag, 
  Heart, 
  ChevronDown, 
  ChevronUp, 
  Calendar,
  Video
} from 'lucide-react';
import { 
  GrihaPraveshIcon, 
  SatyanarayanIcon, 
  RudrabhishekIcon, 
  GaneshIcon, 
  NavChandiIcon, 
  VastuShantiIcon, 
  ShraddhaIcon 
} from './RitualIcons';
import { MarigoldDivider } from './Motifs';
import SacredContactSuite from './SacredContactSuite';
import PujaTimeConverter from './PujaTimeConverter';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { db } from '../services/db';

import { sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

const renderRitualIcon = (id) => {
  switch (id) {
    case 'griha-pravesh': return <GrihaPraveshIcon className="w-16 h-16" />;
    case 'satyanarayan': return <SatyanarayanIcon className="w-16 h-16" />;
    case 'rudrabhishek': return <RudrabhishekIcon className="w-16 h-16" />;
    case 'ganpati-puja': return <GaneshIcon className="w-16 h-16" />;
    case 'nav-chandi-pooja': return <NavChandiIcon className="w-16 h-16" />;
    case 'vastu-shanti': return <VastuShantiIcon className="w-16 h-16" />;
    case 'shraddha': return <ShraddhaIcon className="w-16 h-16" />;
    default: return <GaneshIcon className="w-16 h-16" />;
  }
};

export default function RitualPageTemplate({ ritual }) {
  const { language } = useLanguage();

  const [bookingName, setBookingName] = useState('');
  const [bookingTimezone, setBookingTimezone] = useState('');
  const [bookingSaved, setBookingSaved] = useState(false);
  const [showInDepth, setShowInDepth] = useState(false);

  const whatsappUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(ritual.title)}%20ceremony.`;

  const handleSelectTimezone = React.useCallback((locStr) => {
    setBookingTimezone(prev => prev === locStr ? prev : locStr);
  }, []);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    trackGenerateLead({
      lead_type: 'booking_form_submission',
      form_name: 'ritual_detail_booking_form',
      ritual_name: ritual.title,
      customer_name: bookingName,
      customer_location: bookingTimezone,
      transport_type: 'beacon'
    });

    db.saveBooking({
      ritual: ritual.title,
      name: bookingName,
      timezone: bookingTimezone
    });
    setBookingSaved(true);

    trackWhatsAppClick({
      link_url: whatsappUrl,
      link_text: `Inquire on WhatsApp (${ritual.title})`,
      button_location: 'ritual_detail_page',
      transport_type: 'beacon'
    });

    // Send Web3Forms email notification (max 4 sec timeout)
    await sendLeadNotification({
      name: bookingName || 'Ritual Visitor',
      phone: 'Provided on WhatsApp',
      country: bookingTimezone || 'Not Specified',
      ritual: ritual.title,
      preferredLanguage: language || 'en',
      dateTime: new Date().toLocaleString(),
      message: `Direct inquiry for ${ritual.title} from country/timezone: ${bookingTimezone || 'Not specified'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(whatsappUrl);
  };

  const t = {
    en: {
      back: "Back to Sacred Catalog",
      badge: "Authentic Vedic Vidhi",
      atAGlance: "Ritual At A Glance",
      duration: "60 - 90 mins",
      languages: "English · हिन्दी · मराठी",
      prep: "Supermarket Staples",
      bestFor: "Milestones & Prosperity",
      timelineTitle: "How Your Live Session Unfolds",
      steps: [
        { num: "01", title: "Gotra & Family Sankalpa", desc: "Sacred invocation with all family names and ancestral Gotra" },
        { num: "02", title: "Dhyan & Murti Avahan", desc: "Inviting the divine presence to your home prayer altar" },
        { num: "03", title: "Vedic Abhishek & Chanting", desc: "Authentic Sanskrit swara mantras with step-by-step guidance" },
        { num: "04", title: "Maha Aarti & Ashirvachan", desc: "Concluding family prayers and personal Vedic blessings" }
      ],
      inDepthToggle: "Read Scriptural Background, Significance & Vidhi",
      inDepthSub: "Tap to view full shastric context (preserved for your study)",
      about: "About the Ritual",
      why: "Why and When It is Performed",
      arrange: "What Your Family Needs to Arrange",
      arrangeSub: "Before the session starts, we provide simple grocery item substitutes easily available in the USA, UK, Canada, or Australia.",
      itemsReq: "Items Required:",
      flow: "How the Live Session Works",
      dakshinaLabel: "Dakshina: message us on WhatsApp",
      bookTitle: "Book This Ceremony",
      bookSub: "Live Google Meet guidance aligned to your timezone.",
      nameLabel: "Your Full Name",
      tzLabel: "Your City / Timezone",
      whatsappBtn: "Inquire on WhatsApp"
    },
    hi: {
      back: "पूजा सूची पर वापस जाएं",
      badge: "प्रामाणिक वैदिक विधि",
      atAGlance: "पूजा सारांश",
      duration: "६० - ९० मिनट",
      languages: "हिन्दी · मराठी · English",
      prep: "सरल किराना सामग्री",
      bestFor: "कल्याण एवं सुख-समृद्धि",
      timelineTitle: "लाइव पूजा सत्र कैसे संपन्न होता है?",
      steps: [
        { num: "०१", title: "सगोत्र पारिवारिक संकल्प", desc: "परिवार के सभी सदस्यों के नाम व गोत्र सहित वैदिक संकल्प" },
        { num: "०२", title: "ध्यान एवं मूर्ति आवाहन", desc: "घर की वेदी पर देव शक्तियों का विधिवत आवाहन" },
        { num: "०३", title: "वैदिक अभिषेक एवं मंत्रपाठ", desc: "शुद्ध संस्कृत मंत्रोच्चार और हाथों-हाथ सरल मार्गदर्शन" },
        { num: "०४", title: "महा आरती एवं आशीर्वचन", desc: "आरती, पुष्पांजलि एवं सम्पूर्ण परिवार को पावन आशीर्वाद" }
      ],
      inDepthToggle: "पूजा की शास्त्रीय पृष्ठभूमि एवं संपूर्ण विधि पढ़ें",
      inDepthSub: "विस्तृत शास्त्रोक्त जानकारी देखने हेतु टैप करें",
      about: "पूजा के बारे में",
      why: "यह पूजा क्यों और कब की जाती है",
      arrange: "परिवार द्वारा आवश्यक तैयारी",
      arrangeSub: "पूजा सत्र से पूर्व हम सामान्य सुपरमार्केट में आसानी से मिलने वाली सामग्री की सरल सूची भेजते हैं।",
      itemsReq: "आवश्यक सामग्री:",
      flow: "लाइव पूजा सत्र कैसे संपन्न होता है",
      dakshinaLabel: "दक्षिणा: हमें WhatsApp पर संदेश भेजें",
      bookTitle: "यह पूजा बुक करें",
      bookSub: "आपके समय अनुसार लाइव Google Meet मार्गदर्शन।",
      nameLabel: "आपका पूरा नाम",
      tzLabel: "आपका शहर / टाइमज़ोन",
      whatsappBtn: "WhatsApp पर परामर्श लें"
    },
    mr: {
      back: "पूजा यादीवर परत जा",
      badge: "शास्त्रशुद्ध वैदिक विधी",
      atAGlance: "विधी थोडक्यात माहिती",
      duration: "६० - ९० मिनिटे",
      languages: "मराठी · English · हिन्दी",
      prep: "घरातील साधे साहित्य",
      bestFor: "कौटुंबिक सुख-शांती",
      timelineTitle: "थेट पूजा सत्र कसे चालते?",
      steps: [
        { num: "०१", title: "सगोत्र कौटुंबिक संकल्प", desc: "कुटुंबातील सर्वांच्या नावे व गोत्रासह विधिवत संकल्प" },
        { num: "०२", title: "ध्यान व देव आवाहन", desc: "घरच्या देवघरात देवतांचे विधिवत आवाहन व प्रतिष्ठापना" },
        { num: "०३", title: "अभिषेक व मंत्रपठण", desc: "शुद्ध संस्कृत मंत्रोच्चारासह गुरुजींचे प्रत्यक्ष मार्गदर्शन" },
        { num: "०४", title: "महाआरती व आशीर्वचन", desc: "आरती, पुष्पांजली व संपूर्ण कुटुंबाला विशेष आशीर्वाद" }
      ],
      inDepthToggle: "विधीची शास्त्रीय पार्श्वभूमी व सविस्तर माहिती",
      inDepthSub: "सविस्तर शास्त्रोक्त माहिती वाचण्यासाठी येथे टॅप करा",
      about: "विधीबद्दल सविस्तर माहिती",
      why: "हा विधी का आणि केव्हा केला जातो",
      arrange: "कुटुंबाने काय तयारी करावी",
      arrangeSub: "पूजा सुरू होण्यापूर्वी आम्ही स्थानिक सुपरमार्केटमध्ये सहज मिळणाऱ्या पर्यायी साहित्याची यादी पाठवतो.",
      itemsReq: "लागणारे साहित्य:",
      flow: "थेट पूजा सत्र कसे चालते",
      dakshinaLabel: "दक्षिणा: आम्हाला WhatsApp वर मेसेज करा",
      bookTitle: "हा विधी बुक करा",
      bookSub: "स्थानिक वेळेनुसार थेट Google Meet मार्गदर्शन.",
      nameLabel: "आपले पूर्ण नाव",
      tzLabel: "आपले शहर / टाइमझोन",
      whatsappBtn: "WhatsApp वर चर्चा करा"
    }
  }[language] || t.en;

  return (
    <div className="ritual-detail-page animate-fade" style={{ background: '#FAF6F0', minHeight: '100vh' }}>
      
      {/* ── 1. HERO BANNER ───────────────────────────────── */}
      <section 
        className="ritual-hero"
        style={{
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)',
          padding: '4rem 1rem 3.5rem',
          color: '#FFFDF5',
          borderBottom: '1px solid var(--accent-gold-border)'
        }}
      >
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Link to="/catalog" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', textDecoration: 'none', fontSize: '0.86rem', fontWeight: '700', marginBottom: '1.25rem' }}>
            <ArrowLeft size={16} />
            <span>{t.back}</span>
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ width: '74px', height: '74px', borderRadius: '18px', background: 'rgba(212, 175, 55, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-gold-border)', flexShrink: 0 }}>
              {renderRitualIcon(ritual.id)}
            </div>

            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(212,175,55,0.18)', padding: '0.3rem 0.9rem', borderRadius: '50px', border: '1px solid rgba(212,175,55,0.35)', color: '#FCD34D', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                <Sparkles size={13} />
                <span>{t.badge}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', lineHeight: '1.2' }}>
                {ritual.title}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.02rem', margin: 0, maxWidth: '640px', lineHeight: '1.55' }}>
                {ritual.tagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. AT A GLANCE ICON CHIPS ──────────────────────── */}
      <section style={{ padding: '2.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <div 
            style={{ 
              background: '#FFFFFF', 
              borderRadius: '20px', 
              border: '1.5px solid rgba(212,175,55,0.3)', 
              padding: '1.35rem 1.5rem', 
              boxShadow: '0 8px 25px rgba(42,14,8,0.05)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              alignItems: 'center'
            }}
          >
            {/* Chip 1: Duration */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Duration</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.duration}</div>
              </div>
            </div>

            {/* Chip 2: Languages */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Languages size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Languages</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.languages}</div>
              </div>
            </div>

            {/* Chip 3: Materials */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShoppingBag size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Altar Prep</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.prep}</div>
              </div>
            </div>

            {/* Chip 4: Dakshina */}
            <a 
              href="https://wa.me/918600671512" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', background: 'rgba(212,175,55,0.1)', padding: '0.65rem 0.85rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', textDecoration: 'none' }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', color: '#B45309', fontWeight: '800', textTransform: 'uppercase' }}>Dakshina</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08', lineHeight: 1.2 }}>
                  {t.dakshinaLabel}
                </div>
              </div>
            </a>
          </div>

        </div>
      </section>

      {/* ── 3. PUJA TIME ZONE CONVERTER ── */}
      <PujaTimeConverter 
        ritualName={ritual.title}
        onSelectLocation={handleSelectTimezone}
      />

      {/* ── 4. CORE DETAILS & TIMELINE LAYOUT ──────────────── */}
      <section className="section-padding" style={{ padding: '3rem 1rem' }}>
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '2.5rem', alignItems: 'start' }} className="ritual-grid-wrap">
            
            {/* Left Column: Visual Session Timeline & Collapsible Details */}
            <div>
              
              {/* Visual 4-Step Timeline Card */}
              <div style={{ background: '#FFFFFF', borderRadius: '22px', border: '1.5px solid rgba(212,175,55,0.35)', padding: 'clamp(1.25rem, 3vw, 2.25rem)', boxShadow: '0 8px 30px rgba(42,14,8,0.05)', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 1.25rem', fontWeight: '800' }}>
                  {t.timelineTitle}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                  {t.steps.map((st, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                      <div style={{ width: '38px', height: '38px', borderRadius: '12px', background: 'rgba(212,175,55,0.15)', color: '#B45309', fontWeight: '900', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'var(--font-heading)' }}>
                        {st.num}
                      </div>
                      <div style={{ paddingTop: '0.2rem' }}>
                        <div style={{ fontWeight: '800', fontSize: '0.98rem', color: '#2A0E08', marginBottom: '0.15rem' }}>
                          {st.title}
                        </div>
                        <div style={{ color: '#5C4E43', fontSize: '0.86rem', lineHeight: '1.5' }}>
                          {st.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collapsible Deep Shastra Context (Preserved for SEO/Prerender in DOM) */}
              <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1.5px solid rgba(212,175,55,0.3)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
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
                  <div style={{ padding: '0 1.4rem 1.5rem', borderTop: '1px solid rgba(212,175,55,0.18)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    
                    {/* About */}
                    <div style={{ marginTop: '1.25rem' }}>
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', margin: '0 0 0.5rem', fontFamily: 'var(--font-heading)' }}>{t.about}</h4>
                      <p style={{ color: '#5C4E43', fontSize: '0.92rem', lineHeight: '1.65', margin: 0 }}>{ritual.description}</p>
                    </div>

                    {/* Why and When */}
                    <div>
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', margin: '0 0 0.5rem', fontFamily: 'var(--font-heading)' }}>{t.why}</h4>
                      <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-gold)' }}>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>{ritual.whyNeeded || ritual.hook}</p>
                      </div>
                    </div>

                    {/* Preparation */}
                    <div>
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', margin: '0 0 0.5rem', fontFamily: 'var(--font-heading)' }}>{t.arrange}</h4>
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '0 0 0.75rem' }}>{t.arrangeSub}</p>
                      <div style={{ background: 'var(--accent-gold-light)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--accent-gold-border)' }}>
                        <div style={{ color: '#7A5B0B', fontWeight: '700', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{t.itemsReq}</div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: 0 }}>{ritual.whatsRequired}</p>
                      </div>
                    </div>

                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Sticky Quick Booking Card */}
            <div>
              <div 
                style={{ 
                  background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', 
                  border: '1.5px solid var(--accent-gold-border)',
                  borderRadius: '22px',
                  padding: '1.75rem',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
                  position: 'sticky',
                  top: '90px'
                }}
              >
                <Sparkles size={24} color="#D4AF37" style={{ marginBottom: '0.65rem' }} />
                
                <h3 style={{ fontSize: '1.35rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem' }}>
                  {t.bookTitle}
                </h3>
                
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.88rem', margin: '0 0 1.25rem', lineHeight: '1.5' }}>
                  {t.bookSub}
                </p>

                {/* Dakshina WhatsApp Chip */}
                <a 
                  href="https://wa.me/918600671512" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ display: 'block', textDecoration: 'none', background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', padding: '0.75rem 1rem', marginBottom: '1.25rem' }}
                >
                  <div style={{ fontSize: '0.74rem', color: '#FCD34D', fontWeight: '700', textTransform: 'uppercase' }}>
                    Dakshina
                  </div>
                  <div style={{ fontSize: '0.98rem', fontWeight: '700', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: 1.3, marginTop: '0.2rem' }}>
                    {t.dakshinaLabel}
                  </div>
                </a>

                <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: '#D4AF37', fontWeight: '700', marginBottom: '0.3rem' }}>{t.nameLabel}</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Ananya & Family"
                      value={bookingName}
                      onChange={e => setBookingName(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', background: 'rgba(255,255,255,0.08)', color: '#FFFDF5', border: '1px solid rgba(255,255,255,0.2)', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.9rem', outline: 'none' }}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: '#D4AF37', fontWeight: '700', marginBottom: '0.3rem' }}>{t.tzLabel}</label>
                    <input 
                      type="text" 
                      placeholder="e.g. San Jose (PST) / London (GMT)"
                      value={bookingTimezone}
                      onChange={e => setBookingTimezone(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', background: 'rgba(255,255,255,0.08)', color: '#FFFDF5', border: '1px solid rgba(255,255,255,0.2)', padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.9rem', outline: 'none' }}
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn-saffron-primary" 
                    style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', minHeight: '48px', fontSize: '0.95rem' }}
                  >
                    <MessageSquare size={18} />
                    <span>{t.whatsappBtn}</span>
                  </button>
                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ── SACRED CONTACT SUITE ────────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 860px) {
          .ritual-grid-wrap {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
}
