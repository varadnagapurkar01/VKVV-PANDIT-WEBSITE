import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  Video, 
  Globe, 
  Clock, 
  ArrowRight,
  Flame,
  HelpCircle,
  Award,
  BookOpen
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { trackWhatsAppClick } from '../services/analytics';
import PujaTimeConverter from '../components/PujaTimeConverter';
import { MarigoldDivider } from '../components/Motifs';

export default function Diwali() {
  const { language, content } = useLanguage();
  const { countryData } = usePricing();
  const diwaliContent = content.diwali || {};
  const {
    hero = {},
    trustPillars = [],
    sections = {},
    trust = {},
    ctaBanner = {}
  } = diwaliContent;

  const whatsappBaseUrl = "https://wa.me/918600671512";
  const whatsappHeroUrl = `${whatsappBaseUrl}?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20book%20Diwali%20Lakshmi%20Puja%20with%20live%20guidance%20for%20our%20family.`;

  const sessionGuideLabels = {
    en: 'One live video-guided session, guided by VKVV Pandit',
    mr: 'VKVV पंडित यांच्या थेट मार्गदर्शनाखाली १ सत्र',
    hi: 'VKVV पंडित के लाइव मार्गदर्शन में १ सत्र'
  };
  const sessionGuideLabel = sessionGuideLabels[language] || sessionGuideLabels.en;

  return (
    <main className="diwali-page animate-fade" style={{ background: '#FAF6F0', minHeight: '100vh' }}>
      
      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section 
        className="diwali-hero"
        style={{ 
          background: 'radial-gradient(ellipse at 50% 20%, #2A1108 0%, #150704 100%)', 
          padding: '4rem 1rem 4.5rem', 
          position: 'relative', 
          overflow: 'hidden',
          borderBottom: '2px solid rgba(212,175,55,0.3)'
        }}
      >
        {/* Sacred ambient halo */}
        <div 
          style={{ 
            position: 'absolute', 
            top: '25%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)', 
            width: '650px', 
            height: '650px', 
            background: 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, rgba(220,38,38,0.15) 50%, transparent 75%)', 
            filter: 'blur(70px)', 
            pointerEvents: 'none' 
          }} 
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto' }}>
          <div className="diwali-hero-grid">
            
            {/* Left Column: Hero Content */}
            <div className="diwali-hero-content animate-fade-up">
              
              {/* Badge */}
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.5rem', 
                  marginBottom: '1.25rem', 
                  background: 'rgba(217,119,6,0.18)', 
                  padding: '0.45rem 1.15rem', 
                  borderRadius: '50px', 
                  border: '1px solid rgba(245,158,11,0.45)',
                  boxShadow: '0 4px 15px rgba(245,158,11,0.15)'
                }}
              >
                <Sparkles size={16} color="#F59E0B" />
                <span style={{ color: '#FCD34D', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '0.5px' }}>
                  {hero.badge || "🪔 Auspicious Diwali Maha Lakshmi Puja 2026"}
                </span>
              </div>

              {/* Title */}
              <h1 
                style={{ 
                  fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', 
                  color: '#FFFDF5', 
                  fontFamily: 'var(--font-heading)', 
                  lineHeight: '1.22', 
                  marginBottom: '1.25rem',
                  textShadow: '0 2px 20px rgba(0,0,0,0.6)'
                }}
              >
                {hero.title || "Diwali Lakshmi Puja, live from home"}
              </h1>

              {/* Subtitle */}
              <p 
                style={{ 
                  fontSize: 'clamp(1rem, 2vw, 1.12rem)', 
                  color: 'rgba(255,255,255,0.92)', 
                  lineHeight: '1.7', 
                  marginBottom: '2rem', 
                  maxWidth: '580px' 
                }}
              >
                {hero.subtitle || "Perform authentic Diwali Lakshmi Puja, Chopda Pujan & Kuber Aradhana at home with live video guidance from a pandit, wherever you live (USA, UK, Canada, Australia, India)."}
              </p>

              {/* Warm Regional Pricing Indicator */}
              <div 
                style={{ 
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  background: 'rgba(212,175,55,0.14)', 
                  border: '1px solid rgba(212,175,55,0.35)', 
                  borderRadius: '50px', 
                  padding: '0.45rem 1.15rem', 
                  marginBottom: '1.75rem',
                  flexWrap: 'wrap'
                }}
              >
                <span style={{ fontSize: '0.88rem', color: '#FCD34D', fontWeight: '700' }}>
                  {sessionGuideLabel}: <strong className="price-detect-lock">{countryData.displayPrice}</strong> ({countryData.name})
                </span>
              </div>

              {/* Action Buttons */}
              <div 
                className="diwali-cta-row" 
                style={{ 
                  display: 'flex', 
                  gap: '1rem', 
                  flexWrap: 'wrap', 
                  alignItems: 'center', 
                  marginBottom: '2rem' 
                }}
              >
                <a 
                  href={whatsappHeroUrl} 
                  className="btn-gold-primary" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('diwali_hero_whatsapp')}
                  style={{ 
                    fontSize: '1rem', 
                    padding: '0.9rem 1.8rem',
                    minHeight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none'
                  }}
                >
                  <MessageSquare size={20} />
                  <span>{hero.ctaWhatsApp || "Book Diwali Lakshmi Puja on WhatsApp"}</span>
                </a>

                <a 
                  href="#time-converter" 
                  className="btn-outline-gold" 
                  style={{ 
                    color: '#FFFDF5', 
                    fontSize: '0.95rem',
                    padding: '0.85rem 1.4rem',
                    minHeight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none'
                  }}
                >
                  <Clock size={18} color="#F59E0B" />
                  <span>{hero.ctaConverter || "Check Auspicious Puja Time"}</span>
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Trust Pills */}
              <div 
                className="diwali-trust-bar" 
                style={{ 
                  display: 'flex', 
                  gap: '1.25rem', 
                  flexWrap: 'wrap', 
                  paddingTop: '1.25rem', 
                  borderTop: '1px solid rgba(212,175,55,0.25)' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.86rem' }}>
                  <Video size={16} color="#F59E0B" />
                  <span>Live 1-on-1 HD Video Guidance</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.86rem' }}>
                  <Globe size={16} color="#F59E0B" />
                  <span>USA, UK, Canada & Global Timezones</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.86rem' }}>
                  <ShieldCheck size={16} color="#F59E0B" />
                  <span>Complete Shodashopachara Vidhi</span>
                </div>
              </div>

            </div>

            {/* Right Column: Hero Visual */}
            <div className="diwali-hero-visual animate-scale">
              <div 
                style={{ 
                  padding: '0.85rem', 
                  background: 'linear-gradient(145deg, #240E06 0%, #150704 100%)', 
                  border: '1.5px solid rgba(217,119,6,0.45)', 
                  borderRadius: '24px', 
                  boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 30px rgba(245,158,11,0.25)' 
                }}
              >
                <img 
                  src="/ritule-photo/Diwali Pooja.png" 
                  alt="Diwali Lakshmi Pooja and Chopda Pujan" 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    borderRadius: '18px', 
                    display: 'block', 
                    maxHeight: '440px', 
                    objectFit: 'contain' 
                  }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. PUJA TIME ZONE CONVERTER (MOBILE-FIRST) ──────────────── */}
      <section 
        id="time-converter"
        style={{ 
          padding: '3rem 1rem 3.5rem', 
          background: 'linear-gradient(180deg, #FBF8F2 0%, #FAF4EB 100%)' 
        }}
      >
        <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
          <PujaTimeConverter defaultRitualName="Diwali Lakshmi Pooja & Chopda Pujan" />
        </div>
      </section>

      <MarigoldDivider />

      {/* ── 3. SACRED DETAILS: WHAT / WHY / WHAT YOU NEED ──────────── */}
      <section 
        style={{ 
          padding: '4rem 1rem 4.5rem', 
          background: '#FFFDF9' 
        }}
      >
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.4rem', 
                color: '#B45309', 
                fontWeight: '700', 
                fontSize: '0.85rem', 
                textTransform: 'uppercase', 
                letterSpacing: '1px',
                marginBottom: '0.5rem'
              }}
            >
              <Flame size={16} color="#D97706" />
              <span>Vedic Sanctity & Shastra Vidhi</span>
            </div>
            <h2 
              style={{ 
                fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', 
                color: '#1F160E', 
                fontFamily: 'var(--font-heading)',
                marginBottom: '0.75rem' 
              }}
            >
              Authentic Diwali Lakshmi Puja &amp; Chopda Pujan
            </h2>
            <p style={{ color: '#6B5A4B', maxWidth: '650px', margin: '0 auto', fontSize: '1.02rem', lineHeight: '1.6' }}>
              Experience the peace of a personally guided Vedic ceremony right in your living room, preserving tradition across generations.
            </p>
          </div>

          {/* 3 Core Cards Grid */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '1.75rem',
              marginBottom: '2.5rem' 
            }}
          >
            {/* Card 1: What is it? */}
            <div 
              className="sacred-card"
              style={{ 
                background: '#FFFFFF', 
                borderRadius: '20px', 
                padding: '2rem 1.75rem', 
                border: '1.5px solid rgba(212,175,55,0.3)',
                boxShadow: '0 12px 30px rgba(42,20,10,0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div 
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'rgba(245,158,11,0.12)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#D97706'
                }}
              >
                <BookOpen size={24} />
              </div>
              <h3 style={{ fontSize: '1.28rem', color: '#1F160E', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {sections.what?.title || "What is Diwali Lakshmi Puja?"}
              </h3>
              <p style={{ color: '#5C4E43', fontSize: '0.96rem', lineHeight: '1.7', margin: 0 }}>
                {sections.what?.desc || "Authentic Vedic Diwali Lakshmi Puja and Chopda Pujan conducted on Amavasya night with Shodashopachara Vidhi, Shri Suktam chanting, and divine blessings for your home and business. Pandit ji guides every step, mantra, and offering in real time over video."}
              </p>
            </div>

            {/* Card 2: Why perform it? */}
            <div 
              className="sacred-card"
              style={{ 
                background: '#FFFFFF', 
                borderRadius: '20px', 
                padding: '2rem 1.75rem', 
                border: '1.5px solid rgba(212,175,55,0.3)',
                boxShadow: '0 12px 30px rgba(42,20,10,0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div 
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'rgba(220,38,38,0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#DC2626'
                }}
              >
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontSize: '1.28rem', color: '#1F160E', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {sections.why?.title || "Why Perform This Ritual?"}
              </h3>
              <p style={{ color: '#5C4E43', fontSize: '0.96rem', lineHeight: '1.7', margin: 0 }}>
                {sections.why?.desc || "Amavasya during Diwali is the most sacred night to invoke Goddess Lakshmi, Lord Ganesha, and Kuber for family prosperity, debt clearance, and business success. Traditional Vedic chanting brings pure sattvic energy and peace to the home."}
              </p>
            </div>

            {/* Card 3: What you need */}
            <div 
              className="sacred-card"
              style={{ 
                background: '#FFFFFF', 
                borderRadius: '20px', 
                padding: '2rem 1.75rem', 
                border: '1.5px solid rgba(212,175,55,0.3)',
                boxShadow: '0 12px 30px rgba(42,20,10,0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}
            >
              <div 
                style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'rgba(16,185,129,0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#059669'
                }}
              >
                <CheckCircle2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.28rem', color: '#1F160E', fontFamily: 'var(--font-heading)', margin: 0 }}>
                {sections.whatYouNeed?.title || "What You Need (Puja Samagri)"}
              </h3>
              <p style={{ color: '#5C4E43', fontSize: '0.96rem', lineHeight: '1.7', margin: 0 }}>
                {sections.whatYouNeed?.desc || "Lakshmi & Ganesh idols or photos, flowers, fruits, sweets (prasad), ghee diya, coins, new account books or diary (for Chopda Pujan), kumkum, and akshata. Simple household items you can easily arrange anywhere in the world."}
              </p>
            </div>

          </div>

          {/* Muhurat Clarification Note */}
          <div 
            style={{ 
              background: 'linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(217,119,6,0.06) 100%)',
              border: '1.5px dashed rgba(217,119,6,0.4)',
              borderRadius: '18px',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem'
            }}
          >
            <Clock size={24} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ margin: '0 0 0.35rem', color: '#92400E', fontSize: '1rem', fontWeight: 700 }}>
                {sections.muhuratNote?.title || "Auspicious Muhurat Timing"}
              </h4>
              <p style={{ margin: 0, color: '#78350F', fontSize: '0.92rem', lineHeight: '1.6' }}>
                {sections.muhuratNote?.desc || "Exact muhurat is confirmed by Pandit ji on WhatsApp based on your city time zone, local sunset, and family Gotra. We do not invent or prescribe generic timings."}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ── 4. TRUST BLOCK: SACRED HERITAGE ──────────────── */}
      <section 
        style={{ 
          padding: '4.5rem 1rem 5rem', 
          background: 'linear-gradient(145deg, #1A0905 0%, #2A1108 100%)', 
          color: '#FAF6F0',
          borderTop: '1px solid rgba(212,175,55,0.3)',
          borderBottom: '1px solid rgba(212,175,55,0.3)'
        }}
      >
        <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div className="diwali-trust-grid">
            
            {/* Pandit Ji Photo */}
            <div style={{ position: 'relative' }}>
              <div 
                style={{ 
                  borderRadius: '24px', 
                  padding: '0.75rem', 
                  border: '1.5px solid rgba(212,175,55,0.4)', 
                  background: 'rgba(255,255,255,0.03)',
                  boxShadow: '0 20px 45px rgba(0,0,0,0.6), 0 0 25px rgba(212,175,55,0.15)'
                }}
              >
                <img 
                  src="/Photos/Own self/photo_2026-08-03_05-51-59.jpg" 
                  alt="VKVV Pandit performing authentic Vedic ritual" 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    borderRadius: '18px', 
                    display: 'block', 
                    maxHeight: '440px', 
                    objectFit: 'contain' 
                  }} 
                />
              </div>
            </div>

            {/* Pandit Ji Lineage & Sacred Trust */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '0.4rem', 
                  color: '#F59E0B', 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px',
                  marginBottom: '0.65rem'
                }}
              >
                <Award size={16} />
                <span>{trust.badge || "Sacred Heritage & Trust"}</span>
              </div>

              <h2 
                style={{ 
                  fontSize: 'clamp(2rem, 3.2vw, 2.7rem)', 
                  color: '#FFFDF5', 
                  fontFamily: 'var(--font-heading)', 
                  margin: '0 0 0.35rem' 
                }}
              >
                {trust.title || "VKVV Pandit Sacred Heritage"}
              </h2>

              <p style={{ color: '#FCD34D', fontSize: '0.98rem', fontWeight: 600, margin: '0 0 1.5rem' }}>
                {trust.role || "Family-run Vedic Priest Tradition"}
              </p>

              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.02rem', lineHeight: '1.75', marginBottom: '1.25rem' }}>
                {trust.story1 || "Rooted in generations of family priesthood in Maharashtra, VKVV Pandit provides authentic live video guidance with experienced pandits for families across India, the USA, UK, Canada, Australia, and worldwide."}
              </p>

              {/* Crucial Validity Quote */}
              <div 
                style={{ 
                  background: 'rgba(212,175,55,0.12)', 
                  borderLeft: '3px solid #F59E0B', 
                  padding: '1rem 1.25rem', 
                  borderRadius: '0 12px 12px 0',
                  marginBottom: '2rem'
                }}
              >
                <p style={{ color: '#FFFDF5', fontSize: '0.98rem', fontStyle: 'italic', margin: 0, lineHeight: '1.65' }}>
                  "{trust.validity || "Online puja is fully valid: the same mantras and vidhi, guided live by us, performed by you at home."}"
                </p>
              </div>

              {/* WhatsApp Trust CTA */}
              <div>
                <a 
                  href={`${whatsappBaseUrl}?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20consult%20regarding%20our%20family%20Diwali%20Lakshmi%20Puja.`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-gold-primary"
                  onClick={() => trackWhatsAppClick('diwali_trust_whatsapp')}
                  style={{ 
                    fontSize: '0.98rem', 
                    padding: '0.85rem 1.75rem',
                    minHeight: '48px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    textDecoration: 'none'
                  }}
                >
                  <MessageSquare size={18} />
                  <span>{trust.cta || "Speak with VKVV Pandit on WhatsApp"}</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── 5. FINAL BOOKING CTA BANNER ────────────────────────────── */}
      <section style={{ padding: '3.5rem 1rem 4.5rem', background: '#FAF6F0' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div 
            style={{ 
              background: 'linear-gradient(135deg, #2D1409 0%, #170704 100%)', 
              borderRadius: '24px', 
              padding: '3rem 2rem', 
              textAlign: 'center',
              border: '2px solid rgba(212,175,55,0.45)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.18)'
            }}
          >
            <Sparkles size={32} color="#F59E0B" style={{ margin: '0 auto 1rem' }} />
            <h3 
              style={{ 
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', 
                color: '#FFFDF5', 
                fontFamily: 'var(--font-heading)',
                margin: '0 0 0.75rem' 
              }}
            >
              {ctaBanner.title || "Celebrate Diwali with Sacred Vedic Sanctity"}
            </h3>
            <p 
              style={{ 
                color: 'rgba(255,255,255,0.85)', 
                fontSize: '1.02rem', 
                maxWidth: '620px', 
                margin: '0 auto 2rem',
                lineHeight: '1.65' 
              }}
            >
              {ctaBanner.subtitle || "Slots fill quickly during Diwali Amavasya. Reserve your family's preferred time slot with VKVV Pandit today."}
            </p>
            <div 
              style={{ 
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.85rem',
                background: 'rgba(212,175,55,0.14)', 
                border: '1px solid rgba(212,175,55,0.35)', 
                borderRadius: '50px', 
                padding: '0.45rem 1.15rem', 
                margin: '0 auto 1.75rem',
                flexWrap: 'wrap',
                justifyContent: 'center'
              }}
            >
              <span style={{ fontSize: '0.88rem', color: '#FCD34D', fontWeight: '700' }}>
                {sessionGuideLabel}: <strong className="price-detect-lock">{countryData.displayPrice}</strong> ({countryData.name})
              </span>
            </div>

            <a 
              href={whatsappHeroUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-gold-primary"
              onClick={() => trackWhatsAppClick('diwali_bottom_whatsapp')}
              style={{ 
                fontSize: '1.05rem', 
                padding: '0.95rem 2.2rem',
                minHeight: '48px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                textDecoration: 'none'
              }}
            >
              <MessageSquare size={20} />
              <span>{ctaBanner.btn || "Book Your Slot on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Responsive Page Styling */}
      <style>{`
        .diwali-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3.5rem;
          align-items: center;
        }
        .diwali-trust-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (max-width: 900px) {
          .diwali-hero-grid,
          .diwali-trust-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .diwali-hero {
            padding: 3rem 1rem 3.5rem !important;
          }
          .diwali-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .diwali-cta-row > * {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

    </main>
  );
}
