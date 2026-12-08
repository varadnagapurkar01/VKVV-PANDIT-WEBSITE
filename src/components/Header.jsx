import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, Sparkles, Calendar, MessageSquare, ChevronRight } from 'lucide-react';
import VKVVLogo from './VKVVLogo';
import { languages } from '../content';
import { useLanguage } from '../context/LanguageContext';
import { useSeason } from '../context/SeasonContext';
import { trackWhatsAppClick } from '../services/analytics';

const ritualsList = [
  { id: 'ganpati-abhishek', path: '/ritual/ganpati-abhishek', title: { en: 'Ganpati Abhishek', mr: 'गणपती अभिषेक', hi: 'गणपति अभिषेक' } },
  { id: 'rudra-abhishek', path: '/ritual/rudra-abhishek', title: { en: 'Rudra Abhishek Puja', mr: 'रुद्राभिषेक पूजा', hi: 'रुद्राभिषेक पूजा' } },
  { id: 'shanti-paat', path: '/ritual/shanti-paat', title: { en: 'Shanti Path', mr: 'शांती पाठ', hi: 'शांति पाठ' } },
  { id: 'ram-raksha', path: '/ritual/ram-raksha', title: { en: 'Ram Raksha Path', mr: 'रामरक्षा पाठ', hi: 'राम रक्षा पाठ' } },
  { id: 'vastu-shanti', path: '/ritual/vastu-shanti', title: { en: 'Vastu Shanti Puja', mr: 'वास्तुशांती पूजा', hi: 'वास्तु शांति पूजा' } },
  { id: 'satyanarayan', path: '/ritual/satyanarayan', title: { en: 'Satyanarayan Puja & Katha', mr: 'सत्यनारायण पूजा व कथा', hi: 'सत्यनारायण पूजा एवं कथा' } },
  { id: 'janmotsav', path: '/ritual/janmotsav', title: { en: 'Janmotsav / Birthday Puja', mr: 'जन्मोत्सव / वाढदिवस पूजा', hi: 'जन्मोत्सव पूजा' } },
  { id: 'ram-stotra', path: '/ritual/ram-stotra', title: { en: 'Shri Ram Stotra Paat', mr: 'श्री राम स्तोत्र पाठ', hi: 'श्री राम स्तोत्र पाठ' } },
  { id: 'hanuman-paat', path: '/ritual/hanuman-paat', title: { en: 'Hanuman Paat', mr: 'हनुमान पाठ', hi: 'हनुमान पाठ' } },
  { id: 'prdnya-vivardhan', path: '/ritual/prdnya-vivardhan', title: { en: 'Prdnya Vivardhan Stotram', mr: 'प्रज्ञा विवर्धन स्तोत्र', hi: 'प्रज्ञा विवर्धन स्तोत्र' } },
  { id: 'shraddha', path: '/ritual/shraddha', title: { en: 'Shraddha Ritual', mr: 'श्राद्ध विधी', hi: 'श्राद्ध विधि' } },
  { id: 'pitru-tarpan', path: '/ritual/pitru-tarpan', title: { en: 'Pitru Tarpan', mr: 'पितृतर्पण', hi: 'पितृ तर्पण' } },
  { id: 'diwali', path: '/diwali', title: { en: 'Diwali Lakshmi Puja', mr: 'दिवाळी लक्ष्मी पूजा', hi: 'दिवाली लक्ष्मी पूजा' } }
];

export default function Header({ onOpenGuide, onOpenAdmin }) {
  const { language, setLanguage, content } = useLanguage();
  const { season, offer, isOfferActive } = useSeason();
  const lang = language === 'hi' || language === 'mr' ? language : 'en';
  const [isOpen, setIsOpen] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const location = useLocation();

  const navText = content?.common?.nav || {};

  const activeStyle = ({ isActive }) => 
    isActive ? "nav-link active" : "nav-link";

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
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

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const drawerRef = useRef(null);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const closeDrawer = () => {
    setIsOpen(false);
  };

  const handleOverlayPointerDown = (e) => {
    // Only close if target is strictly outside the drawer container
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      setIsOpen(false);
    }
  };

  const handleWhatsAppMenuClick = () => {
    const waUrl = "https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit.%20I%20would%20like%20to%20consult%20about%20booking%20a%20sacred%20ritual%20with%20live%20video%20guidance.";
    trackWhatsAppClick({
      link_url: waUrl,
      link_text: "Mobile Drawer WhatsApp",
      button_location: "mobile_drawer",
      transport_type: "beacon"
    });
    setIsOpen(false);
    window.open(waUrl, "_blank");
  };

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
            <NavLink to="/" className={activeStyle} end>{navText.home || "Home"}</NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isOfferActive
                  ? isActive
                    ? "nav-link nav-offer-pill active"
                    : "nav-link nav-offer-pill"
                  : activeStyle({ isActive })
              }
            >
              {isOfferActive ? (
                <>
                  <span>🏷️</span>
                  <span>{offer.navLabel[lang] || navText.currentOffer || "60% OFF Offer"}</span>
                </>
              ) : (
                <span>Pricing</span>
              )}
            </NavLink>
            {season.isFestival && season.spotlightRoute && season.spotlightRoute !== '/pricing' && (
              <NavLink to={season.spotlightRoute} className={activeStyle}>
                <span>{season.emoji} {season.id === 'ganpati' ? (navText.ganeshFestival || 'Ganpati Puja') : season.id === 'navratri' ? (navText.navratriFestival || 'Navratri Puja') : season.id === 'diwali' ? (navText.diwaliPuja || 'Diwali Puja') : 'Festival Puja'}</span>
              </NavLink>
            )}
            <NavLink to="/annual-seva" className={activeStyle} style={{ position: 'relative' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                <Sparkles size={12} style={{ color: '#F59E0B' }} />
                {navText.annualSeva || "Annual Vedic Seva"}
              </span>
            </NavLink>
            <NavLink to="/birthday" className={activeStyle}>
              {navText.birthday || "Birthday Puja"}
            </NavLink>
            <NavLink to="/how-it-works" className={activeStyle}>How It Works</NavLink>
            <NavLink to="/about" className={activeStyle}>{navText.ourTradition || "Tradition"}</NavLink>
            <NavLink to="/catalog" className={activeStyle}>{navText.milestones || "Rituals"}</NavLink>
            <NavLink to="/contact" className={activeStyle}>{navText.speakPandit || "Contact"}</NavLink>
          </nav>

          {/* Right Corner: Harmonized Actions & Book Ritual CTA */}
          <div className="header-actions">
            
            {/* AI Assistant Pill */}
            <button 
              onClick={onOpenGuide}
              className="header-ai-btn"
              aria-label="Open VKVV AI Guide"
            >
              <Sparkles size={14} className="sparkle-gold" />
              <span>{navText.askAI || "VKVV AI"}</span>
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
              <span>{navText.bookRitual || "Book Ritual"}</span>
            </a>

            {/* Mobile Menu Toggle with Visible "Menu" Label */}
            <button 
              className="mobile-menu-toggle" 
              onClick={() => setIsOpen(!isOpen)} 
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
              <span className="menu-btn-label">{isOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        <style>{`
          .site-header {
            background: rgba(22, 11, 6, 0.88);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            color: #FAF4EB;
            position: sticky;
            top: 0;
            z-index: 99999;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.25);
            border-bottom: 1px solid rgba(217, 119, 6, 0.2);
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
            gap: 1.3rem;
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
          .nav-offer-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            padding: 0.35rem 0.85rem !important;
            border-radius: 50px;
            background: linear-gradient(135deg, rgba(220, 38, 38, 0.28) 0%, rgba(217, 119, 6, 0.25) 100%);
            border: 1px solid rgba(245, 158, 11, 0.55);
            color: #FDE68A !important;
            font-weight: 800;
            font-size: 0.84rem;
          }
          .nav-offer-pill::after {
            display: none;
          }
          .nav-offer-pill:hover,
          .nav-offer-pill.active {
            background: linear-gradient(135deg, #DC2626 0%, #D97706 100%);
            color: #FFFDF5 !important;
            border-color: #FDE68A;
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

          /* Mobile Menu Toggle with "Menu" label */
          .mobile-menu-toggle {
            display: none;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(212, 175, 55, 0.35);
            color: #FAF4EB;
            cursor: pointer;
            padding: 0.4rem 0.75rem;
            border-radius: 20px;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.02em;
            min-height: 38px;
            transition: all 0.2s ease;
          }
          .mobile-menu-toggle:hover {
            background: rgba(212, 175, 55, 0.2);
            border-color: #F59E0B;
            color: #FFFDF5;
          }
          .menu-btn-label {
            display: inline-block;
            font-size: 0.82rem;
            font-weight: 700;
          }

          /* Responsive Breakpoints */
          @media (max-width: 1240px) {
            .desktop-nav {
              gap: 1rem;
            }
            .nav-link {
              font-size: 0.85rem;
            }
          }

          @media (max-width: 1060px) {
            .desktop-nav {
              display: none;
            }
            .mobile-menu-toggle {
              display: flex;
            }
          }

          @media (max-width: 540px) {
            .header-ai-btn {
              display: none;
            }
            .header-book-cta {
              display: none;
            }
          }

          @media (max-width: 460px) {
            .lang-selector-btn span {
              display: none;
            }
            .lang-selector-btn {
              padding: 0 0.55rem;
              min-width: 36px;
              justify-content: center;
            }
          }
          
          /* ═══════════════════════════════════════════════════
             REDESIGNED MOBILE NAVIGATION DRAWER
             Z-INDEX: 1000000 (ABOVE ALL FIXED HEADERS & BARS)
             ═══════════════════════════════════════════════════ */
          .mobile-nav-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(10, 4, 2, 0.85);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            z-index: 1000000;
            display: flex;
            justify-content: flex-end;
            animation: fadeInOverlay 0.25s ease-out;
            pointer-events: auto;
            touch-action: pan-y;
          }
          @keyframes fadeInOverlay {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          .mobile-nav-drawer {
            background: #180C07;
            width: 340px;
            max-width: 88vw;
            height: 100%;
            height: 100dvh;
            border-left: 1.5px solid rgba(212, 175, 55, 0.35);
            box-shadow: -15px 0 50px rgba(0, 0, 0, 0.85);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            animation: slideDrawerRight 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
            pointer-events: auto;
            position: relative;
            z-index: 1000001;
          }
          @keyframes slideDrawerRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }

          .mobile-drawer-header {
            flex-shrink: 0;
            padding: 1.15rem 1.25rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: linear-gradient(135deg, #240E07 0%, #170A05 100%);
            border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          }

          .mobile-drawer-close-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.16);
            color: #FFFDF5;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .mobile-drawer-close-btn:hover {
            background: rgba(255, 255, 255, 0.18);
            transform: scale(1.05);
          }

          .mobile-drawer-scrollable {
            flex: 1;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            padding: 1rem 1.15rem 2rem;
            display: flex;
            flex-direction: column;
            gap: 1.35rem;
          }

          .mobile-drawer-section {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
          }

          .drawer-section-title {
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #D4AF37;
            padding: 0 0.5rem;
            margin-bottom: 0.35rem;
            display: flex;
            align-items: center;
            gap: 0.35rem;
          }

          .drawer-link {
            min-height: 48px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0.65rem 0.85rem;
            border-radius: 12px;
            font-size: 0.94rem;
            font-weight: 600;
            color: rgba(255, 253, 245, 0.9);
            text-decoration: none;
            background: transparent;
            border: 1px solid transparent;
            transition: all 0.15s ease;
            touch-action: manipulation;
            cursor: pointer;
            pointer-events: auto;
            -webkit-tap-highlight-color: rgba(212, 175, 55, 0.2);
          }
          .drawer-link:hover {
            background: rgba(255, 255, 255, 0.06);
            color: #FFFDF5;
          }
          .drawer-link.active {
            background: rgba(212, 175, 55, 0.15);
            border: 1px solid rgba(212, 175, 55, 0.4);
            color: #F59E0B;
            font-weight: 700;
          }
          .drawer-link-inner {
            display: flex;
            align-items: center;
            gap: 0.55rem;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          /* Language Selector Switcher in Drawer */
          .drawer-lang-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.45rem;
            background: rgba(255, 255, 255, 0.04);
            padding: 0.45rem;
            border-radius: 14px;
            border: 1px solid rgba(212, 175, 55, 0.2);
          }
          .drawer-lang-btn {
            min-height: 44px;
            border-radius: 10px;
            font-size: 0.85rem;
            font-weight: 700;
            border: 1px solid transparent;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
          }
          .drawer-lang-btn.active {
            background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
            color: #170A05;
            box-shadow: 0 4px 12px rgba(217, 119, 6, 0.4);
          }
          .drawer-lang-btn.inactive {
            background: transparent;
            color: rgba(255, 255, 255, 0.75);
          }
          .drawer-lang-btn.inactive:hover {
            background: rgba(255, 255, 255, 0.08);
            color: #FFFDF5;
          }

          /* Bottom Fixed Action Block */
          .mobile-drawer-bottom-cta {
            flex-shrink: 0;
            padding: 1rem 1.15rem calc(1rem + env(safe-area-inset-bottom, 0px));
            background: linear-gradient(180deg, rgba(24, 12, 7, 0.8) 0%, #160A05 100%);
            border-top: 1px solid rgba(212, 175, 55, 0.25);
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
          }

          .drawer-whatsapp-btn {
            min-height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.6rem;
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
            color: #FFFFFF;
            font-size: 0.95rem;
            font-weight: 700;
            border-radius: 14px;
            text-decoration: none;
            border: none;
            cursor: pointer;
            box-shadow: 0 4px 18px rgba(37, 211, 102, 0.35);
            transition: transform 0.2s ease;
            width: 100%;
          }
          .drawer-whatsapp-btn:hover {
            transform: translateY(-1px);
          }

          .drawer-ai-btn {
            min-height: 44px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            background: rgba(212, 175, 55, 0.12);
            border: 1px solid rgba(212, 175, 55, 0.35);
            color: #F59E0B;
            font-size: 0.88rem;
            font-weight: 700;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s ease;
            width: 100%;
          }
          .drawer-ai-btn:hover {
            background: rgba(212, 175, 55, 0.22);
            color: #FFFDF5;
          }
        `}</style>
      </header>
      
      {/* ════════════════════════════════════════════════════════════════
          FULL-HEIGHT SLIDE-IN MOBILE NAVIGATION DRAWER
          Z-INDEX: 1000000 (INTERACTION GUARANTEED OVER ALL FIXED BARS)
          ════════════════════════════════════════════════════════════════ */}
      {isOpen && (
        <div 
          className="mobile-nav-overlay" 
          onPointerDown={handleOverlayPointerDown}
          onClick={handleOverlayPointerDown}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu Drawer"
        >
          <div 
            className="mobile-nav-drawer" 
            ref={drawerRef}
          >
            
            {/* Drawer Header with Sacred Brand and Close Button */}
            <div className="mobile-drawer-header">
              <Link to="/" onClick={() => setIsOpen(false)} style={{ textDecoration: 'none' }}>
                <VKVVLogo className="h-8" showText={true} />
              </Link>
              <button 
                onClick={() => setIsOpen(false)} 
                className="mobile-drawer-close-btn"
                aria-label="Close navigation drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content Container */}
            <div className="mobile-drawer-scrollable">

              {/* 1. Language Switcher (EN / हिं / मर) */}
              <div className="mobile-drawer-section">
                <span className="drawer-section-title">
                  <Globe size={13} />
                  <span>Language / भाषा</span>
                </span>
                <div className="drawer-lang-grid">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      disabled={!lang.active}
                      onClick={() => {
                        if (lang.active) {
                          setLanguage(lang.code);
                        }
                      }}
                      className={`drawer-lang-btn ${language === lang.code ? 'active' : 'inactive'}`}
                      aria-label={`Switch language to ${lang.label}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Main High-Priority Pages */}
              <div className="mobile-drawer-section">
                <span className="drawer-section-title">Main Pages</span>
                <NavLink 
                  to="/" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)} 
                  end
                >
                  <div className="drawer-link-inner">
                    <span>🏠</span>
                    <span>{navText.home || "Home"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>

                <NavLink 
                  to="/pricing" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                  style={isOfferActive ? { background: 'linear-gradient(135deg, rgba(220,38,38,0.2) 0%, rgba(217,119,6,0.18) 100%)', border: '1px solid rgba(245,158,11,0.45)' } : undefined}
                >
                  <div className="drawer-link-inner">
                    <span>{isOfferActive ? '🏷️' : '💰'}</span>
                    <span style={isOfferActive ? { color: '#FDE68A', fontWeight: 700 } : undefined}>
                      {isOfferActive ? (offer.navLabel[lang] || "60% OFF Offer & Pricing") : "Transparent Pricing"}
                    </span>
                  </div>
                  <ChevronRight size={16} opacity={0.75} />
                </NavLink>

                {season.isFestival && season.spotlightRoute && season.spotlightRoute !== '/pricing' && (
                  <NavLink 
                    to={season.spotlightRoute} 
                    className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="drawer-link-inner">
                      <span>{season.emoji}</span>
                      <span>{season.label[lang]}</span>
                    </div>
                    <ChevronRight size={16} opacity={0.6} />
                  </NavLink>
                )}

                <NavLink 
                  to="/how-it-works" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <span>✨</span>
                    <span>How It Works</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>
              </div>

              {/* 3. Sacred Rituals (Individually Listed) */}
              <div className="mobile-drawer-section">
                <span className="drawer-section-title">Sacred Vedic Rituals</span>
                
                {ritualsList.map((r) => {
                  const title = r.title[language] || r.title.en;
                  return (
                    <NavLink
                      key={r.id}
                      to={r.path}
                      className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="drawer-link-inner">
                        <span style={{ color: '#D4AF37', fontSize: '0.8rem' }}>•</span>
                        <span>{title}</span>
                      </div>
                      <ChevronRight size={15} opacity={0.4} />
                    </NavLink>
                  );
                })}

                <NavLink 
                  to="/catalog" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                  style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px dashed rgba(212, 175, 55, 0.35)', marginTop: '0.25rem' }}
                >
                  <div className="drawer-link-inner">
                    <span>📜</span>
                    <span style={{ color: '#FCD34D' }}>{navText.milestones || "View All Rituals Catalog"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.7} />
                </NavLink>
              </div>

              {/* 4. Devotional Offerings & Heritage */}
              <div className="mobile-drawer-section">
                <span className="drawer-section-title">Offerings & Heritage</span>
                
                <NavLink 
                  to="/annual-seva" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <Sparkles size={16} style={{ color: '#F59E0B' }} />
                    <span>{navText.annualSeva || "Annual Vedic Seva"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>

                <NavLink 
                  to="/birthday" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <span>🎂</span>
                    <span>{navText.birthday || "Birthday Puja"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>

                <NavLink 
                  to="/samagri" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <span>🌿</span>
                    <span>{navText.samagri || "Pooja Samagri"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>

                <NavLink 
                  to="/about" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <span>🛕</span>
                    <span>{navText.ourTradition || "Our Vedic Tradition"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>

                <NavLink 
                  to="/contact" 
                  className={({ isActive }) => `drawer-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <div className="drawer-link-inner">
                    <span>📞</span>
                    <span>{navText.speakPandit || "Contact & Consultation"}</span>
                  </div>
                  <ChevronRight size={16} opacity={0.6} />
                </NavLink>
              </div>

            </div>

            {/* Bottom Fixed Action Block: Prominent WhatsApp CTA & VKVV AI */}
            <div className="mobile-drawer-bottom-cta">
              <button 
                onClick={handleWhatsAppMenuClick}
                className="drawer-whatsapp-btn"
                aria-label="Chat with VKVV Pandit on WhatsApp"
              >
                <MessageSquare size={18} />
                <span>Chat on WhatsApp (+91 8600671512)</span>
              </button>

              <button 
                onClick={() => { setIsOpen(false); onOpenGuide(); }}
                className="drawer-ai-btn"
                aria-label="Open VKVV AI Assistant"
              >
                <Sparkles size={16} />
                <span>Ask VKVV AI (Pandit Mitra)</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
