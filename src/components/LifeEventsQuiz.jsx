import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home as HomeIcon, 
  Baby, 
  Sparkles, 
  Briefcase, 
  Flame, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';
import { openWhatsApp } from '../services/leadService';

export default function LifeEventsQuiz() {
  const { language } = useLanguage();
  const { season, offer, isOfferActive, offerPricing } = useSeason();
  const lang = language === 'hi' || language === 'mr' ? language : 'en';

  const [selectedId, setSelectedId] = useState('home');

  const quizContent = {
    en: {
      badge: "Quick Occasion Finder",
      title: "What's the Sacred Occasion?",
      subtitle: "Tap your milestone to see the recommended Vedic ceremony in seconds.",
      durationLabel: "Duration",
      prepLabel: "Prep",
      dakshinaLabel: "Dakshina",
      dakshinaWhatsApp: "Message on WhatsApp",
      ctaWhatsApp: "Book on WhatsApp",
      viewDetails: "View Full Vidhi",
      occasions: [
        {
          id: 'home',
          icon: <HomeIcon size={22} />,
          title: "New Home",
          sub: "Griha Pravesh",
          ritual: "Griha Pravesh & Vastu Shanti",
          tagline: "Purify negative energy and invite Maha Lakshmi into your new residence.",
          duration: "60 - 90 min",
          prep: "Pantry Staples (Fruits, Ghee, Flowers)",
          route: "/ritual/vastu-shanti",
          waText: "Namaste VKVV Pandit. We are planning a Griha Pravesh / Vastu Shanti for our new home. Please guide us with the auspicious Muhurat and live video guidance."
        },
        {
          id: 'baby',
          icon: <Baby size={22} />,
          title: "New Baby / Birthday",
          sub: "Ayushya & Blessings",
          ritual: "Janmotsav & Ayushya Homam",
          tagline: "Vedic blessings, Nakshatra chanting, and health prayers for your child or loved one.",
          duration: "45 - 60 min",
          prep: "Simple Altar (Diya, Rice, Sweet Prasad)",
          route: "/birthday",
          waText: "Namaste VKVV Pandit. We would like to celebrate a Vedic Birthday / Janmotsav Puja with Ayushya blessings for our family. Please share details."
        },
        {
          id: 'career',
          icon: <Briefcase size={22} />,
          title: "New Job / Success",
          sub: "Satyanarayan Katha",
          ritual: "Shri Satyanarayan Puja & Katha",
          tagline: "Traditional thanksgiving ceremony for new beginnings, promotions, and family prosperity.",
          duration: "60 - 75 min",
          prep: "Panchamrit, Banana Sheera Prasad, Flowers",
          route: "/ritual/satyanarayan",
          waText: "Namaste VKVV Pandit. We would like to perform Shri Satyanarayan Puja for family prosperity and new career beginnings. Please guide us."
        },
        {
          id: 'festival',
          icon: <Sparkles size={22} />,
          title: season.isFestival ? season.label.en : "Seasonal & Festivals",
          sub: season.isFestival ? `${offer.badgeText.en} Active` : "Ganpati, Navratri & More",
          ritual: season.hero.en.defaultRitual,
          tagline: season.hero.en.subtitle,
          duration: "45 - 75 min",
          prep: "Pantry Staples (Fruits, Ghee, Flowers, Diya)",
          route: season.spotlightRoute || "/pricing",
          waText: season.hero.en.whatsappText
        },
        {
          id: 'ancestor',
          icon: <Flame size={22} />,
          title: "Ancestral Peace",
          sub: "Shraddha & Tarpan",
          ritual: "Pitru Tarpan & Shraddha Vidhi",
          tagline: "Honoring ancestral lineage with pure Sanskrit Gotra Vidhi, peace, and gratitude.",
          duration: "45 - 60 min",
          prep: "Water, Black Sesame, Kusha grass / Ring",
          route: "/ritual/shraddha",
          waText: "Namaste VKVV Pandit. We need guidance for ancestral Pitru Tarpan / Shraddha rituals with our family Gotra. Please assist."
        },
        {
          id: 'peace',
          icon: <ShieldAlert size={22} />,
          title: "Health & Obstacles",
          sub: "Rudrabhishek & Shanti",
          ritual: "Shiva Rudrabhishek & Shanti Paat",
          tagline: "Powerful Vedic vibrations to remove planetary obstacles and bring physical vitality.",
          duration: "60 - 90 min",
          prep: "Milk, Honey, Belpatra / Green Leaves",
          route: "/ritual/shanti-paat",
          waText: "Namaste VKVV Pandit. We would like to perform Shiva Rudrabhishek / Shanti Paat for health and peace of mind. Please guide us."
        }
      ]
    },
    hi: {
      badge: "त्वरित प्रसंग चयन",
      title: "आपका पावन प्रसंग क्या है?",
      subtitle: "अपनी आवश्यकता चुनें और मात्र कुछ पलों में अनुशंसित वैदिक पूजा देखें।",
      durationLabel: "समय",
      prepLabel: "सामग्री",
      dakshinaLabel: "दक्षिणा",
      dakshinaWhatsApp: "WhatsApp पर संदेश भेजें",
      ctaWhatsApp: "WhatsApp पर बुक करें",
      viewDetails: "विधि देखें",
      occasions: [
        {
          id: 'home',
          icon: <HomeIcon size={22} />,
          title: "नया घर",
          sub: "गृह प्रवेश",
          ritual: "गृह प्रवेश एवं वास्तु शांति पूजा",
          tagline: "घर से नकारात्मक ऊर्जा दूर कर महालक्ष्मी का शुभ आगमन करें।",
          duration: "६० - ९० मिनट",
          prep: "दैनिक फल, घी, ताजे फूल",
          route: "/ritual/vastu-shanti",
          waText: "नमस्ते VKVV पंडित जी। हम अपने नए घर के लिए गृह प्रवेश / वास्तु शांति पूजा कराना चाहते हैं। कृपया शुभ मुहूर्त बताएं।"
        },
        {
          id: 'baby',
          icon: <Baby size={22} />,
          title: "जन्मदिन / बालक",
          sub: "दीर्घायु आशीर्वाद",
          ritual: "जन्मोत्सव एवं आयुष्य होमम",
          tagline: "पारिवारिक सदस्य एवं बच्चों के लिए नक्षत्र शांति एवं स्वास्थ्य प्रार्थना।",
          duration: "४५ - ६० मिनट",
          prep: "दीपक, अक्षत, मिष्ठान्न",
          route: "/birthday",
          waText: "नमस्ते VKVV पंडित जी। हम जन्मदिन पर वैदिक जन्मोत्सव पूजा एवं आयुष्य आशीर्वाद कराना चाहते हैं।"
        },
        {
          id: 'career',
          icon: <Briefcase size={22} />,
          title: "नौकरी / उन्नति",
          sub: "सत्यनारायण कथा",
          ritual: "श्री सत्यनारायण महापूजा एवं कथा",
          tagline: "पारिवारिक सुख-शांति एवं कार्य-व्यापार में सफलता हेतु पारंपरिक पूजा।",
          duration: "६० - ७५ मिनट",
          prep: "पंचामृत, पंजीरी/शीरा प्रसाद, पुष्प",
          route: "/ritual/satyanarayan",
          waText: "नमस्ते VKVV पंडित जी। हम पारिवारिक समृद्धि हेतु श्री सत्यनारायण पूजा करना चाहते हैं।"
        },
        {
          id: 'festival',
          icon: <Sparkles size={22} />,
          title: season.isFestival ? season.label.hi : "पर्व व विशेष पूजा",
          sub: season.isFestival ? `${offer.badgeText.hi} सक्रिय` : "गणपति, नवरात्रि व अन्य",
          ritual: season.hero.hi.defaultRitual,
          tagline: season.hero.hi.subtitle,
          duration: "४५ - ७५ मिनट",
          prep: "दैनिक फल, घी, दीपक, पुष्प",
          route: season.spotlightRoute || "/pricing",
          waText: season.hero.hi.whatsappText
        },
        {
          id: 'ancestor',
          icon: <Flame size={22} />,
          title: "पितृ शांति",
          sub: "श्राद्ध एवं तर्पण",
          ritual: "पितृ तर्पण एवं श्राद्ध विधि",
          tagline: "सगोत्र वैदिक विधि द्वारा पूर्वजों के प्रति आदर एवं शांति तर्पण।",
          duration: "४५ - ६० मिनट",
          prep: "जल, काले तिल, कुश/अंगूठी",
          route: "/ritual/shraddha",
          waText: "नमस्ते VKVV पंडित जी। हमें पितृ तर्पण एवं श्राद्ध विधि हेतु सगोत्र मार्गदर्शन चाहिए।"
        },
        {
          id: 'peace',
          icon: <ShieldAlert size={22} />,
          title: "स्वास्थ्य व शांति",
          sub: "रुद्राभिषेक",
          ritual: "पावन रुद्राभिषेक एवं शांति पाठ",
          tagline: "कष्ट निवारण, आरोग्य वृद्धि एवं मानसिक शांति हेतु वैदिक अभिषेक।",
          duration: "६० - ९० मिनट",
          prep: "दूध, शहद, बेलपत्र/पत्ते",
          route: "/ritual/shanti-paat",
          waText: "नमस्ते VKVV पंडित जी। हम स्वास्थ्य एवं शांति हेतु पावन रुद्राभिषेक कराना चाहते हैं।"
        }
      ]
    },
    mr: {
      badge: "सुलभ प्रसंग निवड",
      title: "आपला शुभ प्रसंग कोणता आहे?",
      subtitle: "एका टॅपमध्ये आपल्यासाठी योग्य वैदिक पूजा आणि माहिती निवडा.",
      durationLabel: "कालावधी",
      prepLabel: "तयारी",
      dakshinaLabel: "दक्षिणा",
      dakshinaWhatsApp: "WhatsApp वर संपर्क साधा",
      ctaWhatsApp: "WhatsApp वर बुक करा",
      viewDetails: "सविस्तर विधी",
      occasions: [
        {
          id: 'home',
          icon: <HomeIcon size={22} />,
          title: "नवीन घर",
          sub: "गृहप्रवेश",
          ritual: "गृहप्रवेश व वास्तू शांती पूजा",
          tagline: "घरातील नकारात्मकता दूर करून सुख-समृद्धी व महालक्ष्मीची कृपा प्राप्त करा.",
          duration: "६० - ९० मिनिटे",
          prep: "घरातील साहित्य (फळे, तूप, फुले)",
          route: "/ritual/vastu-shanti",
          waText: "नमस्ते VKVV पंडित. आम्ही आमच्या नवीन घरासाठी गृहप्रवेश व वास्तू शांती पूजा करू इच्छितो. कृपया मार्गदर्शन करा."
        },
        {
          id: 'baby',
          icon: <Baby size={22} />,
          title: "वाढदिवस / बालक",
          sub: "दीर्घायुष्य आशीर्वाद",
          ritual: "जन्मोत्सव व आयुष्य होम",
          tagline: "मुलांच्या व कुटुंबाच्या उत्तम आरोग्यासाठी व दीर्घायुष्यासाठी वैदिक आशीर्वाद.",
          duration: "४५ - ६० मिनिटे",
          prep: "देवघरातील दिवा, तांदूळ, गोड नैवेद्य",
          route: "/birthday",
          waText: "नमस्ते VKVV पंडित. आम्ही वाढदिवसानिमित्त जन्मोत्सव पूजा व आयुष्य आशीर्वाद घेऊ इच्छितो."
        },
        {
          id: 'career',
          icon: <Briefcase size={22} />,
          title: "नोकरी / यश",
          sub: "सत्यनारायण पूजा",
          ritual: "श्री सत्यनारायण महापूजा व कथा",
          tagline: "नवीन नोकरी, व्यवसाय वृद्धी व कुटुंबाच्या मांगल्यासाठी सत्यनारायण पूजा.",
          duration: "६० - ७५ मिनिटे",
          prep: "पंचामृत, शिरा प्रसाद, फुले",
          route: "/ritual/satyanarayan",
          waText: "नमस्ते VKVV पंडित. आम्ही कुटुंबाच्या सौख्यासाठी श्री सत्यनारायण पूजा करू इच्छितो."
        },
        {
          id: 'festival',
          icon: <Sparkles size={22} />,
          title: season.isFestival ? season.label.mr : "सण व विशेष पूजा",
          sub: season.isFestival ? `${offer.badgeText.mr} सुरू` : "गणपती, नवरात्र व इतर",
          ritual: season.hero.mr.defaultRitual,
          tagline: season.hero.mr.subtitle,
          duration: "४५ - ७५ मिनिटे",
          prep: "फळे, तूप, दिवा, ताजी फुले",
          route: season.spotlightRoute || "/pricing",
          waText: season.hero.mr.whatsappText
        },
        {
          id: 'ancestor',
          icon: <Flame size={22} />,
          title: "पितृ शांती",
          sub: "श्राद्ध व तर्पण",
          ritual: "पितृ तर्पण व श्राद्ध विधी",
          tagline: "सगोत्र वैदिक मंत्रांसह पूर्वजांचे स्मरण व श्रद्धापूर्वक तर्पण विधी.",
          duration: "४५ - ६० मिनिटे",
          prep: "पाणी, काळे तीळ, दर्भ/अंगठी",
          route: "/ritual/shraddha",
          waText: "नमस्ते VKVV पंडित. आम्हाला पितृ तर्पण व श्राद्धासाठी सगोत्र मार्गदर्शन हवे आहे."
        },
        {
          id: 'peace',
          icon: <ShieldAlert size={22} />,
          title: "आरोग्य व शांती",
          sub: "रुद्राभिषेक",
          ritual: "पावन रुद्राभिषेक व शांती पाठ",
          tagline: "आरोग्य प्राप्ती, ग्रहपीडा निवारण आणि मनःशांतीसाठी प्रभावी वैदिक मंत्रपठण.",
          duration: "६० - ९० मिनिटे",
          prep: "दूध, मध, बेलाची पाने",
          route: "/ritual/shanti-paat",
          waText: "नमस्ते VKVV पंडित. आम्ही आरोग्य व शांतीसाठी रुद्राभिषेक करू इच्छितो."
        }
      ]
    }
  }[language] || {};

  const currentOccasions = quizContent.occasions || [];
  const activeItem = currentOccasions.find(o => o.id === selectedId) || currentOccasions[0];

  const handleSelectOccasion = (id) => {
    setSelectedId(id);
    trackGenerateLead({
      lead_type: 'life_events_finder_click',
      form_name: 'life_events_quiz',
      ritual_name: id,
      transport_type: 'beacon'
    });
  };

  const handleWhatsAppBooking = (item) => {
    let msg = item.waText;
    if (item.id === 'festival') {
      const priceNote = isOfferActive
        ? `${offerPricing.name} - First puja ${offerPricing.firstPujaDisplay}`
        : `${offerPricing.name} - ${offerPricing.regularDisplay}`;
      msg = `${season.hero[lang]?.whatsappText || item.waText} (${priceNote})`;
    }
    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(msg)}`;
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: `Life Events Quiz: ${item.ritual}`,
      button_location: 'life_events_quiz_card',
      transport_type: 'beacon'
    });
    openWhatsApp(waUrl);
  };

  return (
    <section className="life-events-quiz-section" style={{ padding: '3.5rem 0', background: 'linear-gradient(180deg, #1A0B07 0%, #120704 100%)', color: '#FFFDF5', borderTop: '1px solid rgba(212,175,55,0.25)', borderBottom: '1px solid rgba(212,175,55,0.25)' }}>
      <div className="container" style={{ maxWidth: '1060px', margin: '0 auto', padding: '0 1rem' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.35)', color: '#FCD34D', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            <Sparkles size={14} color="#F59E0B" />
            <span>{quizContent.badge}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: '0 0 0.5rem', lineHeight: '1.2' }}>
            {quizContent.title}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.98rem', maxWidth: '580px', margin: '0 auto', lineHeight: '1.5' }}>
            {quizContent.subtitle}
          </p>
        </div>

        {/* 1-Tap Occasion Selector Tiles */}
        <div className="occasion-tiles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
          {currentOccasions.map((occ) => {
            const isSelected = occ.id === selectedId;
            return (
              <button
                key={occ.id}
                type="button"
                onClick={() => handleSelectOccasion(occ.id)}
                className={`occasion-tile-btn ${isSelected ? 'active' : ''}`}
                style={{
                  background: isSelected ? 'linear-gradient(135deg, rgba(212,175,55,0.28) 0%, rgba(180,83,9,0.35) 100%)' : 'rgba(255,255,255,0.04)',
                  border: isSelected ? '1.5px solid #F59E0B' : '1px solid rgba(212,175,55,0.2)',
                  borderRadius: '16px',
                  padding: '1rem 0.65rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isSelected ? '0 8px 24px rgba(245,158,11,0.22)' : 'none',
                  minHeight: '100px',
                  justifyContent: 'center',
                  outline: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  touchAction: 'manipulation'
                }}
              >
                <div style={{ color: isSelected ? '#FCD34D' : '#D4AF37', marginBottom: '0.45rem' }}>
                  {occ.icon}
                </div>
                <div style={{ color: '#FFFDF5', fontSize: '0.88rem', fontWeight: '700', lineHeight: '1.2', marginBottom: '0.2rem' }}>
                  {occ.title}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem' }}>
                  {occ.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Recommendation Card (Animated) */}
        {activeItem && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'linear-gradient(145deg, #240E07 0%, #180905 100%)',
                border: '1.5px solid rgba(212,175,55,0.4)',
                borderRadius: '22px',
                padding: 'clamp(1.25rem, 3.5vw, 2.25rem)',
                boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Top Row: Ritual Name & Country-Locked Price */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid rgba(212,175,55,0.18)', paddingBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#F59E0B', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.35rem' }}>
                    <CheckCircle2 size={13} />
                    <span>Recommended Vedic Vidhi</span>
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.85rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: 0 }}>
                    {activeItem.ritual}
                  </h3>
                </div>

                {activeItem.id === 'festival' ? (
                  <div style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', padding: '0.5rem 1rem', textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: '#FCD34D', fontWeight: '700' }}>
                      {quizContent.dakshinaLabel} ({offerPricing.name})
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: '800', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: 1.1 }}>
                      <span>{isOfferActive ? offerPricing.firstPujaDisplay : offerPricing.regularDisplay}</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', padding: '0.5rem 0.85rem', textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: '#FCD34D', fontWeight: '700' }}>
                      {quizContent.dakshinaLabel}
                    </div>
                    <a
                      href={`https://wa.me/918600671512?text=${encodeURIComponent(activeItem.waText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.82rem', fontWeight: '700', color: '#FCD34D', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}
                    >
                      <MessageSquare size={13} />
                      <span>{quizContent.dakshinaWhatsApp}</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Tagline */}
              <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.98rem', lineHeight: '1.6', margin: '0 0 1.25rem' }}>
                {activeItem.tagline}
              </p>

              {/* 2 Quick Info Chips */}
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', padding: '0.4rem 0.85rem', borderRadius: '50px', fontSize: '0.82rem', color: '#FFFDF5' }}>
                  <Clock size={14} color="#D4AF37" />
                  <span><strong>{quizContent.durationLabel}:</strong> {activeItem.duration}</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', padding: '0.4rem 0.85rem', borderRadius: '50px', fontSize: '0.82rem', color: '#FFFDF5' }}>
                  <ShoppingBag size={14} color="#D4AF37" />
                  <span><strong>{quizContent.prepLabel}:</strong> {activeItem.prep}</span>
                </div>
              </div>

              {/* Bottom Actions Row */}
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => handleWhatsAppBooking(activeItem)}
                  className="btn-gold-primary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    padding: '0.85rem 1.75rem',
                    borderRadius: '12px',
                    fontSize: '0.95rem',
                    fontWeight: '800',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    minHeight: '48px',
                    border: 'none',
                    boxShadow: '0 4px 18px rgba(212,175,55,0.3)'
                  }}
                >
                  <MessageSquare size={18} />
                  <span>{quizContent.ctaWhatsApp}</span>
                </button>

                <a
                  href={activeItem.route}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: '#FCD34D',
                    fontSize: '0.88rem',
                    fontWeight: '700',
                    textDecoration: 'none',
                    padding: '0.65rem 1rem'
                  }}
                >
                  <span>{quizContent.viewDetails}</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </section>
  );
}
