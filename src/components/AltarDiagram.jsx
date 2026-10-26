import React, { useState } from 'react';
import { Sparkles, Info, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AltarDiagram() {
  const { language } = useLanguage();
  const [activeSpot, setActiveSpot] = useState('murti');

  const content = {
    en: {
      badge: "Vedic Altar Blueprint",
      title: "How to Set Up Your Altar at Home",
      subtitle: "Tap any item to see where it sits on your home prayer table.",
      altarHeading: "Home Puja Altar (Facing East / North)",
      spots: {
        murti: {
          title: "Center Back: Sacred Deities",
          desc: "Place your Lakshmi, Ganesh, or Ishta Devta idols or framed photos on a clean raised platform.",
          items: "Brass/Clay Murti, Silver coins, or Photo Frame"
        },
        kalash: {
          title: "North-East (Ishanya): Sacred Kalash",
          desc: "Copper, brass or glass lota filled with clean water, 5 mango leaves, and a coconut on top.",
          items: "Water Lota, Mango/Betel Leaves, Coconut, Supari"
        },
        diya: {
          title: "South-East (Agneya): Sacred Deepam & Dhoop",
          desc: "Light your ghee or sesame oil diya on the right side of the altar. Keep agarbatti nearby.",
          items: "Ghee Diya, Cotton wicks, Incense sticks, Matchbox"
        },
        offerings: {
          title: "Front Center: Naivedya & Sweets",
          desc: "Fresh fruits, sweet prasad, and panchamrit kept in clean stainless steel or silver bowls.",
          items: "Bananas, Apples, Sweets (Kheer/Peda), Panchamrit"
        },
        pujaThali: {
          title: "Front Left / Right: Puja Thali",
          desc: "Plate with kumkum, haldi, unbroken raw rice (akshata), flowers, and sacred bell.",
          items: "Kumkum, Turmeric, Akshata, Fresh Flowers, Bell"
        }
      }
    },
    hi: {
      badge: "वेदी विन्यास दर्शन",
      title: "घर पर पूजा वेदी कैसे सजाएं?",
      subtitle: "किसी भी सामग्री पर टैप करें और वेदी पर उसकी सही दिशा व स्थान देखें।",
      altarHeading: "पूजा वेदी (पूर्व अथवा उत्तर मुखी)",
      spots: {
        murti: {
          title: "मध्य भाग: श्री विग्रह एवं चित्र",
          desc: "स्वच्छ आसन पर लक्ष्मी, गणेश जी या अपने इष्टदेव की मूर्ति या चित्र स्थापित करें।",
          items: "धातु/मिट्टी की मूर्ति, चांदी के सिक्के अथवा चित्रपट"
        },
        kalash: {
          title: "ईशान कोण (उत्तर-पूर्व): मंगल कलश",
          desc: "जल से भरा तांबे, पीतल या कांच का लोटा, उस पर आम के पत्ते और नारियल रखें।",
          items: "जल लोटा, आम/पान के पत्ते, नारियल, सुपारी"
        },
        diya: {
          title: "आग्नेय कोण (दक्षिण-पूर्व): मंगल दीप व धूप",
          desc: "वेदी की दाहिनी ओर घी अथवा तिल के तेल का दीपक प्रज्वलित करें।",
          items: "घी का दीपक, रुई बत्ती, अगरबत्ती, माचिस"
        },
        offerings: {
          title: "अग्र मध्य: नैवेद्य व मिष्ठान्न",
          desc: "स्वच्छ पात्र में ताजे फल, मिठाई और पंचामृत भगवान के सम्मुख अर्पित करें।",
          items: "केले, सेब, मिष्ठान्न (खीर/पेड़ा), पंचामृत"
        },
        pujaThali: {
          title: "अग्र भाग (दाएं/बाएं): पूजा थाली",
          desc: "कुमकुम, हल्दी, अक्षत (चावल), ताजे पुष्प और आरती की घंटी रखें।",
          items: "रोली, हल्दी, साबुत अक्षत, पुष्प, घंटी"
        }
      }
    },
    mr: {
      badge: "देवघर मांडणी दर्शन",
      title: "घरगुती देवघर / पूजा वेदी कशी मांडावी?",
      subtitle: "कोणत्याही घटकावर टॅप करून देवघरातील त्याची योग्य जागा व माहिती पहा.",
      altarHeading: "पूजा वेदी (पूर्व किंवा उत्तर दिशेकडे तोंड करून)",
      spots: {
        murti: {
          title: "मध्यभागी: श्री देवमूर्ती व प्रतिमा",
          desc: "स्वच्छ पाटावर किंवा आसनावर महालक्ष्मी, गणपती बाप्पा किंवा कुलदैवताची मूर्ती/फोटो ठेवावा.",
          items: "मूर्ती, चांदीची नाणी किंवा देवतेचा फोटो"
        },
        kalash: {
          title: "ईशान्य कोपरा: मंगल कलश",
          desc: "स्वच्छ पाण्याने भरलेला तांब्या, त्यावर आंब्याची किंवा विड्याची पाने व श्रीफळ (नारळ) ठेवावे.",
          items: "पाण्याचा तांब्या, आंब्याची पाने, नारळ, सुपारी"
        },
        diya: {
          title: "आग्नेय दिशा: मंगल दिवा व धूप",
          desc: "वेदीच्या उजव्या बाजूला शुद्ध तुपाचा किंवा तेलाचा दिवा लावावा. जवळच उदबत्ती ठेवावी.",
          items: "तुपाचा दिवा, वाती, उदबत्ती, काडेपेटी"
        },
        offerings: {
          title: "समोर मध्यभागी: नैवेद्य व फळे",
          desc: "स्वच्छ वाटीमध्ये ताजी फळे, पंचामृत आणि गोड नैवेद्य (शिरा/पेढे) ठेवावा.",
          items: "केळी, सफरचंद, पंचामृत, गोड नैवेद्य"
        },
        pujaThali: {
          title: "समोर उजवी/डावीकडे: पूजा ताट",
          desc: "कुंकू, हळद, अखंड अक्षता, ताजी फुले आणि पूजेची घंटा ठेवावी.",
          items: "हळद-कुंकू, अक्षता, दुर्वा/फुले, घंटा"
        }
      }
    }
  }[language] || {};

  const currentSpots = content.spots || {};
  const activeData = currentSpots[activeSpot] || currentSpots.murti;

  return (
    <div className="altar-diagram-container" style={{ margin: '3rem auto 2.5rem', maxWidth: '880px', background: '#FFFFFF', borderRadius: '24px', border: '1.5px solid rgba(212,175,55,0.35)', padding: 'clamp(1.25rem, 3.5vw, 2.5rem)', boxShadow: '0 12px 35px rgba(42,14,8,0.06)' }}>
      
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', background: 'rgba(212,175,55,0.14)', padding: '0.35rem 0.95rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
          <Sparkles size={13} color="#D4AF37" />
          <span>{content.badge}</span>
        </div>
        <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem' }}>
          {content.title}
        </h3>
        <p style={{ color: '#6B5645', fontSize: '0.92rem', margin: 0 }}>
          {content.subtitle}
        </p>
      </div>

      {/* Visual Altar Stage */}
      <div 
        className="altar-stage"
        style={{
          background: 'linear-gradient(180deg, #240E07 0%, #170905 100%)',
          borderRadius: '20px',
          border: '2px solid rgba(212,175,55,0.4)',
          padding: '1.75rem 1.25rem',
          position: 'relative',
          color: '#FFFDF5',
          boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.5)',
          marginBottom: '1.75rem'
        }}
      >
        <div style={{ textAlign: 'center', fontSize: '0.76rem', color: '#FCD34D', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: '700', marginBottom: '1.25rem' }}>
          {content.altarHeading}
        </div>

        {/* Altar Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1fr', gap: '0.85rem', marginBottom: '0.85rem' }}>
          
          {/* Top Left: Diya & Agni */}
          <button
            type="button"
            onClick={() => setActiveSpot('diya')}
            className={`altar-node-btn ${activeSpot === 'diya' ? 'active' : ''}`}
            style={{
              background: activeSpot === 'diya' ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.06)',
              border: activeSpot === 'diya' ? '1.5px solid #F59E0B' : '1px dashed rgba(212,175,55,0.3)',
              borderRadius: '14px',
              padding: '0.85rem 0.5rem',
              color: '#FFFDF5',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.2s',
              touchAction: 'manipulation'
            }}
          >
            <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>🪔</span>
            <span style={{ fontSize: '0.82rem', fontWeight: '700' }}>Diya &amp; Dhoop</span>
            <span style={{ fontSize: '0.68rem', color: '#FCD34D' }}>South-East</span>
          </button>

          {/* Center: Deities / Murti */}
          <button
            type="button"
            onClick={() => setActiveSpot('murti')}
            className={`altar-node-btn ${activeSpot === 'murti' ? 'active' : ''}`}
            style={{
              background: activeSpot === 'murti' ? 'rgba(212,175,55,0.35)' : 'rgba(255,255,255,0.08)',
              border: activeSpot === 'murti' ? '2px solid #D4AF37' : '1px solid rgba(212,175,55,0.4)',
              borderRadius: '16px',
              padding: '1rem 0.5rem',
              color: '#FFFDF5',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.2s',
              boxShadow: activeSpot === 'murti' ? '0 0 20px rgba(212,175,55,0.3)' : 'none',
              touchAction: 'manipulation'
            }}
          >
            <span style={{ fontSize: '2.1rem', lineHeight: 1 }}>🕉️</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '800' }}>Murti / Deity</span>
            <span style={{ fontSize: '0.7rem', color: '#FCD34D' }}>Center Raised</span>
          </button>

          {/* Top Right: Kalash */}
          <button
            type="button"
            onClick={() => setActiveSpot('kalash')}
            className={`altar-node-btn ${activeSpot === 'kalash' ? 'active' : ''}`}
            style={{
              background: activeSpot === 'kalash' ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.06)',
              border: activeSpot === 'kalash' ? '1.5px solid #F59E0B' : '1px dashed rgba(212,175,55,0.3)',
              borderRadius: '14px',
              padding: '0.85rem 0.5rem',
              color: '#FFFDF5',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.2s',
              touchAction: 'manipulation'
            }}
          >
            <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>🥥</span>
            <span style={{ fontSize: '0.82rem', fontWeight: '700' }}>Kalash</span>
            <span style={{ fontSize: '0.68rem', color: '#FCD34D' }}>North-East</span>
          </button>

        </div>

        {/* Bottom Row: Thali & Naivedya */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
          
          <button
            type="button"
            onClick={() => setActiveSpot('pujaThali')}
            className={`altar-node-btn ${activeSpot === 'pujaThali' ? 'active' : ''}`}
            style={{
              background: activeSpot === 'pujaThali' ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.06)',
              border: activeSpot === 'pujaThali' ? '1.5px solid #F59E0B' : '1px dashed rgba(212,175,55,0.3)',
              borderRadius: '14px',
              padding: '0.85rem 0.5rem',
              color: '#FFFDF5',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.2s',
              touchAction: 'manipulation'
            }}
          >
            <span style={{ fontSize: '1.7rem', lineHeight: 1 }}>🌸</span>
            <span style={{ fontSize: '0.82rem', fontWeight: '700' }}>Puja Thali &amp; Flowers</span>
            <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)' }}>Kumkum, Akshata, Bell</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSpot('offerings')}
            className={`altar-node-btn ${activeSpot === 'offerings' ? 'active' : ''}`}
            style={{
              background: activeSpot === 'offerings' ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.06)',
              border: activeSpot === 'offerings' ? '1.5px solid #F59E0B' : '1px dashed rgba(212,175,55,0.3)',
              borderRadius: '14px',
              padding: '0.85rem 0.5rem',
              color: '#FFFDF5',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.35rem',
              transition: 'all 0.2s',
              touchAction: 'manipulation'
            }}
          >
            <span style={{ fontSize: '1.7rem', lineHeight: 1 }}>🍎</span>
            <span style={{ fontSize: '0.82rem', fontWeight: '700' }}>Naivedya &amp; Fruits</span>
            <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.6)' }}>Prasad, Panchamrit</span>
          </button>

        </div>
      </div>

      {/* Selected Item Detail Card */}
      {activeData && (
        <div style={{ background: 'linear-gradient(135deg, #FAF6F0 0%, #F5EDE0 100%)', border: '1px solid rgba(212,175,55,0.4)', borderRadius: '16px', padding: '1.15rem 1.35rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#92400E', fontWeight: '800', fontSize: '0.98rem', marginBottom: '0.35rem' }}>
            <Info size={16} color="#B45309" />
            <span>{activeData.title}</span>
          </div>
          <p style={{ color: '#5C3D1A', fontSize: '0.88rem', lineHeight: '1.55', margin: '0 0 0.5rem' }}>
            {activeData.desc}
          </p>
          <div style={{ fontSize: '0.8rem', color: '#78350F', fontWeight: '600' }}>
            <strong>Suggested Items:</strong> {activeData.items}
          </div>
        </div>
      )}

    </div>
  );
}
