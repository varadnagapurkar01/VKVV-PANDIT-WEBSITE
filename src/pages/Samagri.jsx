import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Check, RotateCcw, MessageSquare, ChevronDown, ChevronUp, ShoppingBag, ShieldCheck } from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import AltarDiagram from '../components/AltarDiagram';
import { useLanguage } from '../context/LanguageContext';
import { trackWhatsAppClick } from '../services/analytics';
import { openWhatsApp } from '../services/leadService';

export default function Samagri() {
  const { content, language } = useLanguage();
  const sm = content.samagri || {};

  const categoriesObj = sm.categories || {
    all: "All Items",
    daily: "Altar Essentials",
    havan: "Havan & Sacred Fire",
    abhishek: "Abhishek & Liquids",
    offerings: "Fruits & Naivedya",
    cloth: "Vastra & Sacred Threads"
  };

  const categoryList = [
    categoriesObj.all,
    categoriesObj.daily,
    categoriesObj.havan,
    categoriesObj.abhishek,
    categoriesObj.offerings,
    categoriesObj.cloth
  ];

  const [selectedCat, setSelectedCat] = useState(categoriesObj.all);
  const [checkedMap, setCheckedMap] = useState({});
  const [showSubstitutes, setShowSubstitutes] = useState(false);

  const items = sm.items || [];
  const filteredItems = selectedCat === categoriesObj.all
    ? items
    : items.filter(item => item.category === selectedCat);

  const totalItems = items.length;
  const checkedCount = Object.values(checkedMap).filter(Boolean).length;

  const toggleCheck = (idx) => {
    setCheckedMap(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const resetChecklist = () => {
    setCheckedMap({});
  };

  const getIconForCategory = (catName) => {
    switch(catName) {
      case categoriesObj.daily: return '🪔';
      case categoriesObj.havan: return '🔥';
      case categoriesObj.abhishek: return '💧';
      case categoriesObj.offerings: return '🥥';
      case categoriesObj.cloth: return '🧵';
      default: return '🌸';
    }
  };

  const translations = {
    en: {
      checklistBadge: "Interactive Altar Checklist",
      checklistProgress: `Items Ready: ${checkedCount} of ${totalItems}`,
      resetBtn: "Reset Checklist",
      tapToToggle: "Tap item to mark as ready",
      substitutesTitle: "NRI Supermarket Substitute Guide (Easily Available Abroad)",
      substitutesSub: "Living in the USA, UK, Canada, or Australia? Tap to see easy substitutes found in ordinary grocery stores.",
      substitutesList: [
        { original: "Copper / Brass Kalash", substitute: "Clean glass bowl, ceramic jug, or stainless steel tumbler" },
        { original: "Mango Leaves (Amra Pallav)", substitute: "Fresh betel leaves, clean spinach leaves, or clean bay leaves" },
        { original: "Durva Grass for Ganesha", substitute: "Fresh tender lawn grass washed cleanly, or fresh mint sprig" },
        { original: "Panchamrit", substitute: "Mix of regular milk, curd, honey, sugar, and ghee from local stores" },
        { original: "Vedic Hawan Kund", substitute: "Small aluminum baking pan or heatproof earthenware bowl lined with foil" }
      ],
      whatsappCta: "Need help finding items? Ask Pandit on WhatsApp"
    },
    hi: {
      checklistBadge: "इंटरैक्टिव पूजा चेकलिस्ट",
      checklistProgress: `तैयार सामग्री: ${checkedCount} / ${totalItems}`,
      resetBtn: "चेकलिस्ट रीसेट करें",
      tapToToggle: "सामग्री एकत्र होने पर टैप करें",
      substitutesTitle: "विदेशों में सुलभ वैकल्पिक सामग्री गाइड",
      substitutesSub: "अमेरिका, यूके, कनाडा या ऑस्ट्रेलिया में सामान्य किराना स्टोर से मिलने वाले आसान विकल्प।",
      substitutesList: [
        { original: "तांबे/पीतल का कलश", substitute: "साफ कांच का पात्र या स्टील का लोटा" },
        { original: "आम के पत्ते", substitute: "पान के पत्ते या स्वच्छ तेजपत्ता" },
        { original: "दुर्वा (दूब घास)", substitute: "स्वच्छ हरी घास या पुदीने की टहनी" },
        { original: "पंचामृत", substitute: "दूध, दही, शहद, शक्कर और घी का मिश्रण" },
        { original: "हवन कुंड", substitute: "एल्युमिनियम ट्रे या मिट्टी का चौड़ा पात्र" }
      ],
      whatsappCta: "सामग्री में सहायता चाहिए? WhatsApp पर पूछें"
    },
    mr: {
      badge: "पूजा तयारी चेकलिस्ट",
      checklistProgress: `तयार साहित्य: ${checkedCount} / ${totalItems}`,
      resetBtn: "चेकलिस्ट रीसेट",
      tapToToggle: "साहित्य मिळाल्यावर टॅप करा",
      substitutesTitle: "परदेशातील सुलभ पर्यायी साहित्य यादी",
      substitutesSub: "अमेरिका, लंडन, कॅनडामध्ये सुपरमार्केटमध्ये सहज मिळणारे पूजेचे पर्याय.",
      substitutesList: [
        { original: "तांब्याचा कलश", substitute: "स्वच्छ काचेचे भांडे किंवा स्टीलचा तांब्या" },
        { original: "आंब्याची पाने", substitute: "विद्येची पाने किंवा स्वच्छ हिरवी पाने" },
        { original: "दुर्वा", substitute: "स्वच्छ धुतलेले गवत किंवा पुदिन्याची पाने" },
        { original: "पंचामृत", substitute: "दूध, दही, मध, साखर व तूप यांचे मिश्रण" },
        { original: "हवन कुंड", substitute: "अ‍ॅल्युमिनियम बेकिंग ट्रे किंवा मातीचे भांडे" }
      ],
      whatsappCta: "साहित्य समजत नाहीये? WhatsApp वर गुरुजींना विचारा"
    }
  }[language] || translations.en;

  const handleWhatsApp = () => {
    const waUrl = "https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20have%20questions%20about%20the%20Puja%20Samagri%20list%20and%20pantry%20substitutes.";
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: "Samagri Page WhatsApp",
      button_location: "samagri_page"
    });
    openWhatsApp(waUrl);
  };

  return (
    <main className="samagri-page" style={{ background: '#FFFDF9', minHeight: '100vh', padding: '3.5rem 0 0' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 2rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(212,175,55,0.15)', padding: '0.45rem 1.1rem', borderRadius: '99px', border: '1px solid #D4AF37', color: '#B8860B', fontWeight: 'bold', fontSize: '0.82rem' }}>
            <Sparkles style={{ width: '15px', height: '15px', color: '#D4AF37' }} />
            <span>{sm.header?.badge || "Vedic Puja Preparation Guide"}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', color: 'var(--secondary, #2A3B4C)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
            {sm.header?.title || "Sacred Offerings & Puja Samagri"}
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #5C6B7A)', lineHeight: '1.6', margin: '0 auto 1.5rem', maxWidth: '640px' }}>
            {sm.header?.subtitle || "Authentic materials for complete Vedic Vidhi. Designed with pantry-friendly items easily found in USA, UK, Canada & global supermarkets."}
          </p>

          {/* Progress & Reset Strip */}
          <div style={{ background: '#FFFFFF', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '14px', padding: '0.75rem 1.25rem', display: 'inline-flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#2A0E08', fontWeight: '700', fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>{translations.checklistProgress}</span>
            </div>
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                style={{ background: 'none', border: 'none', color: '#B45309', fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem', padding: '0.2rem 0.5rem' }}
              >
                <RotateCcw size={13} />
                <span>{translations.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* ── 1. VISUAL ALTAR BLUEPRINT DIAGRAM ── */}
        <AltarDiagram />

        {/* ── 2. COLLAPSIBLE NRI SUPERMARKET SUBSTITUTES ── */}
        <div style={{ margin: '0 auto 2.5rem', maxWidth: '880px', background: '#FFFFFF', borderRadius: '18px', border: '1.5px solid rgba(212,175,55,0.3)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.03)' }}>
          <button
            type="button"
            onClick={() => setShowSubstitutes(!showSubstitutes)}
            style={{ width: '100%', padding: '1.15rem 1.35rem', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', cursor: 'pointer', color: '#2A0E08', outline: 'none' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <ShoppingBag size={20} color="#D4AF37" />
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.98rem' }}>{translations.substitutesTitle}</div>
                <div style={{ fontSize: '0.8rem', color: '#6B5645' }}>{translations.substitutesSub}</div>
              </div>
            </div>
            {showSubstitutes ? <ChevronUp size={20} color="#B45309" /> : <ChevronDown size={20} color="#B45309" />}
          </button>

          {showSubstitutes && (
            <div style={{ padding: '0 1.35rem 1.25rem', borderTop: '1px solid rgba(212,175,55,0.18)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem', marginTop: '1rem' }}>
                {translations.substitutesList.map((sub, i) => (
                  <div key={i} style={{ background: '#FAF6F0', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #EFE5D5', fontSize: '0.85rem' }}>
                    <div style={{ color: '#92400E', fontWeight: '700', marginBottom: '0.2rem' }}>{sub.original}:</div>
                    <div style={{ color: '#4B382A' }}>➔ {sub.substitute}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="samagri-chip-carousel" style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {categoryList.map((cat, idx) => {
            const isActive = selectedCat === cat || (idx === 0 && selectedCat === categoriesObj.all);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className="samagri-filter-chip"
                style={{
                  padding: '0.5rem 1.15rem',
                  borderRadius: '50px',
                  fontSize: '0.84rem',
                  fontWeight: '700',
                  border: isActive ? '1.5px solid #D4AF37' : '1px solid #E5E7EB',
                  background: isActive ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                  color: isActive ? '#1A0B07' : 'var(--text-primary)',
                  boxShadow: isActive ? '0 4px 14px rgba(212, 175, 55, 0.3)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', color: '#8C7A5A', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
          💡 {translations.tapToToggle}
        </div>

        {/* ── 3. INTERACTIVE TICK-ABLE SAMAGRI GRID ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '3.5rem' }}>
          {filteredItems.map((item, idx) => {
            const isChecked = !!checkedMap[idx];
            return (
              <div 
                key={idx} 
                onClick={() => toggleCheck(idx)}
                style={{ 
                  background: isChecked ? 'rgba(5,150,105,0.06)' : '#FFFFFF',
                  borderRadius: '16px',
                  border: isChecked ? '1.5px solid #059669' : '1px solid rgba(212,175,55,0.25)',
                  boxShadow: isChecked ? '0 4px 16px rgba(5,150,105,0.12)' : '0 4px 18px rgba(42, 14, 8, 0.05)',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  userSelect: 'none',
                  position: 'relative'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>
                        {getIconForCategory(item.category)}
                      </span>
                      <h3 style={{ fontSize: '1.05rem', color: isChecked ? '#065F46' : '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0, fontWeight: '700', textDecoration: isChecked ? 'line-through' : 'none' }}>
                        {item.name}
                      </h3>
                    </div>

                    <div style={{ width: '26px', height: '26px', borderRadius: '50%', border: isChecked ? 'none' : '1.5px solid #D4AF37', background: isChecked ? '#059669' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                      {isChecked && <Check size={16} strokeWidth={3} />}
                    </div>
                  </div>

                  <p style={{ color: isChecked ? '#065F46' : '#6B5645', fontSize: '0.85rem', lineHeight: '1.5', margin: 0 }}>
                    {item.desc}
                  </p>
                </div>

                <div style={{ marginTop: '0.85rem', paddingTop: '0.65rem', borderTop: '1px dashed rgba(212,175,55,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                  <span style={{ color: '#8B6914', fontWeight: '600' }}>{item.category}</span>
                  <span style={{ background: isChecked ? 'rgba(5,150,105,0.15)' : 'rgba(217,119,6,0.12)', color: isChecked ? '#065F46' : '#D97706', padding: '0.2rem 0.55rem', borderRadius: '50px', fontWeight: '700' }}>
                    {item.qty}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── 4. SINGLE CLEAR WHATSAPP CTA BANNER ── */}
        <div style={{ marginBottom: '4rem', padding: '2.25rem 1.5rem', background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', borderRadius: '20px', border: '1.5px solid var(--accent-gold-border)', textAlign: 'center', color: '#FFFDF5' }}>
          <Sparkles style={{ width: '28px', height: '28px', margin: '0 auto 0.75rem', color: '#D4AF37' }} />
          <h2 style={{ fontSize: '1.6rem', color: '#FFFDF5', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
            {sm.banner?.title || "Need Sourcing Help for Your Home Ceremony?"}
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', maxWidth: '580px', margin: '0 auto 1.35rem', lineHeight: '1.55' }}>
            {sm.banner?.desc || "Don't worry if any traditional item is missing. Speak directly with our Pandit on WhatsApp for instant pantry substitute recommendations."}
          </p>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="btn-gold-primary"
            style={{ fontSize: '0.95rem', padding: '0.85rem 1.8rem', borderRadius: '12px', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <MessageSquare size={18} />
            <span>{translations.whatsappCta}</span>
          </button>
        </div>

      </div>

      {/* ── SACRED CONTACT & SOCIAL TRUST SUITE ─────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 768px) {
          .samagri-page {
            padding: 2rem 0 0 !important;
          }
          .samagri-chip-carousel {
            justify-content: flex-start !important;
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.5rem;
            margin-left: -1rem;
            margin-right: -1rem;
            padding-left: 1rem;
            padding-right: 1rem;
            scrollbar-width: none;
          }
          .samagri-chip-carousel::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
