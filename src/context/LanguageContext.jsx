import React, { createContext, useContext, useState, useEffect } from 'react';
import { getContent } from '../content';

const LanguageContext = createContext();

export function LanguageProvider({ children, initialLanguage }) {
  const [language, setLanguageState] = useState(initialLanguage || 'en');
  const [content, setContent] = useState(getContent(language));

  const setLanguage = (lang) => {
    localStorage.setItem('vkvv_language', lang);
    setLanguageState(lang);
    setContent(getContent(lang));
  };

  useEffect(() => {
    setContent(getContent(language));
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
