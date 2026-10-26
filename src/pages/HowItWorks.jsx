import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  ShoppingBag, 
  Video, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  ArrowRight,
  Flame,
  Apple,
  Laptop
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { trackWhatsAppClick } from '../services/analytics';
import { openWhatsApp } from '../services/leadService';
import SacredContactSuite from '../components/SacredContactSuite';

export default function HowItWorks() {
  const { language } = useLanguage();
  const { countryData } = usePricing();

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(prev => prev === idx ? null : idx);
  };

  const t = {
    en: {
      badge: "Sacred Guidance, Made Simple",
      title: "How Live Video Ritual Guidance Works",
      subtitle: "Authentic Vedic ceremonies performed at home in 4 effortless steps.",
      steps: [
        {
          num: "01",
          icon: <Calendar size={28} />,
          title: "Choose Ritual & Muhurat",
          tagline: "Select ceremony & time",
          desc: "We calculate the exact auspicious Muhurat aligned with your local sunrise/sunset timezone in the USA, UK, Canada, Australia, UAE, or India."
        },
        {
          num: "02",
          icon: <ShoppingBag size={28} />,
          title: "Simple Prep Checklist",
          tagline: "Basic grocery staples",
          desc: "We send a practical checklist days in advance using regular supermarket fruits, ghee, and pantry items. Zero sourcing stress."
        },
        {
          num: "03",
          icon: <Video size={28} />,
          title: "Join 1-on-1 HD Video",
          tagline: "Direct private call",
          desc: "Join via Zoom, Google Meet, or WhatsApp Video. Place your device facing your altar so our Pandit guides your family hands-on."
        },
        {
          num: "04",
          icon: <Sparkles size={28} />,
          title: "Gotra Vidhi & Blessings",
          tagline: "Pure Sanskrit mantras",
          desc: "Family Gotra Sankalpa, authentic Vedic chants, and gentle explanations in English, Hindi, or Marathi for elders and children alike."
        }
      ],
      neededBadge: "Zero Temple Gear Required",
      neededTitle: "What You Need at Home",
      neededSub: "Simple household items available in any local grocery store.",
      neededItems: [
        { icon: "🍶", title: "Clean Water Bowl", desc: "A copper lota, glass bowl, or stainless steel tumbler" },
        { icon: "🪔", title: "Diya & Ghee", desc: "Small oil/ghee lamp, cotton wicks, and matchbox" },
        { icon: "🌸", title: "Fresh Flowers", desc: "Any fresh flowers, petals, or green leaves from store" },
        { icon: "🍚", title: "Akshata & Kumkum", desc: "A spoonful of uncooked rice grains and vermilion/haldi" },
        { icon: "🍎", title: "Fruit / Sweet Prasad", desc: "1-2 bananas or apples, or a bowl of sweet prasad" },
        { icon: "📱", title: "Phone / Laptop", desc: "Placed on a small chair or table facing your home altar" }
      ],
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          q: "What if we don't have traditional brass or copper puja utensils?",
          a: "That is completely fine! In Vedic Shastras, clean intention (Bhav) and purity are supreme. Clean stainless steel plates, glass bowls, or regular spoons work wonderfully. Our Pandits guide you on sanctifying household items."
        },
        {
          q: "How do we arrange our camera during the video call?",
          a: "Place your phone or laptop on a small table or chair about 4 to 6 feet away at a slight 45-degree angle. This allows the Pandit to see both your altar and your family seated in prayer."
        },
        {
          q: "Can our children and non-Sanskrit speaking family participate?",
          a: "Yes, absolutely! Our Pandits explain the spiritual meaning of every shloka in English, Marathi, or Hindi so the entire family feels deeply engaged."
        }
      ],
      ctaTitle: "Ready to Schedule Your Family Ceremony?",
      ctaSub: `Sessions tailored to your timezone (${countryData.name} · ${countryData.displayPrice}).`,
      ctaBtn: "Book Session on WhatsApp",
      viewPricingBtn: "View Transparent Pricing"
    },
    hi: {
      badge: "वैदिक विधि, अत्यंत सरल",
      title: "लाइव वीडियो पूजा कैसे संपन्न होती है?",
      subtitle: "अपने घर पर मात्र ४ सरल चरणों में संपन्न करें शास्त्रीय अनुष्ठान।",
      steps: [
        {
          num: "०१",
          icon: <Calendar size={28} />,
          title: "पूजा व मुहूर्त चयन",
          tagline: "समय व संकल्प चयन",
          desc: "हम आपके स्थानीय देश (USA, UK, कनाडा, ऑस्ट्रेलिया) के सूर्योदय/सूर्यास्त अनुसार शुद्ध शास्त्रोक्त मुहूर्त तय करते हैं।"
        },
        {
          num: "०२",
          icon: <ShoppingBag size={28} />,
          title: "सरल सामग्री चेकलिस्ट",
          tagline: "सामान्य किराना सामग्री",
          desc: "स्थानीय सुपरमार्केट में मिलने वाली सरल सामग्री (फल, घी, ताजे फूल) की सूची पहले ही भेजी जाती है। कोई तनाव नहीं।"
        },
        {
          num: "०३",
          icon: <Video size={28} />,
          title: "१-ऑन-१ लाइव वीडियो कॉल",
          tagline: "प्रत्यक्ष मार्गदर्शन",
          desc: "Zoom, Google Meet या WhatsApp Video द्वारा पंडित जी आपके समक्ष उपस्थित रहकर प्रत्यक्ष मार्गदर्शन करते हैं।"
        },
        {
          num: "०४",
          icon: <Sparkles size={28} />,
          title: "सगोत्र संकल्प व आशीर्वाद",
          tagline: "शुद्ध संस्कृत मंत्र",
          desc: "पारिवारिक सगोत्र संकल्प, वेदोक्त मंत्र और बच्चों व बड़ों के लिए हिन्दी अथवा अंग्रेजी में सरल व्याख्या।"
        }
      ],
      neededBadge: "जटिल सामग्री की आवश्यकता नहीं",
      neededTitle: "घर पर आवश्यक सरल सामग्री",
      neededSub: "सामान्य घरेलू वस्तुएं जो किसी भी नजदीकी स्टोर में मिल जाती हैं।",
      neededItems: [
        { icon: "🍶", title: "स्वच्छ जल पात्र", desc: "कांच का कटोरा, तांबे का लोटा अथवा स्टील का पात्र" },
        { icon: "🪔", title: "दीपक एवं घी", desc: "छोटा दीपक, रुई बत्ती एवं माचिस" },
        { icon: "🌸", title: "ताजे पुष्प", desc: "कोई भी ताजे फूल, पंखुड़ियां अथवा तुलसी दल" },
        { icon: "🍚", title: "अक्षत एवं कुमकुम", desc: "साबुत कच्चे चावल और कुमकुम अथवा हल्दी" },
        { icon: "🍎", title: "फल अथवा मिष्ठान्न", desc: "केले, सेब अथवा घर में बना मीठा नैवेद्य" },
        { icon: "📱", title: "फोन अथवा लैपटॉप", desc: "पूजा वेदी के सम्मुख मेज या कुर्सी पर स्थापित" }
      ],
      faqTitle: "प्रायः पूछे जाने वाले प्रश्न",
      faqs: [
        {
          q: "यदि हमारे पास तांबे या पीतल के पारंपरिक बर्तन न हों तो?",
          a: "यह पूरी तरह सामान्य है! शास्त्रों में भाव और शुचिता सर्वोपरि है। साफ स्टील या कांच के बर्तन पूर्णतः मान्य हैं।"
        },
        {
          q: "वीडियो कॉल के दौरान कैमरा कैसे सेट करें?",
          a: "अपने फोन या लैपटॉप को पूजा वेदी से ४-६ फीट की दूरी पर रखें ताकि पंडित जी वेदी और परिवार दोनों को देख सकें।"
        },
        {
          q: "क्या हमारे बच्चे और गैर-संस्कृत भाषी सदस्य भाग ले सकते हैं?",
          a: "हाँ, अवश्य! पंडित जी प्रत्येक मंत्र का अर्थ सरल हिन्दी, मराठी या अंग्रेजी में समझाते हैं।"
        }
      ],
      ctaTitle: "क्या आप पारिवारिक पूजा हेतु तैयार हैं?",
      ctaSub: `आपके समय क्षेत्र अनुसार अनुकूलित सत्र (${countryData.name} · ${countryData.displayPrice}).`,
      ctaBtn: "WhatsApp पर बुक करें",
      viewPricingBtn: "पारदर्शी दक्षिणा देखें"
    },
    mr: {
      badge: "सुलभ वैदिक विधी",
      title: "थेट व्हिडिओ पूजा कशी चालते?",
      subtitle: "घरी बसून फक्त ४ सोप्या पायऱ्यांमध्ये शास्त्रोक्त पूजा संपन्न करा.",
      steps: [
        {
          num: "०१",
          icon: <Calendar size={28} />,
          title: "विधी व मुहूर्त निवड",
          tagline: "स्थानिक वेळेनुसार",
          desc: "तुमच्या परदेशातील (USA, UK, कॅनडा, ऑस्ट्रेलिया) सूर्योदयानुसार अचूक शास्त्रोक्त शुभ मुहूर्त निश्चित केला जातो."
        },
        {
          num: "०२",
          icon: <ShoppingBag size={28} />,
          title: "घरातील साहित्याची यादी",
          tagline: "साध्या किराणा साहित्यात",
          desc: "स्थानिक दुकानांमध्ये सहज मिळणाऱ्या साहित्याची (फळे, तूप, फुले) सुलभ चेकलिस्ट आधीच दिली जाते."
        },
        {
          num: "०३",
          icon: <Video size={28} />,
          title: "थेट १-ऑन-१ व्हिडिओ कॉल",
          tagline: "प्रत्यक्ष गुरुजींचे मार्गदर्शन",
          desc: "Zoom, Google Meet किंवा WhatsApp वरून गुरुजी देवघर मांडणी व पूजा विधींचे थेट मार्गदर्शन करतात."
        },
        {
          num: "०४",
          icon: <Sparkles size={28} />,
          title: "सगोत्र संकल्प व आशीर्वचन",
          tagline: "शुद्ध संस्कृत मंत्र",
          desc: "कुटुंबाच्या नावे सगोत्र संकल्प, मंत्रपठण आणि सर्वांना समजेल अशा मराठी, इंग्रजी किंवा हिंदीत सोपे स्पष्टीकरण."
        }
      ],
      neededBadge: "विशेष वस्तूंची गरज नाही",
      neededTitle: "घरी लागणारे प्राथमिक साहित्य",
      neededSub: "कोणत्याही स्थानिक दुकानात मिळणाऱ्या घरगुती वस्तू.",
      neededItems: [
        { icon: "🍶", title: "स्वच्छ पाण्याचे भांडे", desc: "तांब्याचा तांब्या, काचेची वाटी किंवा स्टीलचा तांब्या" },
        { icon: "🪔", title: "दिवा व तूप", desc: "तुपाचा दिवा, वाती व काडेपेटी" },
        { icon: "🌸", title: "ताजी फुले", desc: "कोणतीही ताजी फुले किंवा दुर्वा/तुळशीपत्र" },
        { icon: "🍚", title: "अक्षता व कुंकू", desc: "अखंड तांदूळ आणि हळद-कुंकू" },
        { icon: "🍎", title: "फळ किंवा गोड नैवेद्य", desc: "केळी, सफरचंद किंवा घरचा गोड शिरा" },
        { icon: "📱", title: "फोन किंवा लॅपटॉप", desc: "देवघरासमोर व्यवस्थित दिसणाऱ्या अंतरावर ठेवावा" }
      ],
      faqTitle: "नेहमी विचारले जाणारे प्रश्न",
      faqs: [
        {
          q: "पारंपरिक पितळेची किंवा तांब्याची भांडी नसतील तर चालेल का?",
          a: "होय, नक्कीच चालेल! शास्त्रात भक्ती आणि स्वच्छता सर्वात महत्त्वाची मानली आहे. स्वच्छ स्टील किंवा काचेची भांडी पूर्णपणे चालतात."
        },
        {
          q: "व्हिडिओ कॉलसाठी कॅमेरा कसा ठेवावा?",
          a: "फोन किंवा लॅपटॉप देवघरापासून ४ ते ६ फूट अंतरावर टेबल किंवा खुर्चीवर ठेवावा, जेणेकरून गुरुजींना वेदी व कुटुंब दोन्ही दिसतील."
        },
        {
          q: "लहान मुले व कुटुंबातील इतर सदस्य सहभागी होऊ शकतात का?",
          a: "होय, नक्कीच! गुरुजी प्रत्येक मंत्राचा भावार्थ मराठी, इंग्रजी किंवा हिंदीत समजावून सांगतात."
        }
      ],
      ctaTitle: "आपल्या घरच्या पूजेचे नियोजन करायचे आहे का?",
      ctaSub: `स्थानिक वेळेनुसार सुलभ सत्र (${countryData.name} · ${countryData.displayPrice}).`,
      ctaBtn: "WhatsApp वर चर्चा करा",
      viewPricingBtn: "पारदर्शक दक्षिणा पहा"
    }
  }[language] || t.en;

  const handleWhatsAppBooking = () => {
    const waUrl = "https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20learn%20more%20about%20how%20live%20video%20puja%20works%20and%20book%20a%20session.";
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: "How It Works CTA",
      button_location: "how_it_works_page"
    });
    openWhatsApp(waUrl);
  };

  return (
    <main className="how-it-works-page" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* ── HERO ─────────────────────────────────────────── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{ 
          padding: '4.5rem 1rem 3.5rem', 
          textAlign: 'center',
          color: '#FFFDF5',
          borderBottom: '1px solid var(--accent-gold-border)',
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)'
        }}
      >
        <div className="container" style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.45rem', 
              background: 'rgba(212,175,55,0.18)', 
              border: '1px solid rgba(212,175,55,0.4)', 
              color: '#F59E0B', 
              padding: '0.35rem 1.15rem', 
              borderRadius: '50px', 
              fontSize: '0.82rem', 
              fontWeight: '800', 
              marginBottom: '1rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            <Sparkles size={14} />
            <span>{t.badge}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.85rem', color: '#FFFDF5', lineHeight: '1.2' }}>
            {t.title}
          </h1>
          
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.05rem', lineHeight: '1.65', maxWidth: '680px', margin: '0 auto' }}>
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* ── 4-STEP VISUAL PROGRESS LINE ─────────────────── */}
      <section className="section-padding" style={{ padding: '3.75rem 1rem' }}>
        <div className="container" style={{ maxWidth: '1040px', margin: '0 auto' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', position: 'relative' }}>
            {t.steps.map((st, idx) => (
              <div 
                key={idx}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '22px',
                  border: '1.5px solid rgba(212,175,55,0.35)',
                  padding: '2rem 1.6rem',
                  boxShadow: '0 8px 24px rgba(42,14,8,0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: 'rgba(212,175,55,0.14)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {st.icon}
                  </div>
                  <span style={{ fontSize: '1.6rem', fontWeight: '900', color: 'rgba(212,175,55,0.4)', fontFamily: 'var(--font-heading)' }}>
                    {st.num}
                  </span>
                </div>

                <div style={{ fontSize: '0.74rem', color: '#B45309', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  {st.tagline}
                </div>

                <h3 style={{ fontSize: '1.2rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.65rem', lineHeight: '1.3', fontWeight: '800' }}>
                  {st.title}
                </h3>

                <p style={{ color: '#5C4E43', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          {/* ── "WHAT YOU'LL NEED" VISUAL CHECKLIST ── */}
          <div style={{ marginTop: '4rem', background: '#FFFFFF', borderRadius: '24px', border: '1.5px solid rgba(212,175,55,0.35)', padding: 'clamp(1.5rem, 3.5vw, 3rem)', boxShadow: '0 8px 30px rgba(0,0,0,0.04)' }}>
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#059669', background: 'rgba(5,150,105,0.1)', padding: '0.35rem 0.95rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                <CheckCircle2 size={14} color="#059669" />
                <span>{t.neededBadge}</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem' }}>
                {t.neededTitle}
              </h2>
              <p style={{ color: '#6B5645', fontSize: '0.94rem', margin: 0 }}>
                {t.neededSub}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              {t.neededItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', padding: '1.1rem', borderRadius: '16px', background: '#FAF6F0', border: '1px solid #EFE5D5' }}>
                  <span style={{ fontSize: '1.75rem', lineHeight: 1 }}>{item.icon}</span>
                  <div>
                    <h4 style={{ fontSize: '0.98rem', color: '#2A0E08', margin: '0 0 0.25rem', fontWeight: '800' }}>{item.title}</h4>
                    <p style={{ color: '#5C4E43', fontSize: '0.82rem', margin: 0, lineHeight: '1.45' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── VISUAL ACCORDION FAQS ── */}
          <div style={{ marginTop: '4rem' }}>
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 2rem' }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {t.faqTitle}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: '820px', margin: '0 auto' }}>
              {t.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} style={{ background: '#FFFFFF', borderRadius: '16px', border: '1px solid rgba(212,175,55,0.3)', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      style={{ width: '100%', padding: '1.2rem 1.4rem', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', cursor: 'pointer', outline: 'none' }}
                    >
                      <span style={{ fontSize: '1.02rem', color: '#2A0E08', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
                        {faq.q}
                      </span>
                      {isOpen ? <ChevronUp size={20} color="#B45309" /> : <ChevronDown size={20} color="#B45309" />}
                    </button>

                    {isOpen && (
                      <div style={{ padding: '0 1.4rem 1.25rem', color: '#5C4E43', fontSize: '0.92rem', lineHeight: '1.6', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── SINGLE CALL TO ACTION ── */}
          <div style={{ marginTop: '4rem', textAlign: 'center', background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', color: '#FFFDF5', padding: '3.25rem 1.5rem', borderRadius: '24px', border: '1.5px solid var(--accent-gold-border)' }}>
            <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem', color: '#FFFDF5' }}>
              {t.ctaTitle}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem', maxWidth: '580px', margin: '0 auto 1.75rem' }}>
              {t.ctaSub}
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="btn-gold-primary"
                style={{ padding: '0.85rem 1.8rem', fontSize: '0.98rem', borderRadius: '12px', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <MessageSquare size={18} />
                <span>{t.ctaBtn}</span>
              </button>
              <Link to="/pricing" className="btn-outline" style={{ textDecoration: 'none', color: '#FAF4EB', borderColor: 'rgba(212,175,55,0.5)', borderRadius: '12px', padding: '0.85rem 1.5rem' }}>
                {t.viewPricingBtn}
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── SACRED CONTACT SUITE ────────────────── */}
      <SacredContactSuite />

    </main>
  );
}
