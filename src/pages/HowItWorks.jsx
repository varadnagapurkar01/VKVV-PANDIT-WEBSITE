import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ShoppingBag, Video, Sparkles, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import { MarigoldDivider } from '../components/Motifs';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <Calendar size={32} color="#D4AF37" />,
      title: 'Select Ritual & Auspicious Muhurat',
      desc: 'Browse our ritual catalog or speak with our Acharyas on WhatsApp. Share your city/country, family Gotra, and preferred date. Our pandits calculate the exact auspicious Muhurat aligned with your local sunrise/sunset timezone (USA, UK, Canada, Australia, UAE, India).'
    },
    {
      step: '02',
      icon: <ShoppingBag size={32} color="#D4AF37" />,
      title: 'Receive Simple Supermarket Prep Checklist',
      desc: 'No need to search for obscure items abroad. Days before your ceremony, we send a simple, tailored checklist using regular grocery store items (standard fruits, grains, clean copper lota or glass bowl, regular cooking oil/ghee, and fresh flowers). You will know exactly how to set up your home altar.'
    },
    {
      step: '03',
      icon: <Video size={32} color="#D4AF37" />,
      title: 'Connect 1-on-1 on Live HD Video',
      desc: 'At the scheduled Muhurat, join our Pandit via a private, secure HD video link (Zoom, Google Meet, or WhatsApp Video). Set up your phone or laptop facing your home altar so the Acharya can see and guide your hands through every step with warmth and patience.'
    },
    {
      step: '04',
      icon: <Sparkles size={32} color="#D4AF37" />,
      title: 'Perform the Sacred Vidhi & Receive Blessings',
      desc: 'The Acharya initiates the formal Gotra Sankalp with your family members\' names, chants authentic Vedic mantras with pure Sanskrit phonetics, and explains the cultural meaning in English, Hindi, or Marathi so children and elders feel deeply connected.'
    }
  ];

  const highlights = [
    { title: 'Global Timezone Flexibility', desc: 'Sessions scheduled matching your morning or evening hours across USA (EST/PST), UK (GMT), and Australia (AEST).' },
    { title: 'Trilingual Guidance', desc: 'Patient explanations in English, Marathi, or Hindi so the entire family understands every shloka.' },
    { title: 'Zero Sourcing Stress', desc: 'Pantry-friendly substitute lists designed specifically for NRI households.' },
    { title: 'Hereditary Gurukul Pandits', desc: 'Trained in exact Sanskrit swara, authentic Vedic vidhi, and traditional Gotra rituals.' }
  ];

  return (
    <main className="how-it-works-page" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* ── HERO ─────────────────────────────────────────── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{ 
          padding: '4.5rem 0 3.5rem', 
          textAlign: 'center',
          color: '#FFFDF5',
          borderBottom: '1px solid var(--accent-gold-border)'
        }}
      >
        <div className="container" style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(212,175,55,0.18)', 
              border: '1px solid rgba(212,175,55,0.4)', 
              color: '#F59E0B', 
              padding: '0.4rem 1.2rem', 
              borderRadius: '50px', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              marginBottom: '1rem' 
            }}
          >
            <Sparkles size={16} />
            <span>Sacred Traditions, Made Simple</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontFamily: 'var(--font-heading)', marginBottom: '1rem', color: '#FFFDF5' }}>
            How Live Video Ritual Guidance Works
          </h1>
          
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.1rem', lineHeight: '1.7', maxWidth: '700px', margin: '0 auto' }}>
            Helping Hindu families around the world stay connected to their sacred heritage through patient, 1-on-1 video guidance from experienced hereditary Pandits.
          </p>
        </div>
      </section>

      {/* ── 4-STEP PROCESS CARDS ─────────────────────────── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {steps.map((st, idx) => (
              <div 
                key={idx}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid rgba(212,175,55,0.3)',
                  padding: '2.5rem 2rem',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(212,175,55,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {st.icon}
                  </div>
                  <span style={{ fontSize: '1.8rem', fontWeight: '900', color: 'rgba(212,175,55,0.4)', fontFamily: 'var(--font-heading)' }}>
                    {st.step}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem' }}>
                  {st.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>

          {/* ── NRI DIFFERENTIATORS ── */}
          <div style={{ marginTop: '4.5rem', background: '#FFFFFF', borderRadius: '20px', border: '1px solid rgba(212,175,55,0.3)', padding: '3rem 2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 2.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
                Designed Specially for Living Away from India
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                We understand the unique lifestyle and constraints of NRI households.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.75rem' }}>
              {highlights.map((h, i) => (
                <div key={i} style={{ padding: '1.25rem', borderRadius: '12px', background: '#FAF6F0', border: '1px solid #EFE5D5' }}>
                  <h4 style={{ fontSize: '1.05rem', color: '#2A0E08', margin: '0 0 0.4rem', fontWeight: '700' }}>{h.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0, lineHeight: '1.5' }}>{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── FREQUENTLY ASKED QUESTIONS ── */}
          <div style={{ marginTop: '4.5rem' }}>
            <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 2.5rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
                Frequently Asked Questions
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Clear answers for first-time families booking online ritual guidance.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.25)' }}>
                <h4 style={{ fontSize: '1.1rem', color: '#2A0E08', margin: '0 0 0.5rem', fontWeight: '700' }}>
                  What if we don't have all traditional brass or copper puja utensils?
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                  That is completely fine! In Vedic Shastras, genuine devotion (Bhav) and cleanliness are the highest virtues. A clean stainless steel plate, ordinary glass bowl, or regular spoon work wonderfully. Our Acharyas will guide you on how to sanctify everyday household utensils for your altar.
                </p>
              </div>

              <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.25)' }}>
                <h4 style={{ fontSize: '1.1rem', color: '#2A0E08', margin: '0 0 0.5rem', fontWeight: '700' }}>
                  How do we arrange our camera during the video call?
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                  Place your laptop, tablet, or phone on a small table, chair, or tripod about 4 to 6 feet in front of you at a slight 45-degree angle. This allows the Pandit to see both the altar and your family seated in prayer.
                </p>
              </div>

              <div style={{ background: '#FFFFFF', padding: '1.75rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.25)' }}>
                <h4 style={{ fontSize: '1.1rem', color: '#2A0E08', margin: '0 0 0.5rem', fontWeight: '700' }}>
                  Can our children and non-Sanskrit speaking family members participate?
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                  Yes, absolutely! Our Acharyas actively involve children by explaining the significance of each step in simple English, Marathi, or Hindi. It becomes an enriching educational and cultural experience for the next generation.
                </p>
              </div>
            </div>
          </div>

          {/* ── CALL TO ACTION ── */}
          <div style={{ marginTop: '4rem', textAlign: 'center', background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', color: '#FFFDF5', padding: '3.5rem 2rem', borderRadius: '24px', border: '1px solid var(--accent-gold-border)' }}>
            <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem', color: '#FFFDF5' }}>
              Ready to Plan Your Family Ceremony?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 1.75rem' }}>
              Speak directly with our Acharyas to discuss your family ritual, calculate Muhurat, or clarify any preparation questions.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a 
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20learn%20more%20about%20how%20live%20video%20puja%20works."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ textDecoration: 'none' }}
              >
                Chat on WhatsApp
              </a>
              <Link to="/pricing" className="btn-outline" style={{ textDecoration: 'none', color: '#FAF4EB', borderColor: 'rgba(212,175,55,0.5)' }}>
                View Transparent Pricing
              </Link>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
