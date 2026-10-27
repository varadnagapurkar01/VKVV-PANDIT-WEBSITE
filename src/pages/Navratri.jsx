import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle, ArrowRight, Sparkles, HeartHandshake, ShieldCheck, Video, Clock, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MarigoldDivider } from '../components/Motifs';
import SacredContactSuite from '../components/SacredContactSuite';

export default function Navratri() {
  const { content } = useLanguage();
  const navContent = content.navratri || content.ganpati;
  const {
    hero,
    serviceModes,
    ritualsCovered,
    nriBenefits,
    howItWorks,
    faq
  } = navContent;

  return (
    <main className="navratri-page animate-fade">
      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section className="bg-maroon-sanctuary" style={{ padding: '4.5rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(220,38,38,0.22) 0%, rgba(212,175,55,0.12) 50%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="navratri-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }}>
            
            {/* Left Content */}
            <div className="animate-fade-up">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', background: 'rgba(220,38,38,0.2)', padding: '0.4rem 1.1rem', borderRadius: '50px', border: '1px solid rgba(212,175,55,0.4)' }}>
                <Sparkles size={16} color="#F59E0B" />
                <span style={{ color: '#F59E0B', fontWeight: '700', fontSize: '0.85rem' }}>
                  {hero?.badge || "🔱 Navratri Maha Utsav 2026 Special"}
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.22', marginBottom: '1.25rem' }}>
                {hero?.title || "Celebrate Sacred Navratri with Maa Durga's Divine Blessings"}
              </h1>

              <p style={{ fontSize: '1.08rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '580px' }}>
                {hero?.subtitle || "Stay connected to your sacred roots. Choose between live video guidance at home, or a 5-10 min video Sankalp where our revered Pandits perform the complete Durga Saptashati Path for your family."}
              </p>

              {/* CTAs */}
              <div className="navratri-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2rem' }}>
                <a 
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Navratri%20Puja%20%2F%20Durga%20Saptashati%20Path.%20Please%20guide%20our%20family." 
                  className="btn-gold-primary" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}
                >
                  <MessageSquare size={20} />
                  <span>{hero?.ctaWhatsApp || "Book Navratri Puja on WhatsApp"}</span>
                </a>

                <Link to="/contact" className="btn-outline-gold" style={{ color: '#FFFDF5' }}>
                  <span>{hero?.ctaForm || "Check Auspicious Muhurat"}</span>
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* Trust Bar */}
              <div className="navratri-trust-bar" style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', paddingTop: '1.25rem', borderTop: '1px solid rgba(212,175,55,0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.84rem' }}>
                  <Video size={16} color="#F59E0B" />
                  <span>Live 1-on-1 Video Guidance</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.84rem' }}>
                  <Clock size={16} color="#F59E0B" />
                  <span>5-10 Min Live Video Sankalp</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.84rem' }}>
                  <ShieldCheck size={16} color="#F59E0B" />
                  <span>Gotra Vidhi & Swara Chanting</span>
                </div>
              </div>
            </div>

            {/* Right Showcase Image */}
            <div className="animate-scale" style={{ position: 'relative' }}>
              <div style={{ padding: '0.85rem', background: '#180807', border: '1.5px solid rgba(217,119,6,0.45)', borderRadius: '24px', boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 30px rgba(220,38,38,0.2)' }}>
                <img 
                  src="/ritule-photo/Navratri pooja.png" 
                  alt="Navratri Maha Utsav Ghatasthapana & Durga Puja" 
                  style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', maxHeight: '430px', objectFit: 'contain' }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. DUAL SERVICE MODES (CORE VALUE PROPOSITION) ─────────── */}
      <section className="section-padding" style={{ background: '#FAF6F0' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.12)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '800', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              <Sparkles size={14} color="#D4AF37" />
              <span>Flexible Puja Delivery</span>
            </div>
            <h2 style={{ fontSize: '2.4rem', color: 'var(--secondary)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
              {serviceModes?.title || "Two Ways to Celebrate Navratri with VKVV Pandit"}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
              {serviceModes?.subtitle || "Designed specially for NRI families, working professionals, and devotees living away from hometown."}
            </p>
            <MarigoldDivider />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            
            {/* Mode 1: Live Video Guided at Home */}
            <div 
              className="sacred-card" 
              style={{ 
                background: '#FFFFFF', 
                border: '1.5px solid rgba(212,175,55,0.4)',
                borderTop: '5px solid #F59E0B',
                padding: '2.5rem 2rem',
                borderRadius: '20px',
                boxShadow: '0 12px 32px rgba(42,14,8,0.07)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'inline-block', background: 'rgba(245,158,11,0.15)', color: '#B45309', padding: '0.3rem 0.85rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '1rem' }}>
                  {serviceModes?.mode1?.tag || "Option 1: In Your Home"}
                </div>
                <h3 style={{ fontSize: '1.45rem', color: '#2A0E08', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
                  {serviceModes?.mode1?.title || "Live Video-Guided Puja at Home"}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                  {serviceModes?.mode1?.desc || "Connect live on 1-on-1 HD video. Our Pandit guides your family step-by-step through Ghatasthapana, daily Aarti, and rituals at your home altar using easy supermarket items."}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {(serviceModes?.mode1?.points || [
                    "Personal 1-on-1 HD video session",
                    "Step-by-step Ghatasthapana & Kalash Vidhi",
                    "Pantry-friendly shopping list provided",
                    "Daily WhatsApp guidance for 9 nights"
                  ]).map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: '#442817' }}>
                      <CheckCircle size={18} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Live%20Video-Guided%20Navratri%20Puja%20at%20our%20home.%20Please%20share%20details." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-gold-primary" 
                style={{ width: '100%', justifyContent: 'center', textAlign: 'center' }}
              >
                <MessageSquare size={17} />
                <span>{serviceModes?.mode1?.cta || "Book Home Guided Puja"}</span>
              </a>
            </div>

            {/* Mode 2: 5-10 Min Live Sankalp + Saptashati Path */}
            <div 
              className="sacred-card" 
              style={{ 
                background: '#FFFFFF', 
                border: '1.5px solid rgba(220,38,38,0.4)',
                borderTop: '5px solid #DC2626',
                padding: '2.5rem 2rem',
                borderRadius: '20px',
                boxShadow: '0 12px 32px rgba(42,14,8,0.07)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'inline-block', background: 'rgba(220,38,38,0.12)', color: '#DC2626', padding: '0.3rem 0.85rem', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '1rem' }}>
                  {serviceModes?.mode2?.tag || "Option 2: Performed on Your Behalf"}
                </div>
                <h3 style={{ fontSize: '1.45rem', color: '#2A0E08', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
                  {serviceModes?.mode2?.title || "5-10 Min Live Sankalp + Saptashati Path"}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.65', marginBottom: '1.5rem' }}>
                  {serviceModes?.mode2?.desc || "If busy work hours or limited samagri make full home rituals difficult, join our Pandit on live video for a 5-10 min personalized Gotra Sankalp. We then perform the complete sacred Durga Saptashati Path on your behalf."}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {(serviceModes?.mode2?.points || [
                    "5 to 10-minute live video Sankalp with your family",
                    "Chanting with your exact Name, Gotra & Nakshatra",
                    "Complete 700 Shlokas Durga Saptashati Path performed",
                    "Recorded video & photographic darshan of the ritual"
                  ]).map((pt, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: '#442817' }}>
                      <CheckCircle size={18} color="#DC2626" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20the%205-10%20Min%20Live%20Sankalp%20%2B%20Durga%20Saptashati%20Path.%20Please%20share%20details." 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.5rem', 
                  background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)', 
                  color: '#FFFDF5', 
                  padding: '0.85rem 1.5rem', 
                  borderRadius: '50px', 
                  fontWeight: 700, 
                  textDecoration: 'none',
                  boxShadow: '0 4px 15px rgba(220,38,38,0.3)'
                }}
              >
                <Clock size={17} />
                <span>{serviceModes?.mode2?.cta || "Book Saptashati Path & Sankalp"}</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. SACRED 9-NIGHT RITUALS COVERED ───────────────────────── */}
      <section className="section-padding" style={{ background: '#FFFDF9' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.12)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '800', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              <Sparkles size={14} color="#D4AF37" />
              <span>{ritualsCovered?.badge || "Sacred 9-Night Offerings"}</span>
            </div>
            <h2 style={{ fontSize: '2.4rem', color: 'var(--secondary)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              {ritualsCovered?.title || "Navratri Rituals We Perform & Guide"}
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {ritualsCovered?.subtitle || "Every ritual conducted according to authentic Vedic Shastras with pure swara pronunciation."}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
            {(ritualsCovered?.items || [
              { name: "Ghatasthapana & Kalash Sthapana", day: "Day 1 (Pratipada)", desc: "Invoking Maa Durga into the sacred Kalash and planting auspicious Jau seeds." },
              { name: "Durga Saptashati Path (13 Chapters)", day: "All 9 Days / Ashtami", desc: "Recitation of 700 verses from Markandeya Purana in devotion to Maa Durga." },
              { name: "Navchandi Maha Yagna & Havan", day: "Maha Ashtami / Navami", desc: "Sacred fire offerings with pure Ghee and Chandi mantras." },
              { name: "Kanya Pujan Vidhi", day: "Ashtami / Navami", desc: "Reverent worship of nine young girls embodying the 9 forms of Navdurga." },
              { name: "Daily 9-Night Stotra & Aarti Guidance", day: "Throughout Navratri", desc: "Recitation guidance for Durga Chalisa, Argala Stotram, and Devi Kavach." },
              { name: "Navratri Parana & Visarjan", day: "Vijayadashami / Dussehra", desc: "Auspicious concluding prayers and sacred Khetri immersion vidhi." }
            ]).map((item, index) => (
              <div 
                key={index}
                className="sacred-card"
                style={{
                  background: '#FFFFFF',
                  padding: '2rem 1.75rem',
                  borderRadius: '18px',
                  border: '1.5px solid var(--accent-gold-border)',
                  boxShadow: '0 8px 24px rgba(42,14,8,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem'
                }}
              >
                <div style={{ display: 'inline-block', alignSelf: 'flex-start', background: 'rgba(217,119,6,0.12)', color: '#B45309', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                  {item.day}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', margin: 0 }}>
                  {item.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS ────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, #1C0908 0%, #120605 100%)', color: '#FAF4EB' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4rem' }}>
            <div style={{ display: 'inline-block', marginBottom: '1rem', background: 'rgba(212,175,55,0.15)', color: '#D4AF37', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>
              Simple 4-Step Process
            </div>
            <h2 style={{ fontSize: '2.4rem', color: '#FFFDF5', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              {howItWorks?.title || "How Your Navratri Booking Works"}
            </h2>
            <MarigoldDivider />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.75rem' }}>
            {(howItWorks?.steps || [
              { step: "1", title: "Choose Your Ritual & Date", desc: "Select between Home Video Puja or 5-10 Min Live Sankalp + Saptashati Path." },
              { step: "2", title: "Receive Muhurat & Checklist", desc: "Acharya ji shares the exact auspicious Muhurat for your timezone and prep checklist." },
              { step: "3", title: "Connect Live on Video", desc: "Join on Day 1 for Ghatasthapana or your 5-10 min personalized family Sankalp." },
              { step: "4", title: "Receive Divine Blessings", desc: "Experience authentic rituals with complete ceremonial photos and WhatsApp support." }
            ]).map((step, index) => (
              <div 
                key={index} 
                style={{ 
                  position: 'relative',
                  padding: '2.2rem 1.8rem',
                  background: 'rgba(42, 14, 8, 0.75)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: '18px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: '#D4AF37', opacity: 0.6, fontWeight: 'bold', marginBottom: '0.85rem' }}>
                  0{step.step}
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#FFFDF5', marginBottom: '0.65rem', fontFamily: 'var(--font-heading)' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FREQUENTLY ASKED QUESTIONS ───────────────────────────── */}
      <section className="section-padding" style={{ background: '#FAF6F0' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(217,119,6,0.12)', color: '#8B6914', padding: '0.35rem 1rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: '800', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              <HelpCircle size={14} color="#D4AF37" />
              <span>Devotee Inquiries</span>
            </div>
            <h2 style={{ fontSize: '2.3rem', color: 'var(--secondary)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
              {faq?.title || "Frequently Asked Questions"}
            </h2>
            <MarigoldDivider />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {(faq?.items || [
              {
                q: "What if we don't have all traditional items like clay pot or barley abroad?",
                a: "Don't worry at all. We provide simple substitutes available at regular local supermarkets (like whole wheat/barley grains, copper lota or glass bowl, standard fruits and flowers). Our Pandits explain how to set up with pure devotion."
              },
              {
                q: "How does the 5-10 min Live Sankalp work?",
                a: "You and your family connect with Pandit ji over a brief 5-10 min Google Meet call where you hold water, flower, and rice to take the formal Vedic Sankalp (Name, Gotra, Family Prayers). Afterward, our Pandits perform the complete Durga Saptashati Path on your behalf with full Vedic vidhi."
              },
              {
                q: "Can we book for specific days like Maha Ashtami or Navami Havan?",
                a: "Yes, you can book for Day 1 Ghatasthapana, specific days like Ashtami/Navami Chandi Havan, or all 9 days of Saptashati Path."
              },
              {
                q: "In which languages can the Pandit guide us?",
                a: "Our Pandits fluently guide in English, Hindi, and Marathi with clear step-by-step instructions so children and family members understand every step."
              }
            ]).map((item, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: '#FFFFFF', 
                  borderRadius: '16px', 
                  padding: '1.6rem 1.8rem',
                  border: '1px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 4px 16px rgba(42,14,8,0.04)'
                }}
              >
                <h3 style={{ fontSize: '1.12rem', color: '#2A0E08', marginBottom: '0.6rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                  {item.q}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: '1.65', margin: 0 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. FINAL BOOKING CTA ─────────────────────────────────────── */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #240A09 0%, #170706 100%)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Sparkles style={{ width: '36px', height: '36px', margin: '0 auto 1rem', color: '#D4AF37' }} />
          <h2 style={{ fontSize: '2.5rem', color: '#FFFDF5', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            {hero?.title || "Celebrate Sacred Navratri with Pure Vedic Sanctity"}
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.88)', marginBottom: '2.5rem', lineHeight: '1.65' }}>
            {hero?.subtitle || "Consult directly with our revered Pandits on WhatsApp for auspicious Muhurats, customized Gotra Sankalp, and complete ritual guidance."}
          </p>
          <a 
            href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20Navratri%20Puja%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold-primary"
            style={{ fontSize: '1.05rem', padding: '1rem 2.4rem' }}
          >
            <MessageSquare size={20} />
            <span>{hero?.ctaWhatsApp || "Book Navratri Puja on WhatsApp"}</span>
          </a>
        </div>
      </section>

      {/* ── 7. SACRED CONTACT & CHANNELS SUITE ─────────────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 768px) {
          .navratri-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .navratri-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .navratri-cta-row > * {
            justify-content: center !important;
            text-align: center !important;
            width: 100% !important;
            min-height: 48px !important;
          }
          .navratri-trust-bar {
            flex-direction: column !important;
            gap: 0.65rem !important;
          }
        }
        @media (max-width: 480px) {
          .navratri-page > section:first-child {
            padding: 2.2rem 0 2.8rem !important;
          }
          .navratri-page .sacred-card {
            padding: 1.5rem 1.25rem !important;
          }
        }
      `}</style>
    </main>
  );
}
