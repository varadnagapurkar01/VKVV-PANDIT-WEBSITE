import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, CheckCircle2, MessageSquare, ArrowRight, Package, CalendarHeart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FeaturedAnnualSeva() {
  const { content, language } = useLanguage();
  const seva = content.annualSeva || {};
  const hero = seva.hero || {};

  const title = language === 'mr' 
    ? "तुमच्या संपूर्ण कुटुंबासाठी 'वार्षिक वैदिक सेवा'" 
    : language === 'hi' 
    ? "आपके पूरे परिवार के लिए 'वार्षिक वैदिक सेवा'" 
    : "Annual Vedic Seva for Your Entire Family";

  const subtitle = language === 'mr'
    ? "एकदाच संकल्प — वर्षभर १२ महिने अखंड देवकृपा. दरमहा तुमच्या नावे व गोत्राने शास्त्रोक्त अभिषेक व पाठ, थेट लाईव्ह दर्शन आणि विधी तयारी मार्गदर्शिका."
    : language === 'hi'
    ? "एक बार संकल्प — वर्षभर १२ महीने अखंड देवकृपा। हर महीने आपके नाम व गोत्र से शास्त्रोक्त अभिषेक और पाठ, लाइव दर्शन और पूजा तैयारी मार्गदर्शिका।"
    : "One simple commitment, twelve months of unbroken divine grace. Monthly Gotra Abhishek & Sacred Chanting with live guided ritual sessions and prep checklists.";

  const badge = language === 'mr' ? "🔱 अखंड देवकृपा व मासिक पूजा" : language === 'hi' ? "🔱 अखंड देवकृपा व मासिक पूजा" : "🔱 Year-Round Spiritual Care";
  const ctaExplore = language === 'mr' ? "वार्षिक सेवा योजना पहा" : language === 'hi' ? "वार्षिक योजनाएं देखें" : "Explore Annual Plans";
  const ctaWhatsApp = language === 'mr' ? "WhatsApp वर बोला" : language === 'hi' ? "WhatsApp पर बात करें" : "Enroll on WhatsApp";

  const points = language === 'mr' ? [
    { title: "लवचिक तारखा", desc: "कडक तिथींचे टेन्शन नाही, दरमहा सोयीच्या दिवशी पूजा" },
    { title: "सगोत्र मासिक संकल्प", desc: "प्रत्येक विधीच्या वेळी तुमच्या नावे व गोत्राने विधी" },
    { title: "थेट व्हिडिओ अपडेट", desc: "प्रत्येक महिन्याला WhatsApp वर संकल्पाचा व्हिडिओ" },
    { title: "लाईव्ह विधी सत्र", desc: "प्रत्येक महिन्याला थेट लाईव्ह विधी सत्र व पूजा तयारी चेकलिस्ट" }
  ] : language === 'hi' ? [
    { title: "लचीली तारीखें", desc: "कठोर तिथियों का तनाव नहीं, हर महीने सुविधानुसार पूजा" },
    { title: "सगोत्र मासिक संकल्प", desc: "हर अनुष्ठान में आपके नाम और गोत्र का उच्चारण" },
    { title: "सीधा वीडियो अपडेट", desc: "हर महीने WhatsApp पर संकल्प का वीडियो" },
    { title: "लाइव अनुष्ठान सत्र", desc: "प्रतिमाह लाइव वीडियो सत्र एवं पूजा तैयारी चेकलिस्ट" }
  ] : [
    { title: "Flexible Monthly Dates", desc: "No rigid date stress, conducted auspiciously every month" },
    { title: "Monthly Gotra Sankalpa", desc: "Rituals performed specifically in your family's name" },
    { title: "Darshan Video & Photo Updates", desc: "Receive digital darshan & proof after every ritual" },
    { title: "Live Guided Sessions", desc: "Monthly interactive Google Meet sessions & pantry prep checklists" }
  ];

  return (
    <section 
      style={{
        position: 'relative',
        background: 'radial-gradient(ellipse at center, #261108 0%, #160A04 100%)',
        padding: '5rem 0',
        overflow: 'hidden',
        borderTop: '1px solid rgba(212,175,55,0.35)',
        borderBottom: '1px solid rgba(212,175,55,0.35)'
      }}
    >
      {/* Decorative Golden Rays / Halos */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '900px', height: '450px', background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }} className="featured-annual-grid">
          
          {/* Left Column: Deeply Emotional Sacred Pitch */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.2)', border: '1px solid rgba(245,158,11,0.45)', color: '#FDE68A', padding: '0.4rem 1.15rem', borderRadius: '50px', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1.1rem', letterSpacing: '0.04em' }}>
              <Sparkles size={14} color="#F59E0B" />
              <span>{badge}</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.25', marginBottom: '1rem' }}>
              {title}
            </h2>

            <p style={{ fontSize: '1.05rem', color: 'rgba(255,253,245,0.88)', lineHeight: '1.75', marginBottom: '2rem' }}>
              {subtitle}
            </p>

            {/* 4 Feature Points Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2.2rem' }} className="annual-points-grid">
              {points.map((pt, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.2)', padding: '0.85rem 1rem', borderRadius: '14px' }}>
                  <CheckCircle2 size={18} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ color: '#FDE68A', fontSize: '0.9rem', fontWeight: 700, margin: '0 0 2px 0' }}>{pt.title}</h4>
                    <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.78rem', margin: 0, lineHeight: '1.4' }}>{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/annual-seva" className="btn-gold-primary" style={{ padding: '0.85rem 1.8rem', fontSize: '0.96rem' }}>
                <span>{ctaExplore}</span>
                <ArrowRight size={16} />
              </Link>
              <a 
                href={`https://wa.me/918600671512?text=${encodeURIComponent("Namaste VKVV Pandit. I would like to inquire about the Annual Vedic Seva plan for our family. Please share details.")}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline-gold"
                style={{ padding: '0.85rem 1.6rem', fontSize: '0.94rem' }}
              >
                <MessageSquare size={16} />
                <span>{ctaWhatsApp}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Visual Luxury Card Highlight */}
          <motion.div
            initial={{ opacity: 0, x: 25, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div 
              style={{
                background: 'linear-gradient(145deg, rgba(42, 18, 10, 0.95) 0%, rgba(26, 11, 6, 0.98) 100%)',
                border: '2px solid rgba(245, 158, 11, 0.45)',
                borderRadius: '24px',
                padding: '2.2rem 2rem',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 40px rgba(245, 158, 11, 0.12)',
                position: 'relative',
                backdropFilter: 'blur(14px)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CalendarHeart size={24} color="#F59E0B" />
                  <div>
                    <h3 style={{ color: '#FFFDF5', fontSize: '1.2rem', fontFamily: 'var(--font-heading)', margin: 0 }}>
                      {language === 'mr' ? "वार्षिक सेवा संकल्प" : language === 'hi' ? "वार्षिक सेवा संकल्प" : "Annual Vedic Circle"}
                    </h3>
                    <span style={{ fontSize: '0.74rem', color: '#D4AF37' }}>१२ Months Continuous Divine Grace</span>
                  </div>
                </div>
                <span style={{ background: 'rgba(245,158,11,0.2)', color: '#FDE68A', fontSize: '0.72rem', fontWeight: 800, padding: '0.25rem 0.65rem', borderRadius: '50px', border: '1px solid rgba(245,158,11,0.4)' }}>
                  All-in-One
                </span>
              </div>

              {/* Vedic Seva Preview */}
              <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(212,175,55,0.4)', marginBottom: '1.4rem' }}>
                <img 
                  src="/Photos/annual_vedic_prasad_kit.jpg" 
                  alt="Annual Vedic Ritual Guidance & Sacred Chanting"
                  style={{ width: '100%', height: '170px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', bottom: '8px', right: '8px', background: 'rgba(22, 11, 6, 0.88)', color: '#FDE68A', fontSize: '0.72rem', fontWeight: 700, padding: '0.25rem 0.6rem', borderRadius: '8px', border: '1px solid rgba(212,175,55,0.4)', backdropFilter: 'blur(6px)' }}>
                  ✨ {language === 'mr' ? "वार्षिक लाईव्ह वैदिक सेवा" : language === 'hi' ? "वार्षिक लाइव वैदिक सेवा" : "Live Guided Vedic Seva"}
                </div>
              </div>

              {/* Offerings list inside card */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.8rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(217,119,6,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                    🔱
                  </div>
                  <div>
                    <div style={{ color: '#FFFDF5', fontSize: '0.92rem', fontWeight: 700 }}>
                      {language === 'mr' ? "गणपती व शिव रुद्राभिषेक" : language === 'hi' ? "गणपति व शिव रुद्राभिषेक" : "Monthly Ganpati & Shiva Abhishek"}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.76rem' }}>
                      {language === 'mr' ? "सुख, शांती व समाधानासाठी दरमहा अभिषेक" : language === 'hi' ? "सुख, शांति व सात्विक वातावरण हेतु मासिक अभिषेक" : "Monthly abhishek for peace & family harmony"}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(217,119,6,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                    📿
                  </div>
                  <div>
                    <div style={{ color: '#FFFDF5', fontSize: '0.92rem', fontWeight: 700 }}>
                      {language === 'mr' ? "११ श्रीराम स्तोत्र व हनुमान पाठ" : language === 'hi' ? "११ श्रीराम स्तोत्र व हनुमान पाठ" : "Monthly 11 Shri Ram Stotra & Hanuman Path"}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.76rem' }}>
                      {language === 'mr' ? "आरोग्य, ऊर्जा व कौटुंबिक शांतीसाठी पाठ" : language === 'hi' ? "आरोग्य, ऊर्जा व पारिवारिक शांति हेतु पाठ" : "Traditional prayers for family peace & well-being"}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(217,119,6,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                    🪔
                  </div>
                  <div>
                    <div style={{ color: '#FFFDF5', fontSize: '0.92rem', fontWeight: 700 }}>
                      {language === 'mr' ? "लाईव्ह विधी व दर्शन" : language === 'hi' ? "लाइव अनुष्ठान व दर्शन" : "Live Ritual Guidance & Darshan"}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.76rem' }}>
                      {language === 'mr' ? "थेट व्हिडिओद्वारे संपूर्ण विधी मार्गदर्शन व संकल्प" : language === 'hi' ? "लाइव वीडियो द्वारा संपूर्ण विधि मार्गदर्शन व संकल्प" : "Complete step-by-step guidance over interactive video"}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/annual-seva"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '0.85rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                  color: '#180D07',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  textDecoration: 'none',
                  boxShadow: '0 6px 20px rgba(245,158,11,0.4)'
                }}
              >
                <span>{language === 'mr' ? "सेवा योजना पहा व सुरू करा" : language === 'hi' ? "योजना देखें व प्रारंभ करें" : "View Plans & Enroll Today"}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .featured-annual-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .annual-points-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
