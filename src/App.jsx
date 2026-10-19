import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Navratri from './pages/Navratri';
import Catalog from './pages/Catalog';
import RitualDetail from './pages/RitualDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import Samagri from './pages/Samagri';
import AnnualSeva from './pages/AnnualSeva';
import Birthday from './pages/Birthday';
import VKVVGuide from './components/VKVVGuide';
import MobileBottomBar from './components/MobileBottomBar';
import AdminDashboard from './components/AdminDashboard';
import LanguageSelector from './components/LanguageSelector';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// Inner component lives INSIDE LanguageProvider so it can use the context
function AppContent() {
  const { setLanguage } = useLanguage();
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [showEntrySplash, setShowEntrySplash] = useState(() => !sessionStorage.getItem('vkvv_splash_shown'));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        setIsAdminOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />

      {showEntrySplash && (
        <LanguageSelector
          onSelect={(lang) => {
            // Update context language directly — this is the fix!
            setLanguage(lang);
            sessionStorage.setItem('vkvv_splash_shown', 'true');
            setShowEntrySplash(false);
          }}
        />
      )}

      <div className="site-wrapper">
        <Header
          onOpenGuide={() => setIsGuideOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <Routes>
          <Route path="/" element={<Home onOpenGuide={() => setIsGuideOpen(true)} />} />
          <Route path="/navratri" element={<Navratri />} />
          <Route path="/ganpati" element={<Navigate to="/navratri" replace />} />
          <Route path="/annual-seva" element={<AnnualSeva />} />
          <Route path="/varshik-seva" element={<Navigate to="/annual-seva" replace />} />
          <Route path="/birthday" element={<Birthday />} />
          <Route path="/janmotsav" element={<Navigate to="/birthday" replace />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/samagri" element={<Samagri />} />

          {/* Legacy redirect for old Saptashati Path URL to Nav Chandi Pooja */}
          <Route path="/ritual/saptashati-path" element={<Navigate to="/ritual/nav-chandi-pooja" replace />} />
          <Route path="/ritual/:id" element={<RitualDetail />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home onOpenGuide={() => setIsGuideOpen(true)} />} />
        </Routes>

        <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

        {/* ── Persistent Sticky Action Bar (Mobile Only) ── */}
        <MobileBottomBar 
          onOpenGuide={() => setIsGuideOpen(true)} 
          isGuideOpen={isGuideOpen}
        />

        {/* ── Floating VKVV AI Guide Button (every page) ── */}
        {!isGuideOpen && (
          <button
            onClick={() => setIsGuideOpen(true)}
            className="vkvv-ai-fab"
            aria-label="Open VKVV Vedic AI Guide"
            title="Ask VKVV AI Guide"
          >
            <span className="vkvv-ai-fab-icon">✨</span>
            <span className="vkvv-ai-fab-label">VKVV AI</span>
          </button>
        )}

        {/* Global Modals */}
        <VKVVGuide
          isOpen={isGuideOpen}
          onClose={() => setIsGuideOpen(false)}
        />

        <AdminDashboard
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  const initialLanguage = localStorage.getItem('vkvv_language') || 'en';

  return (
    <LanguageProvider initialLanguage={initialLanguage}>
      <AppContent />
    </LanguageProvider>
  );
}
