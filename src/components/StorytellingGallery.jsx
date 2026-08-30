import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Sparkles, 
  CheckCircle2, 
  Eye, 
  ShieldCheck, 
  SlidersHorizontal 
} from 'lucide-react';
import { photoCategories, allPhotoAssets } from '../assets/photoCatalog';
import { useLanguage } from '../context/LanguageContext';

export default function StorytellingGallery() {
  const { content } = useLanguage();
  const gl = content.gallery || {};
  const categoriesMap = gl.categories || {};
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const [isHoveredId, setIsHoveredId] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Filtered photos based on active category
  const filteredPhotos = selectedCategory === 'all'
    ? allPhotoAssets
    : allPhotoAssets.filter(item => item.category === selectedCategory);

  const activePhoto = activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] : null;

  // Keyboard navigation for Lightbox
  const handleKeyDown = useCallback((e) => {
    if (activePhotoIndex === null) return;
    if (e.key === 'Escape') {
      setActivePhotoIndex(null);
    } else if (e.key === 'ArrowRight') {
      setActivePhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
    } else if (e.key === 'ArrowLeft') {
      setActivePhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  }, [activePhotoIndex, filteredPhotos.length]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    if (activePhotoIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyDown, activePhotoIndex]);

  // Touch handlers for mobile swipe in lightbox
  const minSwipeDistance = 50;
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      setActivePhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
    }
    if (isRightSwipe) {
      setActivePhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  };

  return (
    <section className="catalog-archive-section">
      {/* ── AMBIENT SPIRITUAL BACKGROUND ─────────────────────── */}
      <div className="ambient-glow ambient-glow-top" />
      <div className="ambient-glow ambient-glow-bottom" />

      <div className="catalog-container">
        {/* ── CURATED CATEGORY NAVIGATOR ──────────────────────── */}
        <div className="category-nav-wrapper">
          <div className="category-pill-track">
            {photoCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all' 
                ? allPhotoAssets.length 
                : allPhotoAssets.filter(p => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`category-pill-btn ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="category-pill-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="category-pill-text">{categoriesMap[cat.id] || cat.label}</span>
                  <span className="category-pill-badge">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── VISUAL STORYTELLING MASONRY FEED ────────────────── */}
        <motion.div 
          layout
          className="storytelling-masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((item, index) => {
              const isFeatured = item.featured && index % 5 === 0;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 35, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.16, 1, 0.3, 1],
                    delay: (index % 6) * 0.04 
                  }}
                  className={`masonry-item-card ${isFeatured ? 'featured-story' : ''}`}
                  onClick={() => setActivePhotoIndex(index)}
                  onMouseEnter={() => setIsHoveredId(item.id)}
                  onMouseLeave={() => setIsHoveredId(null)}
                >
                  <div className="story-frame-inner">
                    {/* Native Uncropped Image */}
                    <div className="image-natural-wrapper">
                      <img
                        src={item.src}
                        alt={item.title || 'Vedic Tradition Memory'}
                        loading="lazy"
                        className="natural-story-image"
                      />
                      
                      {/* Subtle Ambient Vignette & Quick Action Overlay */}
                      <div className="story-hover-overlay">
                        <div className="overlay-top-tags">
                          <span className="spiritual-tag-pill">
                            <Sparkles size={12} className="gold-icon" />
                            {item.location || 'Authentic Vidhi'}
                          </span>
                        </div>
                        <div className="overlay-bottom-content">
                          <h4 className="story-image-title">{item.title}</h4>
                          <div className="view-action-pill">
                            <Eye size={14} />
                            <span>View Moment</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── FULLSCREEN LUXURY LIGHTBOX (APPLE PHOTOS STYLE) ──── */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="luxury-lightbox-backdrop"
            onClick={() => setActivePhotoIndex(null)}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Top Toolbar */}
            <div className="lightbox-topbar" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-counter">
                <span className="counter-current">{activePhotoIndex + 1}</span>
                <span className="counter-divider">/</span>
                <span className="counter-total">{filteredPhotos.length}</span>
              </div>

              <div className="lightbox-title-top">
                <span className="active-tag">{activePhoto.location || 'Vedic Heritage'}</span>
                <h3>{activePhoto.title}</h3>
              </div>

              <button 
                onClick={() => setActivePhotoIndex(null)}
                className="lightbox-close-btn"
                aria-label="Close viewer"
              >
                <X size={22} />
              </button>
            </div>

            {/* Left/Right Desktop Navigation */}
            <button
              className="lightbox-nav-btn prev-btn"
              onClick={(e) => {
                e.stopPropagation();
                setActivePhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              className="lightbox-nav-btn next-btn"
              onClick={(e) => {
                e.stopPropagation();
                setActivePhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>

            {/* Main Center Image Stage */}
            <div 
              className="lightbox-image-stage"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="lightbox-image-container"
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    className="lightbox-actual-image"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Floating Info & Direct Inquiry Bar */}
            <div className="lightbox-bottom-card" onClick={(e) => e.stopPropagation()}>
              <div className="bottom-card-info">
                <div className="info-badge">
                  <ShieldCheck size={16} className="text-gold" />
                  <span>Verified Ritual Archive</span>
                </div>
                <h4 className="info-title">{activePhoto.title}</h4>
                <p className="info-desc">
                  Guided with strict Vedic precision, traditional pronunciation, and customized for modern families.
                </p>
              </div>

              <a
                href={`https://wa.me/918600671512?text=${encodeURIComponent(
                  `Namaste VKVV Pandit. I was viewing the ritual moment "${activePhoto.title}" in your gallery and would like to perform this ceremony with proper Vedic guidance for our family.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="lightbox-inquiry-btn"
              >
                <MessageSquare size={18} />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── STYLES ────────────────────────────────────────────── */}
      <style>{`
        .catalog-archive-section {
          position: relative;
          background: #110A06;
          color: #FAF4EB;
          min-height: 100vh;
          padding: 3rem 0 6rem;
          overflow: hidden;
        }

        .ambient-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(140px);
          pointer-events: none;
          z-index: 0;
          opacity: 0.4;
        }
        .ambient-glow-top {
          top: -100px;
          left: 15%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(217, 119, 6, 0.25) 0%, rgba(180, 83, 9, 0.05) 70%, transparent 100%);
        }
        .ambient-glow-bottom {
          bottom: 50px;
          right: 10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(180, 83, 9, 0.03) 70%, transparent 100%);
        }

        .catalog-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1.5rem;
          position: relative;
          z-index: 1;
        }

        /* Category Filter Navigation */
        .category-nav-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 2.5rem;
          position: sticky;
          top: 75px; /* Adjust for header */
          z-index: 20;
          padding: 0.5rem 0;
          background: linear-gradient(180deg, rgba(17,10,6,0.95) 0%, rgba(17,10,6,0) 100%);
          width: 100%;
        }
        @media (max-width: 640px) {
          .category-nav-wrapper {
            justify-content: center;
            padding: 0.5rem 1rem;
            width: 100%;
          }
          .category-pill-track {
            display: flex !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
            overflow: visible !important;
            border-radius: 16px !important;
            width: 100%;
          }
        }
        .category-pill-track {
          display: inline-flex;
          align-items: center;
          flex-wrap: nowrap;
          gap: 0.4rem;
          background: rgba(26, 14, 8, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: 0.45rem;
          border-radius: 9999px;
          border: 1px solid rgba(217, 119, 6, 0.25);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(254, 243, 199, 0.1);
          max-width: 100%;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .category-pill-track::-webkit-scrollbar {
          display: none;
        }

        .category-pill-btn {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.65rem 1.25rem;
          border-radius: 9999px;
          border: none;
          background: transparent;
          color: #D1C7BD;
          font-size: 0.92rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.25s ease;
          white-space: nowrap;
          outline: none;
          z-index: 1;
        }
        .category-pill-btn.active {
          color: #1A0E08;
          font-weight: 700;
        }
        .category-pill-btn:hover:not(.active) {
          color: #FEF3C7;
        }
        .category-pill-active-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          border-radius: 9999px;
          z-index: -1;
          box-shadow: 0 4px 16px rgba(217, 119, 6, 0.4);
        }
        .category-pill-text {
          position: relative;
          z-index: 2;
        }
        .category-pill-badge {
          font-size: 0.75rem;
          padding: 0.15rem 0.5rem;
          border-radius: 9999px;
          background: rgba(0, 0, 0, 0.2);
          color: currentColor;
          position: relative;
          z-index: 2;
        }
        .category-pill-btn.active .category-pill-badge {
          background: rgba(26, 14, 8, 0.25);
          color: #1A0E08;
        }

        /* Adaptive Masonry Grid */
        .storytelling-masonry-grid {
          columns: 3 360px;
          column-gap: 1.75rem;
          width: 100%;
        }
        @media (max-width: 1024px) {
          .storytelling-masonry-grid {
            columns: 2 300px;
            column-gap: 1.25rem;
          }
        }
        @media (max-width: 640px) {
          /* 1-Column Mobile Gallery - No Horizontal Scroll, No Tiny Cards */
          .storytelling-masonry-grid {
            columns: 1;
            column-gap: 0;
            display: block !important;
            width: 100%;
            padding: 0 1rem !important;
            margin: 0 !important;
            overflow-x: hidden !important; 
          }
          .masonry-item-card {
            break-inside: avoid !important;
            margin-bottom: 1.5rem !important;
            display: block !important;
            width: 100% !important;
            border-radius: 16px !important;
          }
        }

        .masonry-item-card {
          break-inside: avoid;
          margin-bottom: 1.75rem;
          cursor: pointer;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          background: #1C1009;
          border: 1px solid rgba(217, 119, 6, 0.18);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease, border-color 0.4s ease;
        }
        .masonry-item-card:hover {
          transform: translateY(-4px) scale(1.015);
          border-color: rgba(245, 158, 11, 0.55);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.6), 0 0 25px rgba(217, 119, 6, 0.2);
        }

        .story-frame-inner {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #140B07;
          display: flex;
          align-items: center;
          justifyContent: center;
        }

        .image-natural-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justifyContent: center;
        }

        /* 100% Uncropped Natural Aspect Display */
        .natural-story-image {
          width: 100%;
          height: auto !important;
          max-height: 60vh; /* Prevent extremely tall images from taking over the screen */
          display: block;
          object-fit: cover; /* Fill the netflix card beautifully */
          transition: filter 0.5s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .masonry-item-card:hover .natural-story-image {
          transform: scale(1.025);
          filter: brightness(1.04);
        }

        /* Hover Overlay */
        .story-hover-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(17, 10, 6, 0.35) 0%, rgba(17, 10, 6, 0.1) 40%, rgba(17, 10, 6, 0.88) 100%);
          display: flex;
          flex-direction: column;
          justifyContent: space-between;
          padding: 1.25rem;
          opacity: 0;
          transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .masonry-item-card:hover .story-hover-overlay {
          opacity: 1;
        }

        .overlay-top-tags {
          display: flex;
          justifyContent: flex-start;
        }
        .spiritual-tag-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(26, 14, 8, 0.85);
          border: 1px solid rgba(217, 119, 6, 0.4);
          color: #FEF3C7;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
          backdrop-filter: blur(10px);
        }
        .gold-icon {
          color: #F59E0B;
        }

        .overlay-bottom-content {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .story-image-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          color: #FFFDF5;
          font-size: 1.08rem;
          line-height: 1.35;
          margin: 0;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
        }
        @media (max-width: 640px) {
          .story-image-title {
            font-size: 0.85rem;
          }
          .view-action-pill {
            display: none !important; /* Hide view action pill on mobile to save space */
          }
          .story-hover-overlay {
            padding: 0.75rem !important;
            background: linear-gradient(180deg, rgba(17, 10, 6, 0.15) 0%, rgba(17, 10, 6, 0) 40%, rgba(17, 10, 6, 0.85) 100%) !important;
            opacity: 1 !important; /* Always show title subtly on mobile */
          }
          .overlay-top-tags {
            display: none !important; /* Hide top tags on mobile to keep it clean */
          }
        }
        .view-action-pill {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: #F59E0B;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 0.25rem 0.65rem;
          border-radius: 50px;
        }

        /* ── LIGHTBOX (APPLE PHOTOS STYLE) ───────────────────── */
        .luxury-lightbox-backdrop {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(10, 6, 3, 0.94);
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justifyContent: space-between;
          padding: 1.25rem 1.5rem;
        }

        .lightbox-topbar {
          width: 100%;
          max-width: 1400px;
          display: flex;
          align-items: center;
          justifyContent: space-between;
          padding: 0.5rem 0;
          z-index: 10;
        }
        .lightbox-counter {
          font-size: 0.95rem;
          font-weight: 600;
          color: #D1C7BD;
          background: rgba(255, 255, 255, 0.08);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
        .counter-current {
          color: #F59E0B;
        }
        .counter-divider {
          margin: 0 0.3rem;
          opacity: 0.5;
        }

        .lightbox-title-top {
          text-align: center;
          max-width: 600px;
        }
        .lightbox-title-top .active-tag {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #F59E0B;
          font-weight: 600;
        }
        .lightbox-title-top h3 {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: 1.25rem;
          color: #FFFDF5;
          margin: 0.2rem 0 0;
        }

        .lightbox-close-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.18);
          color: #FFFDF5;
          display: flex;
          align-items: center;
          justifyContent: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .lightbox-close-btn:hover {
          background: rgba(245, 158, 11, 0.9);
          color: #1A0E08;
          transform: scale(1.08);
        }

        /* Nav Buttons */
        .lightbox-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: rgba(26, 14, 8, 0.7);
          border: 1px solid rgba(217, 119, 6, 0.35);
          color: #FEF3C7;
          display: flex;
          align-items: center;
          justifyContent: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.25s ease;
          backdrop-filter: blur(12px);
        }
        .prev-btn {
          left: 2rem;
        }
        .next-btn {
          right: 2rem;
        }
        .lightbox-nav-btn:hover {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          color: #1A0E08;
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 0 25px rgba(245, 158, 11, 0.5);
        }
        @media (max-width: 768px) {
          .lightbox-nav-btn {
            display: none; /* Rely on mobile touch swipe */
          }
        }

        /* Image Stage */
        .lightbox-image-stage {
          flex: 1;
          width: 100%;
          max-width: 1200px;
          display: flex;
          align-items: center;
          justifyContent: center;
          padding: 1rem 0;
          overflow: hidden;
        }
        .lightbox-image-container {
          max-height: 72vh;
          max-width: 90vw;
          display: flex;
          align-items: center;
          justifyContent: center;
          position: relative;
        }
        .lightbox-actual-image {
          max-height: 72vh;
          max-width: 90vw;
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 16px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8), 0 0 1px rgba(255, 255, 255, 0.2);
        }

        /* Bottom Inquiry Bar */
        .lightbox-bottom-card {
          width: 100%;
          max-width: 900px;
          background: rgba(26, 14, 8, 0.88);
          border: 1px solid rgba(217, 119, 6, 0.3);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 1.1rem 1.75rem;
          display: flex;
          align-items: center;
          justifyContent: space-between;
          gap: 1.5rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
          z-index: 10;
        }
        .bottom-card-info {
          flex: 1;
        }
        .info-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #F59E0B;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }
        .info-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          color: #FFFDF5;
          font-size: 1.1rem;
          margin: 0 0 0.25rem;
        }
        .info-desc {
          color: #D1C7BD;
          font-size: 0.85rem;
          margin: 0;
          line-height: 1.4;
        }

        .lightbox-inquiry-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: #25D366;
          color: #FFFFFF;
          font-size: 0.92rem;
          font-weight: 700;
          padding: 0.75rem 1.4rem;
          border-radius: 50px;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.35);
          transition: all 0.25s ease;
        }
        .lightbox-inquiry-btn:hover {
          background: #22BF5B;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.5);
        }

        @media (max-width: 768px) {
          .lightbox-bottom-card {
            flex-direction: column;
            text-align: center;
            padding: 1rem;
            gap: 0.85rem;
          }
          .lightbox-title-top h3 {
            font-size: 1rem;
          }
          .lightbox-inquiry-btn {
            width: 100%;
            justify-content: center;
          }
          .lightbox-image-container {
            max-height: 60vh;
          }
          .lightbox-actual-image {
            max-height: 60vh;
          }
        }
      `}</style>
    </section>
  );
}
