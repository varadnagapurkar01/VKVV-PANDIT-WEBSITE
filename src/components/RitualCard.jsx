import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GrihaPraveshIcon, 
  SatyanarayanIcon, 
  RudrabhishekIcon, 
  GaneshIcon, 
  NavChandiIcon, 
  VastuShantiIcon, 
  ShraddhaIcon 
} from './RitualIcons';
import { MessageSquare, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

const ritualVisuals = {
  'griha-pravesh': {
    img: "/Photos/Vastushanti/photo_2026-08-03_05-52-18.jpg",
    deityBadge: "Vastu Purush & Ganesha"
  },
  'vastu-shanti': {
    img: "/Photos/Vastushanti/photo_2026-08-03_05-51-19.jpg",
    deityBadge: "Vastu Purusha & Agni"
  },
  'satyanarayan': {
    img: "/Photos/Vastushanti/photo_2026-08-03_05-52-36.jpg",
    deityBadge: "Lord Vishnu Bhagwan"
  },
  'rudrabhishek': {
    img: "/Photos/Own self/photo_2026-08-03_05-51-45.jpg",
    deityBadge: "Lord Shiva & Rudram"
  },
  'ganpati-puja': {
    img: "/Photos/Satkar/photo_2026-08-03_05-53-09.jpg",
    deityBadge: "Lord Ganesha"
  },
  'nav-chandi-pooja': {
    img: "/Photos/Navchandi pooja/photo_2026-08-03_05-52-01.jpg",
    deityBadge: "Maa Durga Shakti"
  },
  'shraddha': {
    img: "/Photos/Satkar/photo_2026-08-03_05-53-34.jpg",
    deityBadge: "Pitru Deva Guidance"
  }
};

const renderRitualIcon = (id) => {
  switch (id) {
    case 'griha-pravesh': return <GrihaPraveshIcon className="w-8 h-8" />;
    case 'satyanarayan': return <SatyanarayanIcon className="w-8 h-8" />;
    case 'rudrabhishek': return <RudrabhishekIcon className="w-8 h-8" />;
    case 'ganpati-puja': return <GaneshIcon className="w-8 h-8" />;
    case 'nav-chandi-pooja': return <NavChandiIcon className="w-8 h-8" />;
    case 'vastu-shanti': return <VastuShantiIcon className="w-8 h-8" />;
    case 'shraddha': return <ShraddhaIcon className="w-8 h-8" />;
    default: return <GaneshIcon className="w-8 h-8" />;
  }
};

export default function RitualCard({ ritual }) {
  const visual = ritualVisuals[ritual.id] || {
    img: "/Photos/Vastushanti/photo_2026-08-03_05-52-18.jpg",
    deityBadge: "Vedic Deities"
  };

  return (
    <div className="glass-card sacred-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Visual Image Banner */}
      <div style={{ width: '100%', height: '200px', position: 'relative', overflow: 'hidden' }}>
        <img 
          src={visual.img} 
          alt={ritual.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.06)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1.0)'}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(42, 14, 8, 0.85) 0%, transparent 60%)' }} />
        
        {/* Deity Badge */}
        <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(42, 14, 8, 0.85)', color: '#D4AF37', border: '1px solid var(--accent-gold-border)', fontSize: '0.72rem', fontWeight: '700', padding: '0.25rem 0.65rem', borderRadius: '50px', backdropFilter: 'blur(6px)' }}>
          {visual.deityBadge}
        </span>

        <div style={{ position: 'absolute', bottom: '12px', left: '16px', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#FAF6F0', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.3)', border: '1px solid var(--accent-gold-border)' }}>
            {renderRitualIcon(ritual.id)}
          </div>
          <span style={{ color: '#FFFDF5', fontSize: '0.8rem', fontWeight: '600', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Authentic Vidhi
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--secondary)', marginBottom: '0.3rem', fontFamily: 'var(--font-heading)' }}>
            {ritual.title}
          </h3>
          <p style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.85rem' }}>
            {ritual.tagline}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {ritual.description}
          </p>

          {ritual.whyNeeded && (
            <div style={{ background: 'var(--bg-primary)', padding: '0.75rem 0.9rem', borderRadius: '10px', fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1rem', borderLeft: '3px solid var(--accent-gold)' }}>
              <strong style={{ color: 'var(--secondary)' }}>Key Intent:</strong> {ritual.whyNeeded}
            </div>
          )}

          {ritual.nriSamagriNote && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', fontSize: '0.8rem', color: '#7A5B0B', marginBottom: '1.25rem', background: 'var(--accent-gold-light)', padding: '0.5rem 0.75rem', borderRadius: '8px' }}>
              <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: '2px', color: '#D4AF37' }} />
              <span>{ritual.nriSamagriNote}</span>
            </div>
          )}
        </div>

        <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.6rem' }}>
          <Link 
            to={`/ritual/${ritual.id}`} 
            className="btn btn-outline-gold" 
            style={{ flex: 1, fontSize: '0.85rem', padding: '0.65rem 0.5rem', justifyContent: 'center' }}
          >
            <span>Details</span>
            <ArrowRight size={14} />
          </Link>
          <a 
            href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(ritual.title)}%20ceremony.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ flex: 1, fontSize: '0.85rem', padding: '0.65rem 0.5rem', justifyContent: 'center' }}
          >
            <MessageSquare size={15} />
            <span>Book Puja</span>
          </a>
        </div>
      </div>
    </div>
  );
}
