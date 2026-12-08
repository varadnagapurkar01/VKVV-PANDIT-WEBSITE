import React from 'react';
import { Check, ShieldCheck, MessageSquare, Globe, HeartHandshake, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';
import { trackWhatsAppClick } from '../services/analytics';
import { openWhatsApp } from '../services/leadService';
import SacredContactSuite from '../components/SacredContactSuite';

export default function Pricing() {
  const { language } = useLanguage();
  const {
    season,
    offer,
    isOfferActive,
    offerPricing,
    offerCountries,
    offerCountryCode,
    setOfferCountryCode
  } = useSeason();
  const lang = language === 'hi' || language === 'mr' ? language : 'en';

  const activePrice = isOfferActive ? offerPricing.firstPujaDisplay : offerPricing.regularDisplay;

  const t = {
    en: {
      badge: isOfferActive ? `${season.emoji} First puja 60% off until 31 Dec` : `${season.emoji} ${season.label.en}`,
      title: isOfferActive ? 'First puja 60% off until 31 Dec' : 'Live Video-Guided Vedic Puja Dakshina',
      subtitle: 'Live 1-on-1 private Google Meet guidance with authentic Vedic Vidhi for your home altar — no matter where you live.',
      cardPill: isOfferActive ? 'First-time clients · Valid until 31 Dec 2026' : 'Live 1-on-1 Vedic Ceremony',
      sessionHeading: 'Ganpati Abhishek, Rudra Abhishek, Shanti Path & Ram Raksha Path',
      sessionSub: 'Pick any one puja for your family with live step-by-step Pandit guidance, Gotra Sankalpa, and simple preparation notes.',
      dakshinaLabel: isOfferActive ? 'First puja 60% off until 31 Dec' : 'Dakshina',
      priceLine: isOfferActive
        ? `Regular: ${offerPricing.regularDisplay}, your first puja: ${offerPricing.firstPujaDisplay}`
        : `Regular: ${offerPricing.regularDisplay}`,
      perSession: '/ session',
      durationBadge: 'Complete family ceremony · Duration: 45 - 75 mins',
      includedTitle: 'What is included in your live session:',
      inclusions: [
        { title: 'Live 1-on-1 Google Meet Session', desc: 'Connect via Google Meet with our Pandit guiding your family hands-on' },
        { title: 'Vedic Gotra & Family Sankalpa', desc: "Sacred invocation recited with all family members' names and ancestral Gotra" },
        { title: 'Supermarket Prep Checklist', desc: 'Pantry-friendly grocery substitute list provided days in advance' },
        { title: 'Trilingual Family Explanations', desc: 'Continuous guidance in English, Hindi, or Marathi so children understand every step' },
        { title: 'Global Timezone Alignment', desc: 'Auspicious Muhurat scheduled matching your local morning or evening hours' },
        { title: 'Complete Aarti & Ashirvachan', desc: 'Dhyan, Avahan, Abhishek, Aarti, and personalized Vedic blessings' }
      ],
      commitmentsTitle: 'Our Shastric Transparency Commitments',
      commitments: [
        {
          icon: <Globe size={22} />,
          title: 'Global Timezone Match',
          desc: 'Scheduled around your clock across USA, UK, Canada, Australia, UAE, and Singapore.'
        },
        {
          icon: <HeartHandshake size={22} />,
          title: 'Zero Sourcing Stress',
          desc: 'Pantry-friendly substitute lists designed for life away from India.'
        },
        {
          icon: <MessageSquare size={22} />,
          title: 'Questions? WhatsApp Us',
          desc: 'Have questions about Muhurat or preparation? Message us directly on WhatsApp (+91 8600671512).'
        }
      ],
      otherPujasNote: 'Custom & Festival Pujas (Vastu Shanti, Griha Pravesh, Navchandi, Satyanarayan):',
      otherPujasBtn: 'Message on WhatsApp (+91 8600671512)',
      paymentNotice: 'Payment Transparency: Session bookings are secured upon advance Dakshina; payments are processed by a third-party PCI-DSS compliant payment processor; we do not store card details on our servers.',
      ctaBtn: `Book on WhatsApp (${activePrice})`,
      ctaSub: 'Direct connection via WhatsApp (+91 8600671512) · We confirm your Muhurat immediately.'
    },
    hi: {
      badge: isOfferActive ? `${season.emoji} पहली पूजा 31 दिसंबर तक 60% छूट` : `${season.emoji} ${season.label.hi}`,
      title: isOfferActive ? 'पहली पूजा 31 दिसंबर तक 60% छूट' : 'लाइव वैदिक पूजा दक्षिणा',
      subtitle: 'संपूर्ण वैदिक विधि एवं सगोत्र संकल्प सहित लाइव १-ऑन-१ Google Meet वीडियो मार्गदर्शन — आप विश्व में कहीं भी हों।',
      cardPill: isOfferActive ? 'नए यजमानों के लिए · 31 दिसंबर 2026 तक मान्य' : '१-ऑन-१ लाइव वैदिक अनुष्ठान',
      sessionHeading: 'गणपति अभिषेक, रुद्राभिषेक, शांति पाठ एवं राम रक्षा पाठ',
      sessionSub: 'इनमें से कोई भी एक पूजा चुनें — सगोत्र संकल्प व चरणबद्ध लाइव पंडित मार्गदर्शन के साथ।',
      dakshinaLabel: isOfferActive ? 'पहली पूजा 31 दिसंबर तक 60% छूट' : 'दक्षिणा',
      priceLine: isOfferActive
        ? `नियमित: ${offerPricing.regularDisplay}, आपकी पहली पूजा: ${offerPricing.firstPujaDisplay}`
        : `नियमित: ${offerPricing.regularDisplay}`,
      perSession: '/ सत्र',
      durationBadge: 'संपूर्ण पारिवारिक अनुष्ठान · समय: ४५ - ७५ मिनट',
      includedTitle: 'आपके लाइव पूजा सत्र में क्या सम्मिलित है:',
      inclusions: [
        { title: '१-ऑन-१ Google Meet सत्र', desc: 'Google Meet द्वारा पंडित जी का प्रत्यक्ष मार्गदर्शन' },
        { title: 'सगोत्र वैदिक संकल्प', desc: 'परिवार के सभी सदस्यों के नाम व गोत्र सहित विधिवत वैदिक संकल्प' },
        { title: 'सरल किराना चेकलिस्ट', desc: 'घर पर आसानी से मिलने वाली पूजा सामग्री की पूर्व तैयारी सूची' },
        { title: 'सरल भाषा में भावार्थ', desc: 'हिन्दी, मराठी या अंग्रेजी में मंत्रों का सुंदर अर्थ ताकि बच्चे भी समझें' },
        { title: 'स्थानीय समय अनुकूलन', desc: 'आपके देश के समय अनुसार शुभ मुहूर्त का सटीक निर्धारण' },
        { title: 'आरती व महा आशीर्वचन', desc: 'ध्यान, आवाहन, अभिषेक, आरती एवं संपूर्ण परिवार को पावन आशीर्वाद' }
      ],
      commitmentsTitle: 'हमारी शास्त्रीय शुचिता प्रतिज्ञा',
      commitments: [
        {
          icon: <Globe size={22} />,
          title: 'वैश्विक समय अनुकूलन',
          desc: 'USA, UK, कनाडा, ऑस्ट्रेलिया आदि देशों के समय अनुसार सुलभ सत्र।'
        },
        {
          icon: <HeartHandshake size={22} />,
          title: 'सामग्री का कोई तनाव नहीं',
          desc: 'विदेशों में मिलने वाली सामान्य वस्तुओं के साथ सरल पूजा विकल्प।'
        },
        {
          icon: <MessageSquare size={22} />,
          title: 'कोई प्रश्न? WhatsApp करें',
          desc: 'मुहूर्त या तैयारी से जुड़े किसी भी प्रश्न के लिए सीधे WhatsApp (+91 8600671512) पर संपर्क करें।'
        }
      ],
      otherPujasNote: 'अन्य विशेष पूजाओं (वास्तु शांति, गृह प्रवेश, नवचंडी, सत्यनारायण) हेतु:',
      otherPujasBtn: 'WhatsApp पर संदेश भेजें (+91 8600671512)',
      paymentNotice: 'भुगतान पारदर्शिता: सत्र बुकिंग अग्रिम दक्षिणा द्वारा सुरक्षित की जाती है; भुगतान सुरक्षित PCI-DSS अनुपालन गेटवे द्वारा होता है; कार्ड विवरण सुरक्षित रहते हैं।',
      ctaBtn: `WhatsApp पर बुक करें (${activePrice})`,
      ctaSub: 'WhatsApp (+91 8600671512) पर सीधा संपर्क · शुभ मुहूर्त की तत्काल पुष्टि।'
    },
    mr: {
      badge: isOfferActive ? `${season.emoji} पहिली पूजा ३१ डिसेंबरपर्यंत ६०% सूट` : `${season.emoji} ${season.label.mr}`,
      title: isOfferActive ? 'पहिली पूजा ३१ डिसेंबरपर्यंत ६०% सूट' : 'थेट वैदिक पूजा दक्षिणा',
      subtitle: 'शास्त्रोक्त वैदिक विधी व सगोत्र संकल्पासह थेट १-ऑन-१ Google Meet व्हिडिओ मार्गदर्शन — जगभरात कुठेही.',
      cardPill: isOfferActive ? 'नवीन यजमानांसाठी · ३१ डिसेंबर २०२६ पर्यंत वैध' : 'थेट १-ऑन-१ वैदिक पूजा',
      sessionHeading: 'गणपती अभिषेक, रुद्राभिषेक, शांती पाठ व रामरक्षा पाठ',
      sessionSub: 'यांपैकी कोणतीही एक पूजा निवडा — सगोत्र संकल्पासह थेट टप्प्याटप्प्याने गुरुजींचे मार्गदर्शन.',
      dakshinaLabel: isOfferActive ? 'पहिली पूजा ३१ डिसेंबरपर्यंत ६०% सूट' : 'दक्षिणा',
      priceLine: isOfferActive
        ? `नियमित: ${offerPricing.regularDisplay}, तुमची पहिली पूजा: ${offerPricing.firstPujaDisplay}`
        : `नियमित: ${offerPricing.regularDisplay}`,
      perSession: '/ सत्र',
      durationBadge: 'संपूर्ण कौटुंबिक विधी · कालावधी: ४५ - ७५ मिनिटे',
      includedTitle: 'थेट पूजा सत्रामध्ये काय समाविष्ट आहे:',
      inclusions: [
        { title: 'थेट १-ऑन-१ Google Meet सत्र', desc: 'Google Meet वरून गुरुजींचे प्रत्यक्ष मार्गदर्शन' },
        { title: 'सगोत्र वैदिक कौटुंबिक संकल्प', desc: 'कुटुंबातील सर्व सदस्यांच्या नावे व गोत्रासह विधिवत संकल्प' },
        { title: 'स्थानिक किराणा साहित्याची यादी', desc: 'स्थानिक दुकानांमध्ये मिळणाऱ्या साहित्याची सोपी चेकलिस्ट आधीच दिली जाते' },
        { title: 'सर्वांना समजेल असे सोपे स्पष्टीकरण', desc: 'मराठी, इंग्रजी किंवा हिंदीत विधींचा अर्थ जेणेकरून मुलेही उत्साहाने भाग घेतील' },
        { title: 'स्थानिक वेळेनुसार अचूक मुहूर्त', desc: 'तुमच्या परदेशातील वेळेनुसार सकाळी किंवा संध्याकाळी अनुकूल वेळ' },
        { title: 'आरती व विशेष आशीर्वचन', desc: 'ध्यान, आवाहन, अभिषेक, आरती व संपूर्ण कुटुंबासाठी आशीर्वाद' }
      ],
      commitmentsTitle: 'आमची प्रामाणिक शास्त्रीय तत्त्वे',
      commitments: [
        {
          icon: <Globe size={22} />,
          title: 'जागतिक वेळेची सोय',
          desc: 'अमेरिका, लंडन, कॅनडा, ऑस्ट्रेलिया येथील स्थानिक वेळेनुसार सत्र नियोजन.'
        },
        {
          icon: <HeartHandshake size={22} />,
          title: 'साहित्याचा कोणताही ताण नाही',
          desc: 'परदेशातील सुपरमार्केटमध्ये सहज मिळणाऱ्या पर्यायी साहित्यासह सोपी पूजा.'
        },
        {
          icon: <MessageSquare size={22} />,
          title: 'काही प्रश्न? WhatsApp करा',
          desc: 'मुहूर्त किंवा तयारीबाबत कोणत्याही शंकेसाठी आम्हाला थेट WhatsApp (+91 8600671512) वर संपर्क करा.'
        }
      ],
      otherPujasNote: 'इतर पूजांसाठी (वास्तुशांती, गृहप्रवेश, नवचंडी, सत्यनारायण):',
      otherPujasBtn: 'WhatsApp वर संपर्क साधा (+91 8600671512)',
      paymentNotice: 'पेमेंट सुरक्षा: सर्व सत्रे आगाऊ दक्षिणेसह आरक्षित केली जातात; सर्व पेमेंट्स PCI-DSS सुरक्षित पेमेंट गेटवेद्वारे होतात; आम्ही कार्ड माहिती साठवत नाही.',
      ctaBtn: `WhatsApp वर बुक करा (${activePrice})`,
      ctaSub: 'WhatsApp (+91 8600671512) वर त्वरित संपर्क · शुभ मुहूर्त निश्चिती.'
    }
  }[lang];

  const handleWhatsAppBooking = () => {
    const msg = isOfferActive
      ? `Namaste VKVV Pandit. I am a first-time client and would like to book my first puja with 60% off until 31 Dec (${offerPricing.name} - Regular: ${offerPricing.regularDisplay}, First puja: ${offerPricing.firstPujaDisplay}).`
      : `Namaste VKVV Pandit. I would like to book a live guided puja (${offerPricing.name} - ${offerPricing.regularDisplay}).`;
    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(msg)}`;
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: `Book Puja (${offerPricing.name} ${activePrice})`,
      button_location: 'pricing_page_main_card'
    });
    openWhatsApp(waUrl);
  };

  return (
    <main className="pricing-page" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '4rem' }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="bg-maroon-sanctuary"
        style={{
          padding: '4rem 1rem 3.25rem',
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
              background: 'rgba(220,38,38,0.22)',
              border: '1px solid rgba(245,158,11,0.55)',
              color: '#FDE68A',
              padding: '0.38rem 1.15rem',
              borderRadius: '50px',
              fontSize: '0.82rem',
              fontWeight: '800',
              marginBottom: '1rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            <Tag size={14} color="#F59E0B" />
            <span>{t.badge}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.85rem', color: '#FFFDF5', lineHeight: '1.2' }}>
            {t.title}
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.05rem', lineHeight: '1.65', maxWidth: '680px', margin: '0 auto' }}>
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* ── MAIN OFFER & PRICE CARD (ONE VISITOR COUNTRY PRICE ONLY) ── */}
      <section className="section-padding" style={{ padding: '3.5rem 1rem' }}>
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '2px solid #D4AF37',
              boxShadow: '0 16px 45px rgba(212,175,55,0.16)',
              padding: 'clamp(1.4rem, 4vw, 3rem)',
              position: 'relative',
              boxSizing: 'border-box'
            }}
          >
            <div
              style={{
                display: 'inline-block',
                background: isOfferActive
                  ? 'linear-gradient(135deg, #DC2626 0%, #B91C1C 55%, #D97706 100%)'
                  : 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                color: isOfferActive ? '#FFFDF5' : '#2A0E08',
                fontSize: '0.78rem',
                fontWeight: '800',
                padding: '0.38rem 1.15rem',
                borderRadius: '50px',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '1.25rem'
              }}
            >
              {t.cardPill}
            </div>

            <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2.15rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.65rem', lineHeight: '1.3' }}>
              {t.sessionHeading}
            </h2>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.6', margin: '0 0 1.75rem' }}>
              {t.sessionSub}
            </p>

            {/* Price Box with Small Country Selector */}
            <div
              style={{
                background: 'linear-gradient(135deg, #FAF6F0 0%, #F5EDE0 100%)',
                border: '1.5px solid rgba(212,175,55,0.45)',
                borderRadius: '18px',
                padding: 'clamp(1.1rem, 3vw, 1.75rem)',
                margin: '0 0 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                boxSizing: 'border-box'
              }}
            >
              <div>
                <div style={{ fontSize: '0.8rem', color: '#B45309', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  {t.dakshinaLabel} ({offerPricing.name})
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 'clamp(2.3rem, 6vw, 3.3rem)', fontWeight: '900', color: isOfferActive ? '#B91C1C' : '#2A0E08', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                    {activePrice}
                  </span>
                  {isOfferActive && (
                    <span style={{ fontSize: '1.25rem', color: '#8C786F', textDecoration: 'line-through', fontWeight: 700 }}>
                      {offerPricing.regularDisplay}
                    </span>
                  )}
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '600' }}>
                    {t.perSession}
                  </span>
                </div>
                <div style={{ fontSize: '0.9rem', color: '#2A0E08', marginTop: '0.45rem', fontWeight: '700' }}>
                  {t.priceLine}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#6B4C2A', marginTop: '0.25rem', fontWeight: '500' }}>
                  {t.durationBadge}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.6rem' }}>
                <select
                  value={offerCountryCode}
                  onChange={(e) => setOfferCountryCode(e.target.value)}
                  aria-label="Select country currency"
                  style={{
                    background: '#FFFFFF',
                    border: '1.5px solid #D4AF37',
                    borderRadius: '10px',
                    color: '#2A0E08',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    padding: '0.45rem 0.75rem',
                    minHeight: '38px',
                    cursor: 'pointer'
                  }}
                >
                  {offerCountries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
                {isOfferActive && (
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
                      color: '#FFFDF5',
                      border: '2px solid #F59E0B',
                      borderRadius: '14px',
                      padding: '0.45rem 0.95rem',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      boxShadow: '0 8px 20px rgba(220,38,38,0.22)'
                    }}
                  >
                    {offer.badgeText[lang]}
                  </div>
                )}
              </div>
            </div>

            {/* Inclusions Grid */}
            <div style={{ marginBottom: '2.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#2A0E08', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
                {t.includedTitle}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {t.inclusions.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start', background: '#FAF6F0', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #EFE5D5' }}>
                    <Check size={18} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#2A0E08', marginBottom: '0.15rem' }}>{feat.title}</div>
                      <div style={{ fontSize: '0.8rem', color: '#5C4E43', lineHeight: '1.45' }}>{feat.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={handleWhatsAppBooking}
              className="btn-gold-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '1rem 1.5rem',
                fontSize: '1.05rem',
                fontWeight: '800',
                borderRadius: '14px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                boxShadow: '0 6px 20px rgba(212,175,55,0.35)'
              }}
            >
              <MessageSquare size={20} />
              <span>{t.ctaBtn}</span>
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: '#8C7A5A', marginTop: '1rem', marginBottom: 0 }}>
              {t.ctaSub}
            </p>
          </div>

          {/* ── OTHER PUJAS WHATSAPP NOTICE BOX ── */}
          <div
            style={{
              marginTop: '2rem',
              padding: '1.35rem 1.5rem',
              borderRadius: '18px',
              background: '#FFFFFF',
              border: '1.5px solid rgba(212,175,55,0.35)',
              boxShadow: '0 4px 16px rgba(42,14,8,0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ fontWeight: '800', fontSize: '1rem', color: '#2A0E08', marginBottom: '0.2rem' }}>
                {t.otherPujasNote}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Satyanarayan, Vastu Shanti, Griha Pravesh, Birthday, Rudrabhishek &amp; Custom Ceremonies
              </div>
            </div>
            <a
              href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20inquire%20about%20the%20dakshina%20and%20details%20for%20our%20family%20puja."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.4rem',
                borderRadius: '50px',
                fontSize: '0.88rem',
                fontWeight: '700',
                textDecoration: 'none'
              }}
            >
              <MessageSquare size={16} />
              <span>{t.otherPujasBtn}</span>
            </a>
          </div>

          {/* ── 3 TRUST PILLARS ── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '2.5rem' }}>
            {t.commitments.map((g, i) => (
              <div key={i} style={{ background: '#FFFFFF', padding: '1.35rem', borderRadius: '16px', border: '1px solid rgba(212,175,55,0.25)' }}>
                <div style={{ color: '#D4AF37', marginBottom: '0.65rem' }}>{g.icon}</div>
                <h4 style={{ margin: '0 0 0.35rem', color: '#2A0E08', fontSize: '0.98rem', fontWeight: '700' }}>{g.title}</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{g.desc}</p>
              </div>
            ))}
          </div>

          {/* ── PAYMENT & COMPLIANCE NOTICE ── */}
          <div style={{ marginTop: '2rem', padding: '1.25rem 1.35rem', borderRadius: '16px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
            <ShieldCheck size={24} color="#D4AF37" style={{ flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#5C3D1A', lineHeight: '1.5' }}>
              {t.paymentNotice}
            </p>
          </div>

        </div>
      </section>

      <SacredContactSuite />
    </main>
  );
}
