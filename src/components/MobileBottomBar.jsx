import React from 'react';
import { MessageSquare, Calendar, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MobileBottomBar({ onOpenGuide, isGuideOpen }) {
  const { content } = useLanguage();
  const navText = content?.common?.nav || {};

  if (isGuideOpen) return null;

  return (
    <div className="mobile-sticky-bottom-bar" aria-label="Mobile quick action bar">
      <div className="mobile-bottom-bar-inner">
        {/* Quick Call / Pandit Chat */}
        <a
          href="tel:+918600671512"
          className="bottom-bar-icon-btn"
          aria-label="Direct Call Pandit Ji"
        >
          <Phone size={18} />
          <span>Call</span>
        </a>

        {/* AI Guide Quick Trigger */}
        <button
          onClick={onOpenGuide}
          className="bottom-bar-icon-btn"
          aria-label="Ask VKVV AI Guide"
        >
          <Sparkles size={18} className="gold-sparkle" />
          <span>VKVV AI</span>
        </button>

        {/* Primary High-Converting WhatsApp CTA Button */}
        <a
          href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20claim%20the%2060%25%20OFF%20First%20Puja%20offer%20and%20consult%20about%20our%20family%20Vedic%20Puja."
          target="_blank"
          rel="noopener noreferrer"
          className="bottom-bar-primary-btn"
          aria-label="Book on WhatsApp"
        >
          <MessageSquare size={18} />
          <span>{navText.whatsappChat || "Chat on WhatsApp"}</span>
        </a>
      </div>

      <style>{`
        /* ═══════════════════════════════════════════════════════
           MOBILE BOTTOM ACTION BAR (Strictly Mobile Only)
           Desktop = display: none !important (100% hidden)
           ═══════════════════════════════════════════════════════ */
        .mobile-sticky-bottom-bar {
          display: none;
        }

        @media (max-width: 768px) {
          .mobile-sticky-bottom-bar {
            display: block;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 99990;
            background: rgba(22, 11, 6, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border-top: 1.5px solid rgba(217, 119, 6, 0.35);
            padding: 0.55rem 0.85rem calc(0.55rem + env(safe-area-inset-bottom, 0px));
            box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.6);
            animation: slideUpBar 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          @keyframes slideUpBar {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }

          .mobile-bottom-bar-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.6rem;
            max-width: 480px;
            margin: 0 auto;
          }

          .bottom-bar-icon-btn {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2px;
            min-width: 52px;
            height: 46px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: #FAF4EB;
            font-size: 0.68rem;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.2s ease;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
          }

          .bottom-bar-icon-btn:active {
            transform: scale(0.94);
            background: rgba(217, 119, 6, 0.2);
            border-color: #F59E0B;
          }

          .bottom-bar-icon-btn .gold-sparkle {
            color: #F59E0B;
          }

          .bottom-bar-primary-btn {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            height: 46px;
            background: linear-gradient(135deg, #25D366 0%, #1da851 100%);
            color: #FFFFFF;
            font-size: 0.88rem;
            font-weight: 700;
            border-radius: 12px;
            text-decoration: none;
            box-shadow: 0 4px 16px rgba(37, 211, 102, 0.35);
            transition: transform 0.18s ease;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
            white-space: nowrap;
          }

          .bottom-bar-primary-btn:active {
            transform: scale(0.97);
            background: #1da851;
          }
        }
      `}</style>
    </div>
  );
}
