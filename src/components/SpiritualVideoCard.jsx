import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, MessageSquare, Share2, Video, CheckCircle2 } from 'lucide-react';

export default function SpiritualVideoCard({ video, layout = 'vertical', showDetails = true }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const videoRef = useRef(null);

  const handlePlayToggle = (e) => {
    e.stopPropagation();
    if (!hasStarted) {
      setHasStarted(true);
    }
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <div 
      className="sacred-card animate-fade-up"
      style={{
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: layout === 'horizontal' ? 'row' : 'column',
        borderRadius: '20px',
        border: '1px solid var(--border-gold)',
        background: '#FFFFFF',
        boxShadow: '0 12px 30px rgba(42, 14, 8, 0.08)'
      }}
    >
      {/* Video Container — Thumbnail First for 100% Speed */}
      <div 
        style={{
          position: 'relative',
          width: layout === 'horizontal' ? '45%' : '100%',
          height: layout === 'horizontal' ? '100%' : '320px',
          background: '#1A0B07',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          cursor: 'pointer'
        }}
        onClick={handlePlayToggle}
      >
        {/* Lazy Rendered Video Element */}
        {hasStarted ? (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.poster}
            playsInline
            controls
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            onEnded={() => setIsPlaying(false)}
          />
        ) : (
          /* Thumbnail Poster Overlay */
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <img
              src={video.poster}
              alt={video.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88 }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(42,14,8,0.2) 0%, rgba(42,14,8,0.7) 100%)' }} />
            
            {/* Play Button Overlay */}
            <button
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
                color: '#1A0B07',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 25px rgba(212, 175, 55, 0.6)',
                border: '2px solid #FFFDF5',
                transition: 'transform 0.3s ease'
              }}
              title="Watch Video Vidhi"
            >
              <Play size={26} style={{ marginLeft: '4px', fill: '#1A0B07' }} />
            </button>
          </div>
        )}

        {/* Category & Duration Tags */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(42,14,8,0.85)', backdropFilter: 'blur(8px)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.3)', pointerEvents: 'none' }}>
          {video.category}
        </div>

        <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.75)', color: '#FFFDF5', padding: '3px 8px', borderRadius: '4px', fontSize: '0.72rem', fontWeight: '700', pointerEvents: 'none' }}>
          {video.duration}
        </div>
      </div>

      {/* Video Content & CTA */}
      {showDetails && (
        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#7A5B0B', fontSize: '0.78rem', fontWeight: '700', marginBottom: '0.3rem' }}>
              <CheckCircle2 size={14} color="#D4AF37" />
              <span>Authentic Vidhi Proof</span>
            </div>

            <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)', lineHeight: '1.3' }}>
              {video.title}
            </h3>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.55', marginBottom: '1.25rem' }}>
              {video.description}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20watched%20your%20${encodeURIComponent(video.title)}%20video%20and%20would%20like%20to%20book%20this%20ritual.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
              style={{ fontSize: '0.88rem', padding: '0.7rem 1.2rem', justifyContent: 'center' }}
            >
              <MessageSquare size={16} />
              <span>Watch & Book on WhatsApp</span>
            </a>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.6rem', borderTop: '1px solid #F3F4F6' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Share & Follow:</span>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <a href="https://wa.me/918600671512" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366' }} title="Contact on WhatsApp">
                  <MessageSquare size={16} />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FF0000' }} title="Watch Vidhi Videos">
                  <Video size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
