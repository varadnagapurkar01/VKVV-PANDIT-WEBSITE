import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, CheckCircle, ArrowRight, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MarigoldDivider } from '../components/Motifs';
import SacredContactSuite from '../components/SacredContactSuite';

export default function Ganpati() {
  const { content } = useLanguage();
  const {
    hero,
    emotionalHook,
    whatsIncluded,
    howItWorks
  } = content.ganpati;

  return (
    <main className="ganpati-page animate-fade">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="bg-maroon-sanctuary" style={{ padding: '4rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="ganpati-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }}>
            
            {/* Left Content */}
            <div className="animate-fade-up">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', background: 'rgba(212,175,55,0.15)', padding: '0.4rem 1rem', borderRadius: '50px', border: '1px solid var(--accent-gold-border)' }}>
                <Sparkles size={16} color="#D4AF37" />
                <span className="badge-sacred" style={{ background: 'transparent', padding: 0, border: 'none', color: '#D4AF37' }}>
                  {hero.badge}
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', color: '#FFFDF5', fontFamily: 'var(--font-heading)', lineHeight: '1.2', marginBottom: '1.25rem' }}>
                {hero.title}
              </h1>

              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.88)', lineHeight: '1.7', marginBottom: '2rem', maxWidth: '580px' }}>
                {hero.subtitle}
              </p>

              <div className="ganpati-cta-row" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2rem' }}>
                <a 
                  href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20Ganesh%20Utsav%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details." 
                  className="btn-gold-primary" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ fontSize: '1rem', padding: '0.9rem 2rem' }}
                >
                  <MessageSquare size={20} />
                  {hero.ctaWhatsApp}
                </a>

                <Link to="/contact" className="btn-outline-gold" style={{ color: '#FFFDF5' }}>
                  {hero.ctaForm}
                  <ArrowRight size={18} />
                </Link>
              </div>

              <div className="ganpati-trust-bar" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', paddingTop: '1.25rem', borderTop: '1px solid rgba(212,175,55,0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>
                  <ShieldCheck size={16} color="#D4AF37" />
                  <span>Complete Sthapana Vidhi</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>
                  <HeartHandshake size={16} color="#D4AF37" />
                  <span>Pantry-Friendly Shopping List</span>
                </div>
              </div>
            </div>

            {/* Right Card / Image Showcase */}
            <div className="animate-scale" style={{ position: 'relative' }}>
              <div style={{ padding: '0.85rem', background: '#1A0E08', border: '1.5px solid var(--accent-gold-border)', borderRadius: '24px', boxShadow: '0 25px 60px rgba(0,0,0,0.65)' }}>
                <img 
                  src="/ritule-photo/Ganesh Uthsav.png" 
                  alt="Shri Ganesh Utsav Sacred Sthapana" 
                  style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', maxHeight: '420px', objectFit: 'contain' }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── EMOTIONAL HOOK ─────────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#FAF6F0' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.4rem', color: 'var(--secondary)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
              {emotionalHook.title}
            </h2>
            <MarigoldDivider />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {emotionalHook.points.map((point, index) => (
              <div 
                key={index} 
                className="sacred-card" 
                style={{ 
                  background: '#FFFFFF', 
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderTop: '4px solid #D4AF37',
                  padding: '2rem 1.8rem',
                  borderRadius: '16px',
                  boxShadow: '0 8px 24px rgba(42,14,8,0.06)'
                }}
              >
                <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
                  {point.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.65' }}>
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED ────────────────────────────────────── */}
      <section className="section-padding" style={{ background: '#FFFDF9' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem' }}>
            <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-block' }}>Complete Sacred Guidance</div>
            <h2 style={{ fontSize: '2.4rem', color: 'var(--secondary)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              {whatsIncluded.title}
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {whatsIncluded.description}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2rem' }}>
            {whatsIncluded.items.map((item, index) => (
              <div 
                key={index}
                className="sacred-card"
                style={{
                  background: '#FFFFFF',
                  padding: '2.5rem 2rem',
                  borderRadius: '20px',
                  border: '1.5px solid var(--accent-gold-border)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-gold-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-saffron)' }}>
                  <CheckCircle size={24} />
                </div>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: '1.65' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────── */}
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, #1C0F08 0%, #120A05 100%)', color: '#FAF4EB' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4.5rem' }}>
            <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-block', background: 'rgba(212,175,55,0.15)', color: '#D4AF37' }}>Simple 4-Step Process</div>
            <h2 style={{ fontSize: '2.4rem', color: '#FFFDF5', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
              {howItWorks.title}
            </h2>
            <MarigoldDivider />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {howItWorks.steps.map((step, index) => (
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
                <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: '#D4AF37', opacity: 0.6, fontWeight: 'bold', marginBottom: '1rem' }}>
                  0{step.step}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#FFFDF5', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Sparkles style={{ width: '36px', height: '36px', margin: '0 auto 1rem', color: '#D4AF37' }} />
          <h2 style={{ fontSize: '2.5rem', color: '#FFFDF5', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            {hero.title}
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '2.5rem', lineHeight: '1.65' }}>
            {hero.subtitle}
          </p>
          <a 
            href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20Ganesh%20Utsav%20with%20proper%20Vedic%20guidance.%20Please%20share%20the%20details." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold-primary"
            style={{ fontSize: '1.05rem', padding: '1rem 2.4rem' }}
          >
            <MessageSquare size={20} />
            <span>{hero.ctaWhatsApp}</span>
          </a>
        </div>
      </section>

      {/* ── SACRED CONTACT & CHANNELS SUITE ────────────────── */}
      <SacredContactSuite />

      <style>{`
        @media (max-width: 768px) {
          .ganpati-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .ganpati-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .ganpati-cta-row > * {
            justify-content: center !important;
            text-align: center !important;
          }
          .ganpati-trust-bar {
            flex-direction: column !important;
            gap: 0.65rem !important;
          }
        }
        @media (max-width: 480px) {
          .ganpati-page > section:first-child {
            padding: 2rem 0 2.5rem !important;
          }
        }
      `}</style>
    </main>
  );
}
