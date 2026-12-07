import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './src/context/LanguageContext';
import { PricingProvider } from './src/context/PricingContext';
import { SeasonProvider } from './src/context/SeasonContext';
import Header from './src/components/Header';
import Footer from './src/components/Footer';
import Home from './src/pages/Home';
import Navratri from './src/pages/Navratri';
import Ganpati from './src/pages/Ganpati';
import Catalog from './src/pages/Catalog';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import Samagri from './src/pages/Samagri';
import AnnualSeva from './src/pages/AnnualSeva';
import Birthday from './src/pages/Birthday';
import Diwali from './src/pages/Diwali';
import Pricing from './src/pages/Pricing';
import Terms from './src/pages/Terms';
import Privacy from './src/pages/Privacy';
import RefundPolicy from './src/pages/RefundPolicy';
import HowItWorks from './src/pages/HowItWorks';
import RitualPageTemplate from './src/components/RitualPageTemplate';

function RitualWrapper({ id }) {
  const { content } = useLanguage();
  let ritual = content?.rituals?.items?.[id];
  if (!ritual && id === 'nav-chandi-pooja') {
    ritual = {
      id: 'nav-chandi-pooja',
      title: 'Nav Chandi Pooja & Durga Saptashati Path',
      imageUrl: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-01.jpg',
      tagline: 'Traditional recitation of Durga Saptashati in devotion to Maa Durga.',
      description: 'Sacred recitation of 700 verses of Durga Saptashati with Hawan.',
      hook: 'Traditional Vedic recitation celebrating the divine presence of Maa Durga.',
      whatsRequired: 'Puja plate, coconut, red cloth, ghee diya, kumkum, flowers.'
    };
  }
  if (!ritual) return null;
  return <RitualPageTemplate ritual={ritual} />;
}

function PrerenderApp({ route }) {
  return (
    <LanguageProvider initialLanguage="en">
      <PricingProvider initialCountry="US">
        <SeasonProvider>
          <MemoryRouter initialEntries={[route]}>
            <div className="site-wrapper">
              <Header onOpenGuide={() => {}} onOpenAdmin={() => {}} />
              <Routes>
                <Route path="/" element={<Home onOpenGuide={() => {}} />} />
                <Route path="/diwali" element={<Diwali />} />
                <Route path="/navratri" element={<Navratri />} />
                <Route path="/ganpati" element={<Ganpati />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/samagri" element={<Samagri />} />
                <Route path="/annual-seva" element={<AnnualSeva />} />
                <Route path="/varshik-seva" element={<Navigate to="/annual-seva" replace />} />
                <Route path="/birthday" element={<Birthday />} />
                <Route path="/janmotsav" element={<Navigate to="/birthday" replace />} />
                <Route path="/ritual/saptashati-path" element={<Navigate to="/ritual/nav-chandi-pooja" replace />} />
                <Route path="/ritual/:id" element={<RitualWrapper id={route.replace('/ritual/', '')} />} />
                <Route path="*" element={<Home onOpenGuide={() => {}} />} />
              </Routes>
              <Footer onOpenAdmin={() => {}} />
            </div>
          </MemoryRouter>
        </SeasonProvider>
      </PricingProvider>
    </LanguageProvider>
  );
}

export function renderPage(route = '/') {
  return renderToString(<PrerenderApp route={route} />);
}
