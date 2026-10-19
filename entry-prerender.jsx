import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './src/context/LanguageContext';
import Header from './src/components/Header';
import Footer from './src/components/Footer';
import Home from './src/pages/Home';
import Navratri from './src/pages/Navratri';
import Catalog from './src/pages/Catalog';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import Samagri from './src/pages/Samagri';
import AnnualSeva from './src/pages/AnnualSeva';
import Birthday from './src/pages/Birthday';
import RitualPageTemplate from './src/components/RitualPageTemplate';

function RitualWrapper({ id }) {
  const { content } = useLanguage();
  let ritual = content?.rituals?.items?.[id];
  if (!ritual && id === 'nav-chandi-pooja') {
    ritual = {
      id: 'nav-chandi-pooja',
      title: 'Nav Chandi Pooja & Durga Saptashati Path',
      imageUrl: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-01.jpg',
      tagline: 'Invoking the supreme protective blessings of Maa Durga.',
      description: 'Sacred recitation of 700 verses of Durga Saptashati with Hawan.',
      hook: 'Invoking divine protection, removing negativity, and seeking prosperity.',
      whatsRequired: 'Puja plate, coconut, red cloth, ghee diya, kumkum, flowers.'
    };
  }
  if (!ritual) return null;
  return <RitualPageTemplate ritual={ritual} />;
}

function PrerenderApp({ route }) {
  return (
    <LanguageProvider initialLanguage="en">
      <MemoryRouter initialEntries={[route]}>
        <div className="site-wrapper">
          <Header onOpenGuide={() => {}} onOpenAdmin={() => {}} />
          <Routes>
            <Route path="/" element={<Home onOpenGuide={() => {}} />} />
            <Route path="/navratri" element={<Navratri />} />
            <Route path="/ganpati" element={<Navigate to="/navratri" replace />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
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
    </LanguageProvider>
  );
}

export function renderPage(route = '/') {
  return renderToString(<PrerenderApp route={route} />);
}
