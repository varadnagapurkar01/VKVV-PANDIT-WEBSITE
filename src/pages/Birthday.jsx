import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, MessageSquare, Flame, Star, Gift, CheckCircle2, HeartHandshake, ArrowRight, Clock, Languages, ShoppingBag } from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function Birthday() {
  const { content, language } = useLanguage();
  const { countryData } = usePricing();
  const bday = content.birthday || {};

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dob: '',
    relation: 'Self / Child',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const t = {
    en: {
      badge: "🌟 Vedic Birthday Janmotsav Puja",
      title: "Celebrate Birthdays with Sacred Vedic Blessings",
      subtitle: "Invoke long life, vitality, and divine protection with traditional Ayushya Homam and Nakshatra chanting.",
      atAGlance: "At A Glance",
      duration: "45 - 60 mins",
      languages: "English · हिन्दी · मराठी",
      prep: "Simple Altar (Diya, Rice, Sweet Prasad)",
      flowTitle: "Birthday Puja in 3 Sacred Steps",
      steps: [
        { num: "01", title: "Ayushya & Gotra Sankalp", desc: "Invoking the deity of longevity (Ayur Devata) with the person's exact Gotra and birth Nakshatra." },
        { num: "02", title: "Nakshatra & Navagraha Chanting", desc: "Purifying birth star vibrations and pacifying planetary influences for strength and mental peace." },
        { num: "03", title: "Maha Ashirvachan & Aarti", desc: "Special family prayers, sacred Akshata blessings, and long-life prayers recited by our Pandit." }
      ],
      formTitle: "Save the Date & Pre-Register",
      formSub: "Share details to calculate auspicious tithi.",
      dakshinaLabel: "Dakshina: message us on WhatsApp",
      nameLabel: "Person's Full Name *",
      dobLabel: "Birth Date (DOB) *",
      phoneLabel: "WhatsApp Mobile Number *",
      relationLabel: "Relation",
      notesLabel: "Birth Time / Notes (Optional)",
      ctaBtn: "Pre-Register on WhatsApp",
      whatsappHero: "Pre-Register Birthday on WhatsApp"
    },
    hi: {
      badge: "🌟 वैदिक जन्मोत्सव एवं आयुष्य पूजा",
      title: "जन्मदिन पर पाएं पावन वैदिक आशीर्वाद",
      subtitle: "दीर्घायु, उत्तम स्वास्थ्य एवं ईश्वरीय कृपा हेतु पारंपरिक आयुष्य होमम एवं नक्षत्र शांति पूजा।",
      atAGlance: "संक्षिप्त विवरण",
      duration: "४५ - ६० मिनट",
      languages: "हिन्दी · मराठी · English",
      prep: "देवघर सामग्री (दीपक, अक्षत, मिष्ठान्न)",
      flowTitle: "जन्मोत्सव पूजा के ३ पावन चरण",
      steps: [
        { num: "०१", title: "आयुष्य एवं सगोत्र संकल्प", desc: "जन्म नक्षत्र एवं गोत्र सहित दीर्घायु के लिए आयुष्य देव का पावन संकल्प।" },
        { num: "०२", title: "नक्षत्र एवं नवग्रह शांति मंत्र", desc: "जन्म नक्षत्र की शांति, सकारात्मक ऊर्जा एवं मानसिक एकाग्रता हेतु जप।" },
        { num: "०३", title: "महा आशीर्वचन एवं आरती", desc: "सपरिवार आरती, अक्षत अर्पण एवं आचार्य जी द्वारा विशेष रक्षा आशीर्वाद।" }
      ],
      formTitle: "जन्मदिन विवरण दर्ज करें",
      formSub: "शुभ तिथि व समय निर्धारण हेतु विवरण दें।",
      dakshinaLabel: "दक्षिणा: हमें WhatsApp पर संदेश भेजें",
      nameLabel: "पूरा नाम *",
      dobLabel: "जन्म तिथि (DOB) *",
      phoneLabel: "WhatsApp मोबाइल नंबर *",
      relationLabel: "संबंध",
      notesLabel: "जन्म समय / विशेष प्रार्थना (ऐच्छिक)",
      ctaBtn: "WhatsApp पर प्री-रजिस्टर करें",
      whatsappHero: "WhatsApp पर जन्मदिन दर्ज करें"
    },
    mr: {
      badge: "🌟 वैदिक जन्मोत्सव व आयुष्य पूजा",
      title: "वाढदिवसानिमित्त पावन वैदिक आशीर्वाद",
      subtitle: "उत्तम आरोग्य, दीर्घायुष्य आणि मांगल्यासाठी पारंपरिक आयुष्य होम व नक्षत्र शांती पूजा.",
      atAGlance: "थोडक्यात माहिती",
      duration: "४५ - ६० मिनिटे",
      languages: "मराठी · English · हिन्दी",
      prep: "घरातील साहित्य (दिवा, तांदूळ, गोड नैवेद्य)",
      flowTitle: "जन्मोत्सव पूजेच्या ३ पवित्र पायऱ्या",
      steps: [
        { num: "०१", title: "आयुष्य व सगोत्र संकल्प", desc: "जन्म नक्षत्र व गोत्रानुसार दीर्घायुष्यासाठी विधिवत वैदिक संकल्प." },
        { num: "०२", title: "नक्षत्र व नवग्रह जप", desc: "जन्म नक्षत्राची शांती, सकारात्मक ऊर्जा व आरोग्य वृद्धीसाठी मंत्रपठण." },
        { num: "०३", title: "महा आशीर्वचन व आरती", desc: "कुटुंबासह मंगल आरती, अक्षता रोपण व गुरुजींचे विशेष आशीर्वाद." }
      ],
      formTitle: "वाढदिवसाची नोंदणी करा",
      formSub: "शास्त्रोक्त तिथी व वेळ निश्चितीसाठी.",
      dakshinaLabel: "दक्षिणा: आम्हाला WhatsApp वर मेसेज करा",
      nameLabel: "पूर्ण नाव *",
      dobLabel: "जन्म तारीख *",
      phoneLabel: "WhatsApp नंबर *",
      relationLabel: "नाते",
      notesLabel: "जन्म वेळ / विशेष माहिती (ऐच्छिक)",
      ctaBtn: "WhatsApp वर नोंदणी करा",
      whatsappHero: "WhatsApp वर नोंदणी करा"
    }
  }[language] || {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = `Namaste VKVV Panditji. I would like to pre-register / inquire for a *Vedic Birthday Puja (जन्मोत्सव पूजा)*.\n\n👤 *Person's Name:* ${formData.name}\n🎂 *Birth Date:* ${formData.dob}\n📞 *WhatsApp:* ${formData.phone}\n👥 *Relation:* ${formData.relation}\n📝 *Special Wishes:* ${formData.notes || 'Ayushya Homam & Blessings'}\n\nPlease guide me on the upcoming availability and muhurat.`;
    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(message)}`;

    trackGenerateLead({
      lead_type: 'booking_form_submission',
      form_name: 'birthday_preregistration_form',
      ritual_name: 'Birthday / Janmotsav Puja (Pre-Registration)',
      customer_name: formData.name,
      customer_phone: formData.phone,
      transport_type: 'beacon'
    });

    trackWhatsAppClick({
      link_url: waUrl,
      link_text: 'Pre-Register & Inquire on WhatsApp',
      button_location: 'birthday_registration_form',
      transport_type: 'beacon'
    });

    leadService.addBooking({
      name: formData.name,
      ritual: 'Birthday / Janmotsav Puja (Pre-Registration)',
      location: 'Online Live Video',
      notes: `DOB: ${formData.dob} | Relation: ${formData.relation} | Phone: ${formData.phone} | Notes: ${formData.notes}`
    });
    setSubmitted(true);

    await sendLeadNotification({
      name: formData.name,
      phone: formData.phone,
      country: countryData.name || 'Not Specified',
      ritual: 'Birthday / Janmotsav Puja',
      preferredLanguage: language || 'en',
      dateTime: formData.dob ? `DOB: ${formData.dob}` : new Date().toLocaleString(),
      message: `DOB: ${formData.dob} | Relation: ${formData.relation} | Special Wishes: ${formData.notes || 'None'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  return (
    <main className="birthday-page" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* ── 1. HERO SECTION ── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{
          position: 'relative',
          padding: '4.5rem 1rem 3.5rem',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
          textAlign: 'center',
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '840px', margin: '0 auto' }}>
          
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.12) 100%)',
              border: '1.5px solid #F59E0B',
              color: '#FDE68A',
              padding: '0.4rem 1.2rem',
              borderRadius: '50px',
              fontSize: '0.84rem',
              fontWeight: '800',
              marginBottom: '1rem',
              letterSpacing: '0.04em'
            }}
          >
            <Clock size={15} color="#F59E0B" />
            <span>{t.badge}</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              color: '#FFFDF5',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.22',
              marginBottom: '0.85rem'
            }}
          >
            {t.title}
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: '1.65',
              marginBottom: '1.75rem',
              maxWidth: '660px',
              margin: '0 auto 1.75rem'
            }}
          >
            {t.subtitle}
          </p>

          {/* Image Showcase */}
          <div style={{ maxWidth: '480px', margin: '0 auto 1.75rem', borderRadius: '18px', overflow: 'hidden', border: '1.5px solid rgba(245,158,11,0.4)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}>
            <img
              src="/ritule-photo/Janmotsav  or BirthDay.png"
              alt="Vedic Birthday Janmotsav Ritual"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* WhatsApp Direct Hero Button */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <a
              href={`https://wa.me/918600671512?text=${encodeURIComponent("Namaste VKVV Pandit. I would like to pre-register / inquire about an upcoming Vedic Birthday Puja for our family member. Please share details.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
              style={{ fontSize: '0.98rem', padding: '0.85rem 1.8rem', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
            >
              <MessageSquare size={18} />
              <span>{t.whatsappHero}</span>
            </a>
          </div>

        </div>
      </section>

      {/* ── 2. AT A GLANCE CHIPS ── */}
      <section style={{ padding: '2.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <div 
            style={{ 
              background: '#FFFFFF', 
              borderRadius: '20px', 
              border: '1.5px solid rgba(212,175,55,0.3)', 
              padding: '1.25rem 1.5rem', 
              boxShadow: '0 6px 20px rgba(42,14,8,0.05)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              alignItems: 'center'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Duration</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.duration}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Languages size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Languages</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.languages}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(212,175,55,0.12)', color: '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShoppingBag size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#8C7A5A', fontWeight: '700', textTransform: 'uppercase' }}>Prep</div>
                <div style={{ fontSize: '0.92rem', fontWeight: '800', color: '#2A0E08' }}>{t.prep}</div>
              </div>
            </div>

            <a 
              href="https://wa.me/918600671512" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', background: 'rgba(212,175,55,0.1)', padding: '0.6rem 0.85rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', textDecoration: 'none' }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', color: '#B45309', fontWeight: '800', textTransform: 'uppercase' }}>Dakshina</div>
                <div style={{ fontSize: '0.88rem', fontWeight: '800', color: '#2A0E08', lineHeight: 1.2 }}>
                  {t.dakshinaLabel}
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── 3. VISUAL 3-STEP BIRTHDAY TIMELINE ── */}
      <section style={{ padding: '3.5rem 1rem 0' }}>
        <div className="container" style={{ maxWidth: '1040px', margin: '0 auto' }}>
          
          <div style={{ background: '#FFFFFF', borderRadius: '22px', border: '1.5px solid rgba(212,175,55,0.35)', padding: 'clamp(1.25rem, 3vw, 2.5rem)', boxShadow: '0 8px 30px rgba(42,14,8,0.05)', marginBottom: '3rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', background: 'rgba(212,175,55,0.14)', padding: '0.35rem 0.95rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <Sparkles size={13} color="#D97706" />
                <span>Sacred Vidhi Elements</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {t.flowTitle}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
              {t.steps.map((st, i) => (
                <div key={i} style={{ background: '#FAF6F0', padding: '1.35rem 1.15rem', borderRadius: '16px', border: '1px solid #EFE5D5', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '1.45rem', fontWeight: '900', color: 'rgba(212,175,55,0.5)', fontFamily: 'var(--font-heading)', marginBottom: '0.4rem' }}>
                    {st.num}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: '0 0 0.4rem', fontWeight: '800' }}>
                    {st.title}
                  </h4>
                  <p style={{ color: '#5C4E43', fontSize: '0.86rem', lineHeight: '1.5', margin: 0 }}>
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 4. TOUCH-FRIENDLY PRE-REGISTRATION FORM ── */}
          <div style={{ maxWidth: '640px', margin: '0 auto', background: 'linear-gradient(145deg, #1C0F08 0%, #120A05 100%)', border: '1.5px solid rgba(212,175,55,0.35)', borderRadius: '24px', padding: 'clamp(1.25rem, 3vw, 2.25rem)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', color: '#FFFDF5' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#F59E0B', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                <Gift size={15} />
                <span>Vedic Birthday Sankalpa</span>
              </div>
              <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem' }}>
                {t.formTitle}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                {t.formSub}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', marginBottom: '0.3rem' }}>
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '10px', color: '#FFFDF5', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }} className="bday-form-row">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', marginBottom: '0.3rem' }}>
                    {t.dobLabel}
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dob}
                    onChange={e => setFormData({ ...formData, dob: e.target.value })}
                    style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '10px', color: '#FFFDF5', fontSize: '0.9rem', outline: 'none', colorScheme: 'dark' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', marginBottom: '0.3rem' }}>
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 / +1 ..."
                    style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '10px', color: '#FFFDF5', fontSize: '0.9rem', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', marginBottom: '0.3rem' }}>
                  {t.relationLabel}
                </label>
                <select
                  value={formData.relation}
                  onChange={e => setFormData({ ...formData, relation: e.target.value })}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem 1rem', background: '#231109', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '10px', color: '#FFFDF5', fontSize: '0.9rem', outline: 'none' }}
                >
                  <option value="Self">Self</option>
                  <option value="Child (Son / Daughter)">Child (Son / Daughter)</option>
                  <option value="Spouse (Husband / Wife)">Spouse (Husband / Wife)</option>
                  <option value="Parent (Father / Mother)">Parent (Father / Mother)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', marginBottom: '0.3rem' }}>
                  {t.notesLabel}
                </label>
                <textarea
                  rows="2"
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Birth place, exact time, or specific prayer..."
                  style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '10px', color: '#FFFDF5', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              <button
                type="submit"
                className="btn-gold-primary"
                style={{ width: '100%', justifyContent: 'center', minHeight: '48px', fontSize: '0.98rem', marginTop: '0.4rem', border: 'none', cursor: 'pointer', borderRadius: '12px' }}
              >
                <MessageSquare size={18} />
                <span>{t.ctaBtn}</span>
              </button>

              {submitted && (
                <div style={{ padding: '0.65rem', background: 'rgba(37,211,102,0.18)', border: '1px solid #25D366', borderRadius: '10px', color: '#25D366', fontSize: '0.84rem', textAlign: 'center' }}>
                  ✔ Opening WhatsApp with your registration details...
                </div>
              )}
            </form>

          </div>

        </div>
      </section>

      {/* ── 5. SACRED CONTACT SUITE ── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 600px) {
          .bday-form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </main>
  );
}
