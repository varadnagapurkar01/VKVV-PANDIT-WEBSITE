import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import RitualPageTemplate from '../components/RitualPageTemplate';
import { useLanguage } from '../context/LanguageContext';

export default function RitualDetail() {
  const { id } = useParams();
  const { content } = useLanguage();
  const ritual = content?.rituals?.items?.[id];

  if (!ritual) {
    return <Navigate to="/catalog" replace />;
  }

  return <RitualPageTemplate ritual={ritual} />;
}
