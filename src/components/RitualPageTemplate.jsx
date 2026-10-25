import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, CheckCircle, ArrowLeft, Sparkles } from 'lucide-react';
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
  const { countryData } = usePricing();
  const whatsappUrl = `https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(ritual.title)}%20ceremony%20(${countryData.name}%20-%20${countryData.displayPrice}).`;

  const sessionGuideLabels = {
    en: 'One live video-guided session, guided by VKVV Pandit',
    mr: 'VKVV पंडित यांच्या थेट मार्गदर्शनाखाली १ सत्र',
    hi: 'VKVV पंडित के लाइव मार्गदर्शन में १ सत्र'
  };
  const sessionGuideLabel = sessionGuideLabels[language] || sessionGuideLabels.en;

  const [bookingName, setBookingName] = useState('');
  const [bookingTimezone, setBookingTimezone] = useState('');
  const [bookingSaved, setBookingSaved] = useState(false);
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
      back: "Back to Sacred Milestones",
      badge: "Authentic Vedic Vidhi",
      about: "About the Ritual",
      why: "Why and When It is Performed",
      arrange: "What Your Family Needs to Arrange",
      arrangeSub: "Before the session starts, we provide simple grocery item substitutes easily available in the USA, UK, Canada, or Australia.",
      itemsReq: "Items Required:",
      flow: "How the Live Session Works",
      flowDesc: "Your family connects with our Brahmin Pandit via HD video call. Pandit leads every member through Sankalp, mantra chanting, and Aarti with real-time feedback.",
      bookTitle: "Book This Ceremony",
      bookSub: "Connect with our Pandit on WhatsApp to align on your local time zone (PST, EST, GMT, AEST) and receive altar prep instructions.",
      nameLabel: "Your Full Name",
      tzLabel: "Your City / Timezone",
      whatsappBtn: "Inquire on WhatsApp"
    },
    hi: {
      back: "पवित्र संस्कारों की सूची पर वापस जाएं",
      badge: "प्रामाणिक वैदिक विधि",
      about: "पूजा के बारे में",
      why: "यह पूजा क्यों और कब की जाती है",
      arrange: "परिवार द्वारा आवश्यक तैयारी",
      arrangeSub: "पूजा सत्र से पूर्व हम सामान्य सुपरमार्केट में आसानी से मिलने वाली सामग्री की सरल सूची भेजते हैं।",
      itemsReq: "आवश्यक सामग्री:",
      flow: "लाइव पूजा सत्र कैसे संपन्न होता है",
      flowDesc: "आपका परिवार HD वीडियो कॉल के माध्यम से पंडित जी से जुड़ता है। पंडित जी परिवार के प्रत्येक सदस्य को संकल्प, मंत्रोच्चार और आरती में मार्गदर्शन करते हैं।",
      bookTitle: "यह पूजा बुक करें",
      bookSub: "अपने स्थानीय समय क्षेत्र (PST, EST, GMT, AEST) और वेदी तैयारी के मार्गदर्शन हेतु WhatsApp पर पंडित जी से जुड़ें।",
      nameLabel: "आपका पूरा नाम",
      tzLabel: "आपका शहर / टाइमज़ोन",
      whatsappBtn: "WhatsApp पर परामर्श लें"
    },
    mr: {
      back: "पवित्र विधींच्या यादीवर परत जा",
      badge: "शास्त्रशुद्ध वैदिक विधी",
      about: "विधीबद्दल सविस्तर माहिती",
      why: "हा विधी का आणि केव्हा केला जातो",
      arrange: "कुटुंबाने काय तयारी करावी",
      arrangeSub: "पूजा सुरू होण्यापूर्वी आम्ही स्थानिक सुपरमार्केटमध्ये सहज मिळणाऱ्या पर्यायी साहित्याची यादी पाठवतो.",
      itemsReq: "लागणारे साहित्य:",
      flow: "थेट पूजा सत्र कसे चालते",
      flowDesc: "तुमचे कुटुंब HD व्हिडिओ कॉलद्वारे गुरुजींशी जोडले जाते. गुरुजी कुटुंबातील प्रत्येकाला संकल्प, मंत्रोच्चार आणि आरतीचे थेट मार्गदर्शन करतात.",
      bookTitle: "हा विधी बुक करा",
      bookSub: "तुमच्या स्थानिक वेळेनुसार (PST, EST, GMT, AEST) आणि साहित्याच्या माहितीसाठी WhatsApp वर गुरुजींशी संपर्क साधा.",
      nameLabel: "आपले पूर्ण नाव",
      tzLabel: "आपले शहर / टाइमझोन",
      whatsappBtn: "WhatsApp वर चर्चा करा"
    }
  }[language] || t.en;

  return (
    <div className="ritual-detail-page animate-fade">
      {/* Hero Banner */}
      <section className="ritual-hero">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/catalog" className="back-link">
            <ArrowLeft size={16} />
            <span>{t.back}</span>
          </Link>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'rgba(212, 175, 55, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent-gold-border)' }}>
              {renderRitualIcon(ritual.id)}
            </div>

            <div>
              <span className="badge-sacred" style={{ marginBottom: '0.5rem' }}>{t.badge}</span>
              <h1 className="ritual-title">{ritual.title}</h1>
              <p className="ritual-subtitle">{ritual.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Puja Time Zone Converter */}
      <PujaTimeConverter 
        ritualName={ritual.title}
        onSelectLocation={handleSelectTimezone}
      />

      {/* Core details layout */}
      <section className="ritual-body section-padding" style={{ background: '#FAF6F0' }}>
        <div className="container ritual-body-grid">
          {/* Main Content Column */}
          <div className="ritual-main-column">
            
            {/* About the ritual */}
            <div className="sacred-card" style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>{t.about}</h2>
              <MarigoldDivider className="my-4" />
              <p className="ritual-description-para">{ritual.description}</p>
            </div>

            {/* Why and when */}
            <div className="sacred-card" style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>{t.why}</h2>
              <MarigoldDivider className="my-4" />
              <div style={{ background: 'var(--bg-primary)', padding: '1.25rem', borderRadius: '12px', borderLeft: '4px solid var(--accent-gold)' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.65' }}>{ritual.whyNeeded || ritual.hook}</p>
              </div>
            </div>

            {/* Preparation / NRI Samagri */}
            <div className="sacred-card" style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>{t.arrange}</h2>
              <MarigoldDivider className="my-4" />
              <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '1.25rem', fontWeight: '500' }}>
                {t.arrangeSub}
              </p>
              <div style={{ background: 'var(--accent-gold-light)', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.25rem', border: '1px solid var(--accent-gold-border)' }}>
                <h4 style={{ color: '#7A5B0B', marginBottom: '0.4rem', fontFamily: 'var(--font-subheading)' }}>{t.itemsReq}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem' }}>{ritual.whatsRequired}</p>
              </div>
            </div>

            {/* Session Flow */}
            <div className="sacred-card">
              <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>{t.flow}</h2>
              <MarigoldDivider className="my-4" />
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>{ritual.sessionFlow || t.flowDesc}</p>
            </div>

          </div>

          {/* Sidebar Booking CTA card */}
          <div className="ritual-sidebar-column">
            <div className="sacred-card-dark sticky-booking-card" style={{ background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', border: '1px solid var(--accent-gold-border)' }}>
              <Sparkles size={28} color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
              <h3 style={{ fontSize: '1.4rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
                {t.bookTitle}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: '1.55' }}>
                {t.bookSub}
              </p>

              {/* Warm Regional Pricing Indicator */}
              <div 
                style={{ 
                  background: 'rgba(212,175,55,0.12)', 
                  border: '1px solid rgba(212,175,55,0.3)', 
                  borderRadius: '12px', 
                  padding: '0.9rem 1rem', 
                  marginBottom: '1.25rem' 
                }}
              >
                <div style={{ fontSize: '0.8rem', color: '#FCD34D', fontWeight: '700', marginBottom: '0.35rem' }}>
                  {sessionGuideLabel}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="price-detect-lock" style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFFDF5', fontFamily: 'var(--font-heading)' }}>
                    {countryData.displayPrice}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)' }}>
                    / session ({countryData.name})
                  </span>
                </div>
              </div>
              
              <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', color: '#D4AF37', fontWeight: 'bold' }}>{t.nameLabel}</label>
                  <input 
                    type="text" 
                    className="form-control"
                    placeholder="e.g. Ananya & Family"
                    value={bookingName}
                    onChange={e => setBookingName(e.target.value)}
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFDF5', border: '1px solid rgba(255,255,255,0.2)' }}
                    required
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', color: '#D4AF37', fontWeight: 'bold' }}>{t.tzLabel}</label>
                  <input 
                    type="text" 
                    className="form-control"
                    placeholder="e.g. San Jose (PST) / London (GMT)"
                    value={bookingTimezone}
                    onChange={e => setBookingTimezone(e.target.value)}
                    style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFDF5', border: '1px solid rgba(255,255,255,0.2)' }}
                    required
                  />
                </div>

                <button type="submit" className="btn-saffron-primary" style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}>
                  <MessageSquare size={18} />
                  <span>{t.whatsappBtn}</span>
                </button>
              </form>

            </div>
          </div>
        </div>
      </section>

      {/* ── SACRED CONTACT & CHANNELS SUITE ────────────────── */}
      <SacredContactSuite />

      <style>{`
        .ritual-hero {
          background: linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%);
          padding: 4rem 0 3.5rem;
          color: #FFFDF5;
          border-bottom: 1px solid var(--accent-gold-border);
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #D4AF37;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1rem;
          text-decoration: none;
        }
        .ritual-title {
          font-size: clamp(2rem, 3.5vw, 3rem);
          color: #FFFDF5;
          font-family: var(--font-heading);
        }
        .ritual-subtitle {
          color: rgba(255,255,255,0.85);
          font-size: 1.1rem;
          margin-top: 0.3rem;
        }
        .ritual-body-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3.5rem;
          align-items: start;
        }
        @media (max-width: 992px) {
          .ritual-body-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
}
