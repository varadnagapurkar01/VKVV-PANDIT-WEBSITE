import React from 'react';
import { Calendar, ShoppingBag, Video, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProcessStrip() {
  const { language } = useLanguage();

  const content = {
    en: {
      badge: "Effortless Experience",
      title: "How Live Vedic Guidance Works",
      subtitle: "From booking to sacred blessings in 4 simple steps.",
      steps: [
        {
          num: "01",
          icon: <Calendar size={24} />,
          title: "Choose Ritual & Muhurat",
          desc: "Select your ceremony. We calculate the exact auspicious Muhurat for your city timezone."
        },
        {
          num: "02",
          icon: <ShoppingBag size={24} />,
          title: "Simple Grocery Prep List",
          desc: "No obscure items. We send a checklist using basic supermarket staples (fruits, ghee, flowers)."
        },
        {
          num: "03",
          icon: <Video size={24} />,
          title: "Join 1-on-1 HD Video",
          desc: "Connect via Zoom, Google Meet, or WhatsApp with our Gurukul-trained Pandit guiding your hands."
        },
        {
          num: "04",
          icon: <Sparkles size={24} />,
          title: "Gotra Vidhi & Blessings",
          desc: "Chanting with Sanskrit phonetics and explanations in English, Hindi, or Marathi for the family."
        }
      ]
    },
    hi: {
      badge: "सरल व सुलभ प्रक्रिया",
      title: "लाइव वीडियो पूजा कैसे संपन्न होती है?",
      subtitle: "बुकिंग से लेकर मंगल आशीर्वाद तक मात्र ४ सरल चरण।",
      steps: [
        {
          num: "०१",
          icon: <Calendar size={24} />,
          title: "पूजा व मुहूर्त चयन",
          desc: "अपनी पूजा चुनें। आपके शहर के समय अनुसार शास्त्रीय शुभ मुहूर्त निकाला जाता है।"
        },
        {
          num: "०२",
          icon: <ShoppingBag size={24} />,
          title: "सरल सामग्री चेकलिस्ट",
          desc: "स्थानीय सुपरमार्केट में आसानी से मिलने वाली सामग्री (फल, घी, ताजे फूल) की सूची।"
        },
        {
          num: "०३",
          icon: <Video size={24} />,
          title: "१-ऑन-१ लाइव वीडियो कॉल",
          desc: "Zoom, Google Meet या WhatsApp द्वारा पंडित जी आपके समक्ष उपस्थित रहकर प्रत्यक्ष मार्गदर्शन करते हैं।"
        },
        {
          num: "०४",
          icon: <Sparkles size={24} />,
          title: "सगोत्र संकल्प व आशीर्वाद",
          desc: "शुद्ध संस्कृत मंत्रोच्चार और पूरे परिवार के लिए हिन्दी, मराठी या अंग्रेजी में सरल भावार्थ।"
        }
      ]
    },
    mr: {
      badge: "अतिशय सुलभ पद्धत",
      title: "थेट व्हिडिओ पूजा कशी चालते?",
      subtitle: "बुकिंगपासून ते आशीर्वादापर्यंत फक्त ४ सोप्या पायऱ्या.",
      steps: [
        {
          num: "०१",
          icon: <Calendar size={24} />,
          title: "विधी व शुभ मुहूर्त निवड",
          desc: "विधी निवडा. तुमच्या स्थानिक वेळेनुसार अचूक शास्त्रोक्त शुभ मुहूर्त काढला जातो."
        },
        {
          num: "०२",
          icon: <ShoppingBag size={24} />,
          title: "घरातील साहित्याची यादी",
          desc: "साध्या किराणा मालामध्ये मिळणारे साहित्य (फळे, तूप, फुले) वापरून सोपी तयारी."
        },
        {
          num: "०३",
          icon: <Video size={24} />,
          title: "थेट १-ऑन-१ व्हिडिओ कॉल",
          desc: "Zoom, Google Meet किंवा WhatsApp वरून गुरुजी देवघर मांडणी व विधींचे थेट मार्गदर्शन करतात."
        },
        {
          num: "०४",
          icon: <Sparkles size={24} />,
          title: "सगोत्र संकल्प व आशीर्वचन",
          desc: "शुद्ध संस्कृत मंत्र आणि कुटुंबासाठी मराठी, इंग्रजी किंवा हिंदीत सोपे स्पष्टीकरण."
        }
      ]
    }
  }[language] || {};

  const steps = content.steps || [];

  return (
    <section className="process-strip-section" style={{ padding: '3.75rem 0', background: '#FFFDF9', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', marginBottom: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <CheckCircle2 size={13} color="#D4AF37" />
            <span>{content.badge}</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', lineHeight: '1.25' }}>
            {content.title}
          </h2>
          <p style={{ color: '#6B4C2A', fontSize: '0.98rem', maxWidth: '540px', margin: '0 auto', lineHeight: '1.5' }}>
            {content.subtitle}
          </p>
        </div>

        {/* 4 Steps Grid with Step Number Badges */}
        <div className="process-steps-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.25rem', position: 'relative' }}>
          {steps.map((st, idx) => (
            <div
              key={idx}
              className="process-step-card"
              style={{
                background: '#FFFFFF',
                border: '1.5px solid rgba(212,175,55,0.25)',
                borderRadius: '18px',
                padding: '1.5rem 1.25rem',
                boxShadow: '0 4px 18px rgba(42,14,8,0.05)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'rgba(212,175,55,0.14)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {st.icon}
                </div>
                <span style={{ fontSize: '1.35rem', fontWeight: '900', color: 'rgba(212,175,55,0.45)', fontFamily: 'var(--font-heading)' }}>
                  {st.num}
                </span>
              </div>

              <h3 style={{ fontSize: '1.05rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.45rem', lineHeight: '1.3', fontWeight: '800' }}>
                {st.title}
              </h3>

              <p style={{ color: '#6B5645', fontSize: '0.86rem', lineHeight: '1.55', margin: 0 }}>
                {st.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
