import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, MessageSquare, Flame, Star, Gift, CheckCircle2, HeartHandshake, ArrowRight, Clock } from 'lucide-react';
import SacredContactSuite from '../components/SacredContactSuite';
import { useLanguage } from '../context/LanguageContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function Birthday() {
  const { content, language } = useLanguage();
  const bday = content.birthday || {};

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dob: '',
    relation: 'Self / Child',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const message = `Namaste VKVV Panditji. I would like to pre-register / inquire for a *Vedic Birthday Puja (जन्मोत्सव पूजा)*.\n\n👤 *Person's Name:* ${formData.name}\n🎂 *Birth Date:* ${formData.dob}\n📞 *WhatsApp:* ${formData.phone}\n👥 *Relation:* ${formData.relation}\n📝 *Special Wishes:* ${formData.notes || 'Ayushya Homam & Blessings'}\n\nPlease guide me on the upcoming availability and muhurat.`;
    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(message)}`;

    // Fire events BEFORE redirect with transport_type: 'beacon'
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

    // Send Web3Forms email notification (max 4 sec timeout)
    await sendLeadNotification({
      name: formData.name,
      phone: formData.phone,
      country: 'Not Specified',
      ritual: 'Birthday / Janmotsav Puja',
      preferredLanguage: language || 'en',
      dateTime: formData.dob ? `DOB: ${formData.dob}` : new Date().toLocaleString(),
      message: `DOB: ${formData.dob} | Relation: ${formData.relation} | Special Wishes: ${formData.notes || 'None'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  return (
    <main className="birthday-page" style={{ background: '#FAF6F0', minHeight: '100vh' }}>
      
      {/* ── 1. HERO SECTION WITH COMING SOON BADGE ── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{
          position: 'relative',
          padding: '4.5rem 0 5rem',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
          textAlign: 'center'
        }}
      >
        {/* Glow ambient halos */}
        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '700px', height: '350px', background: 'radial-gradient(circle, rgba(212, 175, 55, 0.16) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '840px', margin: '0 auto' }}>
          
          {/* Prominent Coming Soon Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.25) 0%, rgba(217, 119, 6, 0.15) 100%)',
              border: '1.5px solid #F59E0B',
              color: '#FDE68A',
              padding: '0.45rem 1.3rem',
              borderRadius: '50px',
              fontSize: '0.88rem',
              fontWeight: '800',
              marginBottom: '1.25rem',
              letterSpacing: '0.04em',
              boxShadow: '0 4px 15px rgba(245, 158, 11, 0.2)'
            }}
          >
            <Clock size={16} color="#F59E0B" />
            <span>{bday.comingSoonBadge || "🌟 Coming Soon • Special Feature"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              color: '#FFFDF5',
              fontFamily: 'var(--font-heading)',
              lineHeight: '1.25',
              marginBottom: '1.2rem',
              textShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}
          >
            {bday.title || "Celebrate Birthdays with Sacred Vedic Blessings"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.9)',
              lineHeight: '1.75',
              marginBottom: '2rem',
              maxWidth: '700px',
              margin: '0 auto 2rem'
            }}
          >
            {bday.subtitle || "Instead of just blowing candles, invoke eternal life energy with traditional Ayushya Homam, Nakshatra Shanti, and divine blessings from hereditary Vedic pandits."}
          </motion.p>

          {/* Birthday Ritual Showcase Image Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{ maxWidth: '540px', margin: '0 auto 2.2rem', borderRadius: '20px', overflow: 'hidden', border: '2px solid rgba(245,158,11,0.5)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}
          >
            <img
              src="/ritule-photo/Janmotsav  or BirthDay.png"
              alt="Vedic Birthday Janmotsav Ritual"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(212,175,55,0.25)',
              borderRadius: '16px',
              padding: '1rem 1.5rem',
              color: '#FDF6E2',
              fontSize: '0.94rem',
              maxWidth: '640px',
              margin: '0 auto 2.2rem',
              backdropFilter: 'blur(10px)'
            }}
          >
            {bday.statusNote || "This dedicated service portal is currently being finalized. You can pre-register your family's upcoming birthdays with us today on WhatsApp."}
          </motion.div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href={`https://wa.me/918600671512?text=${encodeURIComponent(bday.whatsappText || "Namaste VKVV Pandit. I would like to pre-register / inquire about an upcoming Vedic Birthday Puja for our family member. Please share details.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
              style={{ fontSize: '1rem', padding: '0.85rem 1.8rem' }}
            >
              <MessageSquare size={18} />
              <span>{bday.ctaEarlyBird || "Pre-Register Birthday on WhatsApp"}</span>
            </a>
          </div>

        </div>
      </section>

      {/* ── 2. PREVIEW OF VEDIC BIRTHDAY RITUALS ── */}
      <section style={{ padding: '5rem 0', background: '#FFFDF9', borderBottom: '1px solid rgba(212,175,55,0.2)' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B45309', fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
              <Sparkles size={15} />
              <span>Sacred Elements</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#2A0E08', fontFamily: 'var(--font-heading)' }}>
              {bday.featuresTitle || "What's Included in Vedic Birthday Rituals"}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.8rem' }}>
            {(bday.features || []).map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '2rem 1.5rem',
                  border: '1.5px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 8px 25px rgba(42,14,8,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem'
                }}
              >
                <div style={{ fontSize: '2.4rem', lineHeight: 1 }}>{feat.icon}</div>
                <h3 style={{ fontSize: '1.15rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', fontWeight: 800, margin: 0 }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#6B4C2A', lineHeight: '1.65', margin: 0 }}>
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 3. PRE-REGISTRATION / EARLY INQUIRY FORM ── */}
      <section style={{ padding: '5rem 0', background: 'linear-gradient(145deg, #1C0F08 0%, #120A05 100%)', color: '#FFFDF5' }}>
        <div className="container">
          <div style={{ maxWidth: '680px', margin: '0 auto', background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(212,175,55,0.35)', borderRadius: '24px', padding: '2.5rem', backdropFilter: 'blur(12px)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#F59E0B', fontSize: '0.82rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                <Gift size={16} />
                <span>Pre-Book Vedic Birthday Sankalpa</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', marginBottom: '0.6rem' }}>
                Save the Date for Your Family Member
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.8)', lineHeight: '1.6' }}>
                Share the birthday details below so our Acharya ji can check the auspicious tithi and guide you.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                  Person's Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                    Birth Date (DOB) *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.dob}
                    onChange={e => setFormData({ ...formData, dob: e.target.value })}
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

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                  Relation
                </label>
                <select
                  value={formData.relation}
                  onChange={e => setFormData({ ...formData, relation: e.target.value })}
                  style={{ width: '100%', padding: '0.85rem 1rem', background: '#231109', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                >
                  <option value="Self">Self</option>
                  <option value="Child (Son / Daughter)">Child (Son / Daughter)</option>
                  <option value="Spouse (Husband / Wife)">Spouse (Husband / Wife)</option>
                  <option value="Parent (Father / Mother)">Parent (Father / Mother)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#F59E0B', marginBottom: '0.4rem' }}>
                  Birth Time / Place / Notes (Optional)
                </label>
                <textarea
                  rows="2"
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Birth place, exact time, or specific sankalpa preferences..."
                  style={{ width: '100%', padding: '0.85rem 1rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.3)', borderRadius: '12px', color: '#FFFDF5', fontSize: '0.92rem', outline: 'none' }}
                />
              </div>

              <button
                type="submit"
                className="btn-gold-primary"
                style={{ width: '100%', justifyContent: 'center', minHeight: '48px', fontSize: '1rem', marginTop: '0.5rem' }}
              >
                <MessageSquare size={18} />
                <span>Pre-Register & Inquire on WhatsApp</span>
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

      {/* ── 4. FOOTER CONTACT SUITE ── */}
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
