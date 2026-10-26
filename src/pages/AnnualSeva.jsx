import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, MessageSquare, ShieldCheck, HeartHandshake, Package, Calendar, ArrowRight, HelpCircle, ChevronDown, Award, BellRing, Gift, Star, PhoneCall, Shield, Flame } from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function AnnualSeva() {
  const { content, language } = useLanguage();
  const seva = content.annualSeva || {};

  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('all-in-one');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    gotra: '',
    city: '',
    plan: 'Sampoorna Kul-Kalyan Maha Seva',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = `Namaste VKVV Panditji. I would like to enroll our family in the Annual Vedic Seva plan: *${formData.plan}*.\n\n👤 *Yajman Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📜 *Gotra:* ${formData.gotra || 'Not Known'}\n📍 *City / Address:* ${formData.city}\n📝 *Family Details:* ${formData.notes || 'None'}\n\nPlease guide me with the enrollment process.`;
    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(message)}`;

    // Fire events BEFORE redirect with transport_type: 'beacon'
    trackGenerateLead({
      lead_type: 'booking_form_submission',
      form_name: 'annual_seva_enrollment_form',
      ritual_name: `Annual Seva: ${formData.plan}`,
      customer_name: formData.name,
      customer_phone: formData.phone,
      customer_location: formData.city,
      transport_type: 'beacon'
    });

    trackWhatsAppClick({
      link_url: waUrl,
      link_text: `Register & Connect on WhatsApp (${formData.plan})`,
      button_location: 'annual_seva_registration_form',
      transport_type: 'beacon'
    });

    leadService.addBooking({
      name: formData.name,
      ritual: `Annual Seva: ${formData.plan}`,
      location: formData.city,
      notes: `Phone: ${formData.phone} | Gotra: ${formData.gotra} | Notes: ${formData.notes}`
    });
    setSubmitted(true);

    // Send Web3Forms email notification (max 4 sec timeout)
    await sendLeadNotification({
      name: formData.name,
      phone: formData.phone,
      country: formData.city || 'Not Specified',
      ritual: `Annual Seva: ${formData.plan}`,
      preferredLanguage: language || 'en',
      dateTime: new Date().toLocaleString(),
      message: `Plan: ${formData.plan} | Gotra: ${formData.gotra || 'Not Known'} | City / Address: ${formData.city} | Family Details: ${formData.notes || 'None'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  const hero = seva.hero || {};
  const why = seva.whyChoose || {};
  const plans = seva.plansSection?.plans || [];
  const steps = seva.howItWorks?.steps || [];
  const faqs = seva.faq?.items || [];

  // Annual Vedic Seva Features
  const prasadItems = language === 'mr' ? [
    { icon: "📜", title: "सगोत्र वैदिक संकल्प", desc: "कुटुंबातील सर्व सदस्यांच्या नावे दरमहा शास्त्रोक्त संकल्प" },
    { icon: "🪔", title: "थेट पूजा मार्गदर्शन", desc: "लाईव्ह व्हिडिओ व सुलभ देवघर मांडणी मार्गदर्शन" },
    { icon: "📋", title: "स्थानिक साहित्य यादी", desc: "स्थानिक बाजारपेठेत सहज उपलब्ध पूजा तयारी चेकलिस्ट" },
    { icon: "🙏", title: "सगोत्र वैदिक आशीर्वचन", desc: "कुटुंबातील सर्व सदस्यांच्या नावे गुरुजींचे विशेष आशीर्वचन" }
  ] : language === 'hi' ? [
    { icon: "📜", title: "सगोत्र वैदिक संकल्प", desc: "परिवार के सभी सदस्यों के नाम से प्रतिमाह विधिवत संकल्प" },
    { icon: "🪔", title: "लाइव पूजा मार्गदर्शन", desc: "लाइव वीडियो व आसान पूजा वेदी तैयारी मार्गदर्शन" },
    { icon: "📋", title: "स्थानिक सामग्री सूची", desc: "आसानी से मिलने वाली सामग्री की तैयारी चेकलिस्ट" },
    { icon: "🙏", title: "सगोत्र वैदिक आशीर्वचन", desc: "परिवार के सभी सदस्यों के नाम से आचार्य जी का आशीर्वचन" }
  ] : [
    { icon: "📜", title: "Personalized Gotra Sankalpa", desc: "Sacred monthly invocation with your family's exact names and Gotra" },
    { icon: "🪔", title: "Live Guided Ritual Session", desc: "Step-by-step altar setup and interactive video guidance" },
    { icon: "📋", title: "Pantry-Friendly Prep Checklist", desc: "Simple supermarket substitute list provided days before each puja" },
    { icon: "🙏", title: "Vedic Gotra Ashirvachan", desc: "Personal blessing and spiritual guidance for your entire family" }
  ];

  // 12-Month Divine Cycle
  const monthlyCycle = language === 'mr' ? [
    { month: "महिना १", title: "श्री गणपती अभिषेक", desc: "विघ्नहर्त्यांचा अभिषेक व कौटुंबिक संकल्प" },
    { month: "महिना २", title: "पावन रुद्राभिषेक", desc: "महादेवांचा अभिषेक व शांती प्रार्थना" },
    { month: "महिना ३", title: "११ श्रीराम स्तोत्र पाठ", desc: "पारंपरिक श्रीराम स्तोत्र पठण व प्रार्थना" },
    { month: "महिना ४", title: "मारुती अभिषेक", desc: "हनुमान चालीसा पाठ व मारुती अभिषेक" },
    { month: "महिना ५", title: "देवी सप्तशती पाठ", desc: "कुटुंबाच्या सुख-समृद्धीसाठी पाठ" },
    { month: "महिना ६-११", title: "अविरत मासिक अभिषेक", desc: "प्रत्येक महिन्याला सगोत्र संकल्प व विधी" },
    { month: "महिना १२", title: "वार्षिक सेवा सांगता", desc: "विशेष सांगता प्रार्थना व पारिवारिक आशीर्वाद" }
  ] : language === 'hi' ? [
    { month: "माह १", title: "श्री गणपति अभिषेक", desc: "विघ्नहर्ता का अभिषेक व पारिवारिक संकल्प" },
    { month: "माह २", title: "पावन रुद्राभिषेक", desc: "महादेव का अभिषेक व शांति प्रार्थना" },
    { month: "माह ३", title: "११ श्रीराम स्तोत्र पाठ", desc: "पारंपरिक श्रीराम स्तोत्र पाठ व मंगल प्रार्थना" },
    { month: "माह ४", title: "मारुति अभिषेक", desc: "हनुमान चालीसा पाठ व मारुति अभिषेक" },
    { month: "माह ५", title: "देवी सप्तशती पाठ", desc: "परिवार की सुख-समृद्धि हेतु पाठ" },
    { month: "माह ६-११", title: "निरंतर मासिक अभिषेक", desc: "प्रतिमाह सगोत्र संकल्प व अनुष्ठान" },
    { month: "माह १२", title: "वार्षिक सेवा पूर्णता", desc: "विशेष पूर्णाहूति प्रार्थना व पारिवारिक आशीर्वाद" }
  ] : [
    { month: "Month 1", title: "Shri Ganpati Abhishek", desc: "Auspicious invocation & Gotra Sankalpa" },
    { month: "Month 2", title: "Shiva Rudrabhishek", desc: "Vitality, peace and sacred chants" },
    { month: "Month 3", title: "11 Shri Ram Stotra", desc: "Classical devotional chanting session" },
    { month: "Month 4", title: "Maruti Abhishek", desc: "Devotional Hanuman Chalisa & abhishek" },
    { month: "Month 5", title: "Devi Saptashati Path", desc: "Devi worship and traditional chanting" },
    { month: "Month 6-11", title: "Continuous Seva", desc: "Monthly abhishek & video updates" },
    { month: "Month 12", title: "Annual Seva Consecration", desc: "Annual concluding prayer and family blessings" }
  ];

  return (
    <main className="annual-seva-page" style={{ background: '#FAF6F0', minHeight: '100vh' }}>
      
      {/* ── 1. SACRED HERO SECTION ── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{
          position: 'relative',
          padding: '4.5rem 0 5rem',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(212, 175, 55, 0.3)'
        }}
      >
        {/* Glow ambient halos */}
        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '850px', height: '450px', background: 'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3.5rem', alignItems: 'center' }} className="annual-hero-grid">
            
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.18)', border: '1px solid rgba(212,175,55,0.45)', color: '#F59E0B', padding: '0.45rem 1.25rem', borderRadius: '50px', fontSize: '0.84rem', fontWeight: '800', marginBottom: '1.25rem', letterSpacing: '0.04em' }}
              >
                <Sparkles size={15} color="#F59E0B" />
                <span>{hero.badge || "🔱 Continuous Divine Grace • Annual Vedic Seva"}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)',
                  color: '#FFFDF5',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: '1.25',
                  marginBottom: '1.2rem',
                  textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                }}
              >
                {hero.title || "Year-Round Vedic Guidance & Rituals for Your Entire Family"}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={{
                  fontSize: '1.1rem',
                  color: 'rgba(255,255,255,0.92)',
                  lineHeight: '1.8',
                  marginBottom: '2rem',
                  maxWidth: '700px'
                }}
              >
                {hero.subtitle || "One simple commitment, twelve months of unbroken divine grace."}
              </motion.p>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <a
                  href={`https://wa.me/918600671512?text=${encodeURIComponent("Namaste VKVV Pandit. I am interested in enrolling our family in the Annual Vedic Seva. Please share complete details.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}
                >
                  <MessageSquare size={18} />
                  <span>{hero.ctaWhatsApp || "Enroll in Annual Seva on WhatsApp"}</span>
                </a>
                <a
                  href="#plans"
                  className="btn-outline-gold"
                  style={{ fontSize: '0.95rem', padding: '0.9rem 1.8rem' }}
                >
                  <span>{hero.ctaExplore || "View Seva Plans"}</span>
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Authentic Lineage Trust Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: '#FDE68A', fontSize: '0.86rem', opacity: 0.9 }}>
                <ShieldCheck size={18} color="#F59E0B" />
                <span>{language === 'mr' ? "२०+ वर्षांची ऋग्वेदीय परंपरा • शास्त्रोक्त सगोत्र संकल्प" : language === 'hi' ? "२०+ वर्षों की ऋग्वेदीय परंपरा • प्रामाणिक सगोत्र संकल्प" : "20+ Years Rigvedic Lineage • Authentic Gotra Sankalpa"}</span>
              </div>
            </div>

            {/* Right Hero Image Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              style={{ position: 'relative' }}
            >
              <div style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '2px solid rgba(212,175,55,0.45)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 35px rgba(212,175,55,0.15)',
                background: '#1C0F08'
              }}>
                <img
                  src="/Photos/vedic_abhishekam_hero.jpg"
                  alt="Vedic Abhishekam by Hereditary Pandit"
                  style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  right: '12px',
                  background: 'rgba(22, 11, 6, 0.9)',
                  border: '1px solid rgba(212,175,55,0.4)',
                  borderRadius: '14px',
                  padding: '0.75rem 1rem',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div style={{ color: '#FFFDF5', fontSize: '0.86rem', fontWeight: 700 }}>
                    🔱 {language === 'mr' ? "शास्त्रोक्त अभिषेक व सगोत्र विधी" : language === 'hi' ? "शास्त्रोक्त अभिषेक व सगोत्र अनुष्ठान" : "Authentic Gotra Abhishek"}
                  </div>
                  <span style={{ color: '#F59E0B', fontSize: '0.74rem', fontWeight: 800, background: 'rgba(212,175,55,0.15)', padding: '0.2rem 0.55rem', borderRadius: '50px' }}>
                    100% Authentic
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 2. WHY CHOOSE ANNUAL SEVA (EMOTIONAL & SACRED) ── */}
      <section style={{ padding: '5rem 0', background: '#FFFDF9', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <ShieldCheck size={16} />
              <span>{why.badge || "Spiritual Significance"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.85rem' }}>
              {why.title || "Why Families Choose Annual Vedic Seva"}
            </h2>
            <p style={{ fontSize: '1.02rem', color: '#6B4C2A', lineHeight: '1.7' }}>
              {why.subtitle || "In the bustle of modern life, maintaining unbroken spiritual discipline and regular rituals can be challenging. Our hereditary pandits ensure your family's spiritual well-being remains continuous and vibrant."}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.8rem' }}>
            {(why.cards || []).map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '2rem 1.6rem',
                  border: '1.5px solid rgba(212,175,55,0.28)',
                  boxShadow: '0 8px 30px rgba(42,14,8,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ fontSize: '2.4rem', lineHeight: 1 }}>{card.icon}</div>
                <h3 style={{ fontSize: '1.15rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', fontWeight: 800, margin: 0 }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#6B4C2A', lineHeight: '1.65', margin: 0 }}>
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. ANNUAL SEVA INCLUSIONS & FEATURES ── */}
      <section style={{ padding: '5rem 0', background: 'radial-gradient(ellipse at center, #261108 0%, #160A04 100%)', color: '#FFFDF5', borderBottom: '1px solid rgba(212,175,55,0.3)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#F59E0B', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <Gift size={16} />
              <span>{language === 'mr' ? "वार्षिक सेवा वैशिष्ट्ये" : language === 'hi' ? "वार्षिक सेवा विशेषताएं" : "Annual Seva Inclusions"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', marginBottom: '0.85rem' }}>
              {language === 'mr' ? "वार्षिक सेवेमध्ये काय समाविष्ट आहे?" : language === 'hi' ? "वार्षिक सेवा में क्या शामिल है?" : "What Is Included in Your Annual Seva"}
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'rgba(255,255,255,0.82)', lineHeight: '1.7' }}>
              {language === 'mr' ? "वर्षभर होणाऱ्या १२ मासिक विधींमध्ये आपल्या कुटुंबासाठी सगोत्र संकल्प, थेट लाईव्ह दर्शन आणि विधी तयारी मार्गदर्शिका समाविष्ट आहे." : language === 'hi' ? "वर्षभर होने वाले १२ मासिक अनुष्ठानों में आपके परिवार के लिए सगोत्र संकल्प, लाइव दर्शन और पूजा तैयारी मार्गदर्शिका शामिल है।" : "Complete spiritual guidance across twelve months of Vedic rituals, including personalized Gotra Sankalp, live session access, and prep checklists."}
            </p>
          </div>

          {/* Master Seva Showcase Image */}
          <div style={{ maxWidth: '860px', margin: '0 auto 3rem', borderRadius: '24px', overflow: 'hidden', border: '2px solid rgba(245,158,11,0.5)', boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(245,158,11,0.18)' }}>
            <img 
              src="/Photos/annual_vedic_prasad_kit.jpg" 
              alt="Annual Vedic Ritual and Chanting Guidance"
              style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.6rem' }}>
            {prasadItems.map((item, idx) => (
              <div 
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '20px',
                  padding: '2rem 1.6rem',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ fontSize: '2.5rem', lineHeight: 1 }}>{item.icon}</div>
                <h3 style={{ color: '#FDE68A', fontSize: '1.15rem', fontFamily: 'var(--font-heading)', fontWeight: 800, margin: 0 }}>
                  {item.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: '1.6', margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. THREE SACRED SEVA PLANS (CORE OFFERINGS) ── */}
      <section id="plans" style={{ padding: '5.5rem 0', background: 'linear-gradient(180deg, #FAF3E0 0%, #FDF8EF 100%)' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.4)', color: '#8B6914', padding: '0.4rem 1.1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.85rem' }}>
              <Award size={15} color="#D4AF37" />
              <span>{seva.plansSection?.badge || "Flexible Offerings"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.9rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.85rem' }}>
              {seva.plansSection?.title || "Choose Your Family's Annual Seva Plan"}
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#6B4C2A', lineHeight: '1.7', maxWidth: '640px', margin: '0 auto' }}>
              {seva.plansSection?.subtitle || "Select the spiritual offering that best resonates with your family's aspirations. All plans include personal Gotra Sankalp and live ritual guidance."}
            </p>
          </div>

          {/* Pricing / Plan Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'stretch' }}>
            {plans.map((plan, idx) => {
              const isSelected = plan.id === selectedPlan;
              const isPopular = plan.popular;
              const planImg = plan.id === 'abhishek' 
                ? '/ritule-photo/Mahashiv Ratri.png'
                : plan.id === 'path'
                ? '/ritule-photo/Ram Stotra Path.png'
                : '/ritule-photo/Navchandi.png';

              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setFormData(prev => ({ ...prev, plan: plan.name }));
                  }}
                  style={{
                    position: 'relative',
                    background: isPopular ? 'linear-gradient(180deg, #1C0F08 0%, #120A05 100%)' : '#FFFFFF',
                    color: isPopular ? '#FFFDF5' : '#2A0E08',
                    borderRadius: '24px',
                    padding: '2rem 1.8rem 2.2rem',
                    border: isPopular ? '2px solid #F59E0B' : '1.5px solid rgba(212,175,55,0.35)',
                    boxShadow: isPopular ? '0 20px 50px rgba(0,0,0,0.4), 0 0 30px rgba(245,158,11,0.15)' : '0 8px 30px rgba(42,14,8,0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transform: isPopular ? 'scale(1.02)' : 'scale(1)',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                >
                  {isPopular && (
                    <div style={{
                      position: 'absolute',
                      top: '-14px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                      color: '#180D07',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      padding: '0.35rem 1.1rem',
                      borderRadius: '50px',
                      boxShadow: '0 4px 15px rgba(217,119,6,0.5)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {plan.badge || "Most Recommended ⭐"}
                    </div>
                  )}

                  <div>
                    {/* Plan Ritual Photo Preview */}
                    <div style={{ borderRadius: '14px', overflow: 'hidden', marginBottom: '1.2rem', height: '140px', border: '1px solid rgba(212,175,55,0.3)' }}>
                      <img 
                        src={planImg} 
                        alt={plan.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>

                    {!isPopular && (
                      <span style={{
                        display: 'inline-block',
                        background: 'rgba(212,175,55,0.15)',
                        color: '#B45309',
                        fontSize: '0.76rem',
                        fontWeight: '800',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '50px',
                        marginBottom: '0.65rem'
                      }}>
                        {plan.badge}
                      </span>
                    )}

                    <h3 style={{
                      fontSize: '1.35rem',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: '800',
                      color: isPopular ? '#FFFDF5' : '#2A0E08',
                      marginBottom: '0.4rem'
                    }}>
                      {plan.name}
                    </h3>

                    <p style={{
                      fontSize: '0.88rem',
                      color: isPopular ? 'rgba(255,255,255,0.78)' : '#6B4C2A',
                      lineHeight: '1.5',
                      marginBottom: '1.4rem',
                      minHeight: '38px'
                    }}>
                      {plan.tagline}
                    </p>

                    <div style={{
                      height: '1px',
                      background: isPopular ? 'rgba(255,255,255,0.12)' : 'rgba(212,175,55,0.2)',
                      marginBottom: '1.3rem'
                    }} />

                    {/* Includes List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.8rem' }}>
                      {plan.includes.map((item, itemIdx) => (
                        <div key={itemIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                          <CheckCircle2 size={16} color={isPopular ? "#F59E0B" : "#B45309"} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{
                            fontSize: '0.86rem',
                            color: isPopular ? 'rgba(255,255,255,0.92)' : '#4A341E',
                            lineHeight: '1.5'
                          }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* WhatsApp CTA Button */}
                  <a
                    href={`https://wa.me/918600671512?text=${encodeURIComponent(plan.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      padding: '0.9rem 1.4rem',
                      borderRadius: '12px',
                      background: isPopular ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : 'linear-gradient(135deg, #25D366 0%, #1aa84f 100%)',
                      color: isPopular ? '#180D07' : '#FFFFFF',
                      fontWeight: '800',
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                      boxShadow: isPopular ? '0 6px 20px rgba(245,158,11,0.35)' : '0 4px 15px rgba(37,211,102,0.3)',
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <MessageSquare size={16} />
                    <span>{isPopular ? "Enroll in Maha Seva" : "Select & Inquire on WhatsApp"}</span>
                  </a>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 5. 12-MONTH SACRED TIMELINE (CLEAR SPIRITUAL JOURNEY) ── */}
      <section style={{ padding: '5rem 0', background: '#FFFFFF', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <Calendar size={15} />
              <span>{language === 'mr' ? "१२ महिन्यांचे पवित्र चक्र" : language === 'hi' ? "१२ माह का पावन चक्र" : "12-Month Divine Cycle"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
              {language === 'mr' ? "वर्षभरात तुमच्या नावे होणारे प्रमुख विधी" : language === 'hi' ? "वर्षभर आपके नाम से होने वाले प्रमुख अनुष्ठान" : "Sacred Rituals Performed for Your Family Across the Year"}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.2rem' }}>
            {monthlyCycle.map((cycle, idx) => (
              <div 
                key={idx}
                style={{
                  background: '#FAF6F0',
                  border: '1px solid rgba(212,175,55,0.25)',
                  borderRadius: '16px',
                  padding: '1.4rem 1.2rem'
                }}
              >
                <div style={{ color: '#F59E0B', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  {cycle.month}
                </div>
                <h4 style={{ color: '#2A0E08', fontSize: '1rem', fontWeight: 800, fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem 0' }}>
                  {cycle.title}
                </h4>
                <p style={{ color: '#6B4C2A', fontSize: '0.82rem', lineHeight: '1.5', margin: 0 }}>
                  {cycle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. HOW IT WORKS (4 STEPS) ── */}
      <section style={{ padding: '5rem 0', background: '#FAF6F0', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <Sparkles size={15} />
              <span>{seva.howItWorks?.badge || "Simple 4-Step Process"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
              {seva.howItWorks?.title || "How Annual Vedic Seva Works"}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  padding: '2rem 1.5rem',
                  background: '#FFFFFF',
                  borderRadius: '18px',
                  border: '1px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 6px 20px rgba(42,14,8,0.04)'
                }}
              >
                <div style={{
                  fontSize: '2rem',
                  fontWeight: '900',
                  color: 'rgba(212,175,55,0.45)',
                  fontFamily: 'var(--font-heading)',
                  marginBottom: '0.5rem'
                }}>
                  {step.step}
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', fontWeight: 800, marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#6B4C2A', lineHeight: '1.6', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 7. DIRECT ENROLLMENT & CONSULTATION FORM ── */}
      <section style={{ padding: '5.5rem 0', background: 'linear-gradient(145deg, #1C0F08 0%, #120A05 100%)', color: '#FFFDF5' }}>
        <div className="container">
          <div style={{ maxWidth: '760px', margin: '0 auto', background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(212,175,55,0.35)', borderRadius: '24px', padding: '2.5rem', backdropFilter: 'blur(12px)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#F59E0B', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <BellRing size={16} />
                <span>Quick Registration</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', marginBottom: '0.6rem' }}>
                {seva.ctaBox?.title || "Begin Your Family's Annual Spiritual Journey"}
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
                {seva.ctaBox?.subtitle || "Share your details below to connect directly with Acharya ji and initiate your family's annual seva."}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                    Yajman / Family Head Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Kulkarni"
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                    WhatsApp Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 / +1 ..."
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                    Gotra / Kuldevi (If Known)
                  </label>
                  <input
                    type="text"
                    value={formData.gotra}
                    onChange={e => setFormData({ ...formData, gotra: e.target.value })}
                    placeholder="e.g. Kashyap Gotra"
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                    City / Country
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Mumbai, India / New Jersey, USA"
                    style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                  Select Annual Seva Plan
                </label>
                <select
                  value={formData.plan}
                  onChange={e => setFormData({ ...formData, plan: e.target.value })}
                  style={{ width: '100%', padding: '0.85rem 1rem', background: '#231109', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                >
                  <option value="Sampoorna Kul-Kalyan Maha Seva">⭐ Sampoorna Kul-Kalyan Maha Seva (All-in-One Annual Seva)</option>
                  <option value="Shiva-Ganesh Kripa Seva">🚩 Shiva-Ganesh Kripa Seva (Monthly Abhishek)</option>
                  <option value="Stotra & Arogya Seva">📿 Stotra & Arogya Seva (Monthly Path & Stotra)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                  Family Member Names & Specific Wishes (Optional)
                </label>
                <textarea
                  rows="3"
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Names of family members to include in monthly Gotra Sankalp..."
                  style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>

              <button
                type="submit"
                className="btn-gold-primary"
                style={{ width: '100%', justifyContent: 'center', minHeight: '50px', fontSize: '1rem', marginTop: '0.5rem' }}
              >
                <MessageSquare size={18} />
                <span>{seva.ctaBox?.btn || "Register & Connect on WhatsApp"}</span>
              </button>

              {submitted && (
                <div style={{ padding: '0.75rem', background: 'rgba(37,211,102,0.18)', border: '1px solid #25D366', borderRadius: '10px', color: '#25D366', fontSize: '0.88rem', textAlign: 'center' }}>
                  ✔ Opening WhatsApp with your registration details...
                </div>
              )}
            </form>

          </div>
        </div>
      </section>

      {/* ── 8. FAQ SECTION ── */}
      <section style={{ padding: '5rem 0', background: '#FAF6F0' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <HelpCircle size={15} />
              <span>{seva.faq?.badge || "Frequently Asked Questions"}</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
              {seva.faq?.title || "Everything You Need to Know"}
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    border: '1px solid rgba(212,175,55,0.25)',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(42,14,8,0.03)'
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      color: '#2A0E08',
                      fontSize: '1rem',
                      fontWeight: 700,
                      textAlign: 'left',
                      cursor: 'pointer'
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease', color: '#B45309' }} />
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 1.5rem 1.25rem', color: '#6B4C2A', fontSize: '0.94rem', lineHeight: '1.65', borderTop: '1px solid rgba(212,175,55,0.1)' }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 9. FOOTER CONTACT SUITE ── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 600px) {
          form > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </main>
  );
}
