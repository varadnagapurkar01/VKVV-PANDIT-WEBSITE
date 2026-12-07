import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  SEASONS,
  ACTIVE_OFFER,
  detectActiveSeasonId,
  getNextUpcomingFestival
} from '../config/seasonalConfig';

const SeasonContext = createContext(null);

const PREVIEW_STORAGE_KEY = 'vkvv_season_preview';

function resolveInitialPreviewId() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const paramSeason = params.get('season');
    if (paramSeason) {
      const normalized = paramSeason.trim().toLowerCase();
      if (normalized === 'auto') {
        sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
        return null;
      }
      if (SEASONS[normalized]) {
        sessionStorage.setItem(PREVIEW_STORAGE_KEY, normalized);
        return normalized;
      }
    }
    const stored = sessionStorage.getItem(PREVIEW_STORAGE_KEY);
    if (stored && SEASONS[stored]) {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function SeasonProvider({ children }) {
  const [autoSeasonId, setAutoSeasonId] = useState(() => detectActiveSeasonId());
  const [previewSeasonId, setPreviewSeasonId] = useState(null);

  useEffect(() => {
    setAutoSeasonId(detectActiveSeasonId());
    const initialPreview = resolveInitialPreviewId();
    if (initialPreview) {
      setPreviewSeasonId(initialPreview);
    }
  }, []);

  const setPreviewSeason = (id) => {
    if (!id || id === 'auto') {
      try {
        sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
      } catch {
    // ignore storage errors
  }
      setPreviewSeasonId(null);
      return;
    }
    if (SEASONS[id]) {
      try {
        sessionStorage.setItem(PREVIEW_STORAGE_KEY, id);
      } catch {
    // ignore storage errors
  }
      setPreviewSeasonId(id);
    }
  };

  const activeSeasonId = previewSeasonId && SEASONS[previewSeasonId] ? previewSeasonId : autoSeasonId;
  const season = SEASONS[activeSeasonId] || SEASONS.evergreen;
  const nextFestival = useMemo(() => getNextUpcomingFestival(), []);

  const value = {
    seasonId: season.id,
    autoSeasonId,
    isPreviewOverride: Boolean(previewSeasonId && SEASONS[previewSeasonId]),
    season,
    offer: ACTIVE_OFFER,
    nextFestival,
    allSeasons: Object.values(SEASONS),
    setPreviewSeason
  };

  return <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>;
}

export function useSeason() {
  const ctx = useContext(SeasonContext);
  if (!ctx) {
    const fallbackId = detectActiveSeasonId();
    return {
      seasonId: fallbackId,
      autoSeasonId: fallbackId,
      isPreviewOverride: false,
      season: SEASONS[fallbackId] || SEASONS.evergreen,
      offer: ACTIVE_OFFER,
      nextFestival: getNextUpcomingFestival(),
      allSeasons: Object.values(SEASONS),
      setPreviewSeason: () => {}
    };
  }
  return ctx;
}
