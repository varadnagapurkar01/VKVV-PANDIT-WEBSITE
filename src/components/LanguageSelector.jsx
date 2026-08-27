import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LanguageSelector({ onSelect }) {
  const [stage, setStage] = useState('intro'); // 'intro' -> 'select'
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // 1.4s logo & Sanskrit blessing illumination, then show language options
    const timer = setTimeout(() => {
      setStage('select');
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  const handleLanguageClick = (langCode) => {
    setIsExiting(true);
    setTimeout(() => {
      onSelect(langCode);
    }, 450);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="vkvv-entry-splash"
    >
      <div className="entry-ambient-glow" />

      <div className="entry-content-box">
        
        {/* Real VKVV Pandit Master Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="entry-logo-wrap"
        >
          <img 
            src="/vkvv-logo.png" 
            alt="VKVV Pandits — Sacred Vedic Lineage" 
            className="entry-actual-logo"
          />
        </motion.div>

        {/* Sacred Sanskrit Invocation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="entry-sanskrit-shloka"
        >
          <span className="shloka-text">ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।</span>
          <span className="shloka-trans">Preserving Authentic Vedic Traditions for Global Families</span>
        </motion.div>

        {/* Smooth Language Selection Options */}
        <AnimatePresence>
          {stage === 'select' && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="entry-language-tray"
            >
              <div className="entry-lang-prompt">Select Preferred Language / भाषा निवडा</div>
              <div className="entry-lang-buttons">
                {[
                  { code: 'en', label: 'English', sub: 'Global' },
                  { code: 'hi', label: 'हिंदी', sub: 'भारत' },
                  { code: 'mr', label: 'मराठी', sub: 'महाराष्ट्र' }
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleLanguageClick(item.code)}
                    className="entry-lang-btn"
                  >
                    <span className="lang-main-label">{item.label}</span>
                    <span className="lang-sub-label">{item.sub}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <style>{`
        .vkvv-entry-splash {
          position: fixed;
          inset: 0;
          z-index: 999999;
          background: radial-gradient(circle at 50% 40%, #261208 0%, #130904 60%, #0B0502 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          overflow: hidden;
        }

        .entry-ambient-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.28) 0%, rgba(180, 83, 9, 0.05) 70%, transparent 100%);
          filter: blur(100px);
          pointer-events: none;
        }

        .entry-content-box {
          position: relative;
          z-index: 2;
          max-width: 680px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .entry-logo-wrap {
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .entry-actual-logo {
          height: clamp(80px, 14vw, 130px);
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 8px 30px rgba(245, 158, 11, 0.45));
        }

        .entry-sanskrit-shloka {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-bottom: 2rem;
        }
        .shloka-text {
          font-family: var(--font-devanagari, 'Noto Sans Devanagari', serif);
          color: #F59E0B;
          font-size: clamp(1.05rem, 2.4vw, 1.35rem);
          font-weight: 600;
          letter-spacing: 0.03em;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8);
        }
        .shloka-trans {
          color: #D1C7BD;
          font-size: clamp(0.78rem, 1.6vw, 0.9rem);
          letter-spacing: 0.02em;
        }

        .entry-language-tray {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .entry-lang-prompt {
          font-size: 0.82rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: rgba(255, 253, 245, 0.7);
          font-weight: 600;
        }

        .entry-lang-buttons {
          display: flex;
          gap: 0.9rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .entry-lang-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 2rem;
          background: rgba(36, 18, 10, 0.8);
          border: 1.5px solid rgba(217, 119, 6, 0.35);
          border-radius: 50px;
          cursor: pointer;
          color: #FFFDF5;
          backdrop-filter: blur(12px);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
          min-width: 120px;
        }
        .entry-lang-btn:hover {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: #1A0E08;
          border-color: #FEF3C7;
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.45);
        }
        .lang-main-label {
          font-size: 1.05rem;
          font-weight: 700;
          line-height: 1.2;
        }
        .lang-sub-label {
          font-size: 0.72rem;
          opacity: 0.75;
        }
        .entry-lang-btn:hover .lang-sub-label {
          color: #2A1208;
        }

        @media (max-width: 480px) {
          .entry-lang-buttons {
            gap: 0.6rem;
          }
          .entry-lang-btn {
            padding: 0.6rem 1.4rem;
            min-width: 95px;
          }
        }
      `}</style>
    </motion.div>
  );
}
