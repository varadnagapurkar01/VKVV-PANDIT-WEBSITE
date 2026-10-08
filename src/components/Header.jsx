import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Sparkles, Calendar } from 'lucide-react';
import VKVVLogo from './VKVVLogo';
import { languages } from '../content';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ onOpenGuide, onOpenAdmin }) {
  const { language, setLanguage, content } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const navText = content.common.nav;

  const activeStyle = ({ isActive }) => 
    isActive ? "nav-link active" : "nav-link";

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Prevent mobile browser overscroll bounce
      document.documentElement.style.overscrollBehavior = 'none';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Main Luxury Glassmorphic Navigation */}
      <header className="site-header">
        <div className="container header-container">
          
          {/* Left: VKVV Sacred Brand Logo */}
          <Link to="/" className="logo-container" onClick={() => setIsOpen(false)}>
            <VKVVLogo className="h-10" showText={true} />
          </Link>

          {/* Center: Desktop Navigation Links with Balanced Gaps */}
          <nav className="desktop-nav">
            <NavLink to="/" className={activeStyle} end>{navText.home}</NavLink>
            <NavLink to="/navratri" className={activeStyle}>{navText.navratriFestival || navText.ganeshFestival}</NavLink>
            <NavLink to="/annual-seva" className={activeStyle} style={{ position: 'relative' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                <Sparkles size={12} style={{ color: '#F59E0B' }} />
                {navText.annualSeva || "Annual Vedic Seva"}
              </span>
            </NavLink>
            <NavLink to="/birthday" className={activeStyle}>
              {navText.birthday || "Birthday Puja"}
            </NavLink>
            <NavLink to="/about" className={activeStyle}>{navText.ourTradition}</NavLink>
            <NavLink to="/samagri" className={activeStyle}>{navText.samagri}</NavLink>
            <NavLink to="/catalog" className={activeStyle}>{navText.milestones}</NavLink>
            <NavLink to="/contact" className={activeStyle}>{navText.speakPandit}</NavLink>
          </nav>

          {/* Right Corner: Harmonized Actions & Book Ritual CTA */}
          <div className="header-actions">
            
            {/* AI Assistant Pill */}
            <button 
              onClick={onOpenGuide}
              className="header-ai-btn"
              aria-label="Open Vedic Assistant"
            >
              <Sparkles size={14} className="sparkle-gold" />
              <span>{navText.askAI}</span>
            </button>

            {/* Language Selector Dropdown */}
            <div className="lang-selector-wrapper">
              <button 
                className="lang-selector-btn"
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                aria-label="Select Language"
              >
                <Globe size={14} />
                <span>{languages.find(l => l.code === language)?.label || "English"}</span>
                <ChevronDown size={13} className={showLangDropdown ? "rotate-180" : ""} />
              </button>

              {showLangDropdown && (
                <div className="lang-dropdown">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className={`lang-option ${lang.code === language ? 'selected' : ''} ${!lang.active ? 'disabled' : ''}`}
                      disabled={!lang.active}
                      onClick={() => {
                        if (lang.active) {
                          setLanguage(lang.code);
                          setShowLangDropdown(false);
                        }
                      }}
                    >
                      <span>{lang.label}</span>
                      {!lang.active && <span className="lang-badge">{lang.badge}</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Book Ritual CTA Button in Right Corner */}
            <a 
              href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20perform%20a%20sacred%20Vedic%20ritual%20with%20proper%20guidance.%20Please%20share%20the%20details." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="header-book-cta"
            >
              <Calendar size={14} />
              <span>{navText.bookRitual}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>


        <style>{`
          .site-header {
            background: rgba(22, 11, 6, 0.85);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            color: #FAF4EB;
            position: sticky;
            top: 0;
            z-index: 99999;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.25);
            border-bottom: 1px solid rgba(217, 119, 6, 0.15);
            transition: all 0.4s ease;
          }
          .header-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 78px;
            gap: 1.5rem;
            max-width: 1440px;
          }
          
          /* Logo */
          .logo-container {
            display: flex;
            align-items: center;
            flex-shrink: 0;
            text-decoration: none;
          }
          
          /* Desktop Nav */
          .desktop-nav {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin: 0;
          }
          .nav-link {
            font-weight: 500;
            color: rgba(255, 253, 245, 0.82);
            font-size: 0.91rem;
            padding: 0.5rem 0.15rem;
            position: relative;
            text-decoration: none;
            white-space: nowrap;
            transition: color 0.2s ease;
          }
          .nav-link:hover {
            color: #FFFDF5;
          }
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, #F59E0B, #D97706);
            border-radius: 2px;
            transition: width 0.25s ease-in-out;
          }
          .nav-link:hover::after, .nav-link.active::after {
            width: 100%;
          }
          .nav-link.active {
            color: #F59E0B;
            font-weight: 700;
          }

          /* Header Actions Suite */
          .header-actions {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            flex-shrink: 0;
          }

          /* AI Pill Button */
          .header-ai-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            height: 38px;
            padding: 0 0.95rem;
            border-radius: 50px;
            background: rgba(217, 119, 6, 0.12);
            border: 1px solid rgba(217, 119, 6, 0.35);
            color: #F59E0B;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            backdrop-filter: blur(8px);
            transition: all 0.2s ease;
            white-space: nowrap;
          }
          .header-ai-btn:hover {
            background: rgba(217, 119, 6, 0.22);
            border-color: #F59E0B;
            color: #FEF3C7;
            transform: translateY(-1px);
          }
          .sparkle-gold {
            color: #F59E0B;
          }

          /* Language Selector */
          .lang-selector-wrapper {
            position: relative;
          }
          .lang-selector-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            height: 38px;
            padding: 0 0.85rem;
            border-radius: 50px;
            background: rgba(255, 255, 255, 0.07);
            border: 1px solid rgba(255, 255, 255, 0.16);
            color: #FFFDF5;
            font-size: 0.82rem;
            font-weight: 500;
            cursor: pointer;
            backdrop-filter: blur(8px);
            transition: all 0.2s ease;
            white-space: nowrap;
          }
          .lang-selector-btn:hover {
            background: rgba(255, 255, 255, 0.14);
            border-color: rgba(217, 119, 6, 0.4);
          }
          .rotate-180 {
            transform: rotate(180deg);
          }
          .lang-dropdown {
            position: absolute;
            top: calc(100% + 8px);
            right: 0;
            background: #1C0F08;
            border: 1px solid rgba(217, 119, 6, 0.35);
            border-radius: 14px;
            min-width: 170px;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.7);
            display: flex;
            flex-direction: column;
            padding: 0.45rem;
            overflow: hidden;
            z-index: 1000;
          }
          .lang-option {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.6rem 0.85rem;
            font-size: 0.84rem;
            color: rgba(255, 255, 255, 0.8);
            border-radius: 8px;
            border: none;
            background: transparent;
            text-align: left;
            width: 100%;
            cursor: pointer;
            transition: background 0.15s ease;
          }
          .lang-option:hover:not(.disabled) {
            background: rgba(217, 119, 6, 0.18);
            color: #FFFDF5;
          }
          .lang-option.selected {
            color: #F59E0B;
            font-weight: 700;
          }
          .lang-option.disabled {
            opacity: 0.4;
            cursor: not-allowed;
          }
          .lang-badge {
            font-size: 0.68rem;
            background: rgba(255, 255, 255, 0.1);
            color: rgba(255, 255, 255, 0.6);
            padding: 0.1rem 0.35rem;
            border-radius: 4px;
          }

          /* Book Ritual CTA (Right Corner) */
          .header-book-cta {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.45rem;
            height: 38px;
            padding: 0 1.2rem;
            border-radius: 50px;
            background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
            color: #180D07;
            font-size: 0.84rem;
            font-weight: 700;
            text-decoration: none;
            box-shadow: 0 4px 14px rgba(217, 119, 6, 0.35);
            white-space: nowrap;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .header-book-cta:hover {
            transform: translateY(-1.5px);
            box-shadow: 0 7px 20px rgba(245, 158, 11, 0.45);
            color: #0E0704;
          }

          /* Mobile Menu Toggle */
          .mobile-menu-toggle {
            display: none;
            background: transparent;
            border: none;
            color: #FAF4EB;
            cursor: pointer;
            padding: 0.4rem;
            border-radius: 8px;
          }

          /* Responsive Breakpoints */
          @media (max-width: 1240px) {
            .desktop-nav {
              gap: 1.1rem;
            }
            .nav-link {
              font-size: 0.86rem;
            }
            .header-container {
              gap: 1rem;
            }
          }

          @media (max-width: 1060px) {
            .desktop-nav {
              display: none;
            }
            .mobile-menu-toggle {
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }

          @media (max-width: 540px) {
            .header-ai-btn {
              display: none;
            }
            .header-book-cta {
              padding: 0 0.85rem;
              font-size: 0.78rem;
            }
          }

          /* ── Small phone: give the hamburger room to breathe ── */
          /* Hides CTA text, collapses lang selector to icon-only */
          @media (max-width: 460px) {
            .header-book-cta {
              display: none;
            }
            .lang-selector-btn span {
              display: none;
            }
            .lang-selector-btn {
              padding: 0 0.55rem;
              min-width: 36px;
              justify-content: center;
            }
          }
          
          .mobile-nav-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 5, 3, 0.85);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            z-index: 9999;
            display: flex;
            justify-content: flex-end;
          }
          .mobile-nav {
            background: #180D07;
            width: 300px;
            height: 100%;
            border-left: 1.5px solid rgba(217, 119, 6, 0.35);
            box-shadow: -10px 0 40px rgba(0, 0, 0, 0.8);
            padding: 2rem 1.6rem;
            display: flex;
            flex-direction: column;
            gap: 1.1rem;
            overflow-y: auto;
            animation: slideNavFromRight 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          @keyframes slideNavFromRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
          .mobile-nav .nav-link {
            font-size: 1.05rem;
            padding: 0.65rem 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            color: #FAF4EB;
            word-break: break-word;
            white-space: normal;
            line-height: 1.4;
          }
          .mobile-nav .nav-link.active {
            color: #F59E0B;
            font-weight: 700;
          }
          /* Ensure buttons in mobile nav handle long Marathi text */
          .mobile-nav .btn {
            white-space: normal;
            word-break: break-word;
            text-align: center;
            line-height: 1.4;
            height: auto;
            min-height: 44px;
          }
        `}</style>
      </header>
      
      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="mobile-nav-overlay animate-fade" onClick={() => setIsOpen(false)}>
          <div className="mobile-nav animate-slide" onClick={(e) => e.stopPropagation()}>
            
            {/* Drawer Header with Close Button */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ color: '#D4AF37', fontWeight: 'bold', fontSize: '1.1rem', fontFamily: 'var(--font-heading)' }}>VKVV Pandits</span>
              <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFFDF5', borderRadius: '50%', padding: '0.4rem', display: 'flex', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            {/* Language Selector Pills inside Mobile Drawer */}
            <div style={{ marginTop: '0.5rem', padding: '0.75rem 0', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', color: '#D4AF37', fontWeight: 700, letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>Language / भाषा</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    disabled={!lang.active}
                    onClick={() => {
                      if (lang.active) {
                        setLanguage(lang.code);
                        setIsOpen(false);
                      }
                    }}
                    style={{
                      padding: '0.55rem 0.2rem',
                      borderRadius: '8px',
                      background: language === lang.code ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' : 'rgba(255,255,255,0.06)',
                      color: language === lang.code ? '#180D07' : '#FAF4EB',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      border: language === lang.code ? 'none' : '1px solid rgba(255,255,255,0.12)',
                      textAlign: 'center',
                      opacity: lang.active ? 1 : 0.4
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <NavLink to="/" className={activeStyle} onClick={() => setIsOpen(false)} end>{navText.home}</NavLink>
            <NavLink to="/navratri" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.navratriFestival || navText.ganeshFestival}</NavLink>
            <NavLink to="/annual-seva" className={activeStyle} onClick={() => setIsOpen(false)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} style={{ color: '#F59E0B' }} />
                {navText.annualSeva || "Annual Vedic Seva"}
              </span>
            </NavLink>
            <NavLink to="/birthday" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.birthday || "Birthday Puja"}</NavLink>
            <NavLink to="/about" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.ourTradition}</NavLink>
            <NavLink to="/samagri" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.samagri}</NavLink>
            <NavLink to="/catalog" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.milestones}</NavLink>
            <NavLink to="/contact" className={activeStyle} onClick={() => setIsOpen(false)}>{navText.speakPandit}</NavLink>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.85rem' }}>
              <button 
                onClick={() => { setIsOpen(false); onOpenGuide(); }}
                className="btn btn-gold"
                style={{ width: '100%', justifyContent: 'center', minHeight: '46px' }}
              >
                <Sparkles size={16} />
                <span>{navText.askAI}</span>
              </button>

              <a 
                href="https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20speak%20with%20a%20family%20pandit%20about%20our%20upcoming%20ritual." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp"
                onClick={() => setIsOpen(false)}
                style={{ width: '100%', justifyContent: 'center', minHeight: '46px' }}
              >
                <span>{navText.whatsappChat}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
