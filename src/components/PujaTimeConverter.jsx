import React, { useState, useEffect, useRef } from 'react';
import { Globe, ArrowRightLeft, MessageSquare, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { trackWhatsAppClick, trackTimezoneConvert } from '../services/analytics';

export const CONVERTER_CITIES = [
  { id: 'new-york', city: 'New York', label: 'New York (USA / Eastern)', tz: 'America/New_York', country: 'USA' },
  { id: 'chicago', city: 'Chicago', label: 'Chicago (USA / Central)', tz: 'America/Chicago', country: 'USA' },
  { id: 'denver', city: 'Denver', label: 'Denver (USA / Mountain)', tz: 'America/Denver', country: 'USA' },
  { id: 'los-angeles', city: 'Los Angeles', label: 'Los Angeles (USA / Pacific)', tz: 'America/Los_Angeles', country: 'USA' },
  { id: 'toronto', city: 'Toronto', label: 'Toronto (Canada / Eastern)', tz: 'America/Toronto', country: 'Canada' },
  { id: 'vancouver', city: 'Vancouver', label: 'Vancouver (Canada / Pacific)', tz: 'America/Vancouver', country: 'Canada' },
  { id: 'london', city: 'London', label: 'London (UK / GMT/BST)', tz: 'Europe/London', country: 'UK' },
  { id: 'dubai', city: 'Dubai', label: 'Dubai (UAE / GST)', tz: 'Asia/Dubai', country: 'UAE' },
  { id: 'singapore', city: 'Singapore', label: 'Singapore (SGT)', tz: 'Asia/Singapore', country: 'Singapore' },
  { id: 'sydney', city: 'Sydney', label: 'Sydney (Australia / AEST/AEDT)', tz: 'Australia/Sydney', country: 'Australia' },
  { id: 'melbourne', city: 'Melbourne', label: 'Melbourne (Australia / AEST/AEDT)', tz: 'Australia/Melbourne', country: 'Australia' },
  { id: 'device', city: 'Other', label: 'Other (use my device time zone)', tz: 'DEVICE', country: 'Local' }
];

/**
 * Native algorithm to convert a calendar date/time string in arbitrary IANA timezone to UTC Date instant.
 * Handles Daylight Saving Time (DST) automatically via iterative convergence.
 */
function localToUtcInstant(year, month, day, hour, minute, tz) {
  const targetMs = Date.UTC(year, month - 1, day, hour, minute);
  let utcMs = targetMs;

  for (let i = 0; i < 4; i++) {
    const d = new Date(utcMs);
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    const parts = {};
    formatter.formatToParts(d).forEach(p => { parts[p.type] = p.value; });
    const h = parts.hour === '24' ? 0 : parseInt(parts.hour, 10);
    const formattedMs = Date.UTC(
      parseInt(parts.year, 10),
      parseInt(parts.month, 10) - 1,
      parseInt(parts.day, 10),
      h,
      parseInt(parts.minute, 10)
    );
    const diff = targetMs - formattedMs;
    if (diff === 0) break;
    utcMs += diff;
  }

  return new Date(utcMs);
}

/**
 * Format instant into structured presentation parts for a given timezone.
 */
function formatTzDetails(dateObj, tz, locale = 'en-US') {
  try {
    const timeFmt = new Intl.DateTimeFormat(locale, { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true });
    const weekdayFmt = new Intl.DateTimeFormat(locale, { timeZone: tz, weekday: 'long' });
    const dateFmt = new Intl.DateTimeFormat(locale, { timeZone: tz, day: 'numeric', month: 'short', year: 'numeric' });
    const partsFmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', timeZoneName: 'short' });

    const parts = {};
    partsFmt.formatToParts(dateObj).forEach(p => { parts[p.type] = p.value; });
    const isoDate = `${parts.year}-${parts.month}-${parts.day}`;
    
    // Clean abbreviation (e.g. EDT, PST, IST, BST)
    let tzAbbr = parts.timeZoneName || '';
    if (tz === 'Asia/Kolkata') {
      tzAbbr = 'IST';
    }

    return {
      time: timeFmt.format(dateObj),
      weekday: weekdayFmt.format(dateObj),
      date: dateFmt.format(dateObj),
      isoDate,
      tzAbbr
    };
  } catch (e) {
    return {
      time: '--:--',
      weekday: '',
      date: '',
      isoDate: '',
      tzAbbr: ''
    };
  }
}

export default function PujaTimeConverter({ ritualName, onSelectLocation, className = '' }) {
  const { content, language } = useLanguage();
  const t = content?.common?.timeConverter || {
    badge: "Global Vedic Time Alignment",
    title: "Puja Time Zone Converter",
    subtitle: "Coordinate the exact moment of your sacred ritual between India and your local home clock.",
    toggleIst: "I know the India (IST) time",
    toggleLocal: "I want the puja at MY local time",
    selectCityLabel: "Country / City",
    dateLabel: "Puja Date",
    timeLabel: "Puja Time",
    istCardTitle: "India (IST)",
    localCardTitle: "Your Local Time",
    nextDayBadge: "Next day",
    prevDayBadge: "Previous day",
    sameDayBadge: "Same day",
    muhuratNote: "Exact auspicious muhurat is verified and confirmed by Pandit ji on WhatsApp based on your Gotra and Nakshatra.",
    bookBtn: "Book this time on WhatsApp",
    autoDetected: "Auto-detected"
  };

  // Auto-detect device timezone
  const [deviceTz, setDeviceTz] = useState('America/New_York');
  const [selectedCityId, setSelectedCityId] = useState('new-york');
  const [mode, setMode] = useState('from_local'); // 'from_local' | 'from_ist'

  // Default to today in YYYY-MM-DD
  const [dateStr, setDateStr] = useState(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });

  // Neutral example time (7:00 PM)
  const [timeStr, setTimeStr] = useState('19:00');

  // Detect client device timezone on mount
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) {
        setDeviceTz(detected);
        const match = CONVERTER_CITIES.find(c => c.tz === detected);
        if (match) {
          setSelectedCityId(match.id);
        } else {
          setSelectedCityId('device');
        }
      }
    } catch (e) {}
  }, []);

  const cityConfig = CONVERTER_CITIES.find(c => c.id === selectedCityId) || CONVERTER_CITIES[0];
  const activeLocalTz = cityConfig.id === 'device' ? deviceTz : cityConfig.tz;
  const activeCityName = cityConfig.id === 'device' ? `${deviceTz.split('/').pop().replace(/_/g, ' ')} (My Device)` : cityConfig.city;
  const locationSummary = cityConfig.id === 'device' ? `Local Timezone: ${deviceTz}` : `${cityConfig.city} (${cityConfig.country} / ${cityConfig.tz})`;

  // Notify parent component for booking form prefill (guarded against re-render loops)
  const lastReportedLocRef = useRef('');
  useEffect(() => {
    if (onSelectLocation && locationSummary && locationSummary !== lastReportedLocRef.current) {
      lastReportedLocRef.current = locationSummary;
      onSelectLocation(locationSummary);
    }
  }, [locationSummary, onSelectLocation]);

  // Compute Converted Date/Time
  let istDetails = { time: '', weekday: '', date: '', isoDate: '', tzAbbr: 'IST' };
  let localDetails = { time: '', weekday: '', date: '', isoDate: '', tzAbbr: '' };
  let hasValidConversion = false;

  if (dateStr && timeStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const [h, min] = timeStr.split(':').map(Number);

    if (!isNaN(y) && !isNaN(m) && !isNaN(d) && !isNaN(h) && !isNaN(min)) {
      const sourceTz = mode === 'from_ist' ? 'Asia/Kolkata' : activeLocalTz;
      const instant = localToUtcInstant(y, m, d, h, min, sourceTz);

      const locale = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-US';
      istDetails = formatTzDetails(instant, 'Asia/Kolkata', locale);
      localDetails = formatTzDetails(instant, activeLocalTz, locale);
      hasValidConversion = true;
    }
  }

  // Determine Day Badge (Previous day / Next day)
  let istBadge = null;
  let localBadge = null;

  if (hasValidConversion && istDetails.isoDate && localDetails.isoDate) {
    if (istDetails.isoDate > localDetails.isoDate) {
      istBadge = t.nextDayBadge || 'Next day';
      localBadge = t.prevDayBadge || 'Previous day';
    } else if (istDetails.isoDate < localDetails.isoDate) {
      istBadge = t.prevDayBadge || 'Previous day';
      localBadge = t.nextDayBadge || 'Next day';
    }
  }

  // Trigger GA4 timezone_convert when user recalculates/changes inputs
  const triggerConversionAnalytics = (updatedMode = mode, updatedCity = activeCityName) => {
    trackTimezoneConvert({
      city: updatedCity,
      timezone: activeLocalTz,
      mode: updatedMode,
      ritual_name: ritualName || 'general',
      input_date: dateStr,
      input_time: timeStr
    });
  };

  const handleCityChange = (newCityId) => {
    setSelectedCityId(newCityId);
    const newConfig = CONVERTER_CITIES.find(c => c.id === newCityId) || CONVERTER_CITIES[0];
    const newCityName = newConfig.id === 'device' ? deviceTz : newConfig.city;
    triggerConversionAnalytics(mode, newCityName);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    triggerConversionAnalytics(newMode, activeCityName);
  };

  const handleBookOnWhatsApp = () => {
    const ritualLabel = ritualName ? `for ${ritualName}` : 'for our family Puja';
    const waText = 
      `Namaste VKVV Pandit,\n\n` +
      `I would like to schedule live video guidance ${ritualLabel}.\n\n` +
      `🕒 Converted Puja Timings:\n` +
      `• India (IST): ${istDetails.time}, ${istDetails.weekday}, ${istDetails.date}\n` +
      `• ${activeCityName} (${localDetails.tzAbbr}): ${localDetails.time}, ${localDetails.weekday}, ${localDetails.date}\n\n` +
      `📍 Client Location/Timezone: ${locationSummary}\n\n` +
      `Please verify the auspicious Muhurat and confirm Pandit ji's availability.`;

    const waUrl = `https://wa.me/918600671512?text=${encodeURIComponent(waText)}`;

    trackWhatsAppClick({
      link_url: waUrl,
      link_text: `Book this time on WhatsApp (${activeCityName})`,
      button_location: 'puja_time_converter',
      transport_type: 'beacon'
    });

    window.open(waUrl, '_blank');
  };

  return (
    <section className={`puja-time-converter-section ${className}`}>
      <div className="converter-container">
        {/* Header */}
        <div className="converter-header">
          <div className="converter-badge">
            <Globe size={14} className="gold-icon" />
            <span>{t.badge}</span>
          </div>
          <h2 className="converter-title">{t.title}</h2>
          <p className="converter-subtitle">{t.subtitle}</p>
        </div>

        {/* Card Wrapper */}
        <div className="converter-card">
          {/* 1. Toggle: Mode Selector */}
          <div className="converter-mode-toggle" role="tablist" aria-label="Timezone conversion direction">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'from_local'}
              className={`mode-btn ${mode === 'from_local' ? 'active' : ''}`}
              onClick={() => handleModeChange('from_local')}
            >
              <span>{t.toggleLocal}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'from_ist'}
              className={`mode-btn ${mode === 'from_ist' ? 'active' : ''}`}
              onClick={() => handleModeChange('from_ist')}
            >
              <span>{t.toggleIst}</span>
            </button>
          </div>

          {/* 2. Inputs Grid (Native inputs with min 44px tap targets) */}
          <div className="converter-inputs-grid">
            {/* Country / City Selector */}
            <div className="input-group">
              <label htmlFor="converter-city-select" className="input-label">
                {t.selectCityLabel}
              </label>
              <div className="select-wrapper">
                <select
                  id="converter-city-select"
                  className="native-select"
                  value={selectedCityId}
                  onChange={(e) => handleCityChange(e.target.value)}
                >
                  {CONVERTER_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date Picker */}
            <div className="input-group">
              <label htmlFor="converter-date-input" className="input-label">
                {t.dateLabel}
              </label>
              <input
                id="converter-date-input"
                type="date"
                className="native-date-input"
                value={dateStr}
                onChange={(e) => {
                  setDateStr(e.target.value);
                  triggerConversionAnalytics();
                }}
              />
            </div>

            {/* Time Picker */}
            <div className="input-group">
              <label htmlFor="converter-time-input" className="input-label">
                {t.timeLabel} ({mode === 'from_ist' ? 'IST' : activeCityName})
              </label>
              <input
                id="converter-time-input"
                type="time"
                className="native-time-input"
                value={timeStr}
                onChange={(e) => {
                  setTimeStr(e.target.value);
                  triggerConversionAnalytics();
                }}
              />
            </div>
          </div>

          {/* 3. Output Cards: Two Large Side-by-Side Cards */}
          <div className="converter-output-grid">
            {/* Card 1: India (IST) */}
            <div className={`output-card ${mode === 'from_ist' ? 'source-card' : ''}`}>
              <div className="output-card-header">
                <div className="output-city-title">
                  <span className="flag-icon">🇮🇳</span>
                  <span>{t.istCardTitle}</span>
                </div>
                {istBadge && (
                  <span className={`date-badge ${istBadge.includes('Next') || istBadge.includes('पुढील') || istBadge.includes('अगला') ? 'badge-next' : 'badge-prev'}`}>
                    {istBadge}
                  </span>
                )}
              </div>
              <div className="output-time-display">
                {istDetails.time || '--:--'}
              </div>
              <div className="output-date-display">
                <span className="output-weekday">{istDetails.weekday}</span>
                {istDetails.weekday && istDetails.date && <span className="dot-divider">•</span>}
                <span className="output-calendar-date">{istDetails.date}</span>
              </div>
              <div className="output-zone-tag">
                <span>Standard Time (IST, GMT+5:30)</span>
              </div>
            </div>

            {/* Visual Conversion Arrow */}
            <div className="converter-arrow-divider" aria-hidden="true">
              <ArrowRightLeft size={20} className="arrow-icon" />
            </div>

            {/* Card 2: Client's City / Local Time */}
            <div className={`output-card ${mode === 'from_local' ? 'source-card' : ''}`}>
              <div className="output-card-header">
                <div className="output-city-title">
                  <span className="flag-icon">🌐</span>
                  <span>{activeCityName} ({localDetails.tzAbbr || 'Local'})</span>
                </div>
                {localBadge && (
                  <span className={`date-badge ${localBadge.includes('Next') || localBadge.includes('पुढील') || localBadge.includes('अगला') ? 'badge-next' : 'badge-prev'}`}>
                    {localBadge}
                  </span>
                )}
              </div>
              <div className="output-time-display">
                {localDetails.time || '--:--'}
              </div>
              <div className="output-date-display">
                <span className="output-weekday">{localDetails.weekday}</span>
                {localDetails.weekday && localDetails.date && <span className="dot-divider">•</span>}
                <span className="output-calendar-date">{localDetails.date}</span>
              </div>
              <div className="output-zone-tag">
                <span>{activeLocalTz}</span>
              </div>
            </div>
          </div>

          {/* 4. Muhurat Advisory Note */}
          <div className="converter-muhurat-note">
            <Sparkles size={16} className="note-sparkle" />
            <p>{t.muhuratNote}</p>
          </div>

          {/* 5. Booking CTA Button */}
          <div className="converter-cta-wrap">
            <button
              type="button"
              className="converter-whatsapp-btn"
              onClick={handleBookOnWhatsApp}
            >
              <MessageSquare size={18} />
              <span>{t.bookBtn}</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        /* ═══════════════════════════════════════════════════════════
           PUJA TIME ZONE CONVERTER COMPONENT
           Mobile-first responsive styling for 360px+ screens
           ═══════════════════════════════════════════════════════════ */
        .puja-time-converter-section {
          background: linear-gradient(180deg, #1C0A06 0%, #2A0E08 50%, #1A0B07 100%);
          color: #FAF4EB;
          padding: 3.5rem 1rem;
          border-top: 1px solid rgba(212, 175, 55, 0.25);
          border-bottom: 1px solid rgba(212, 175, 55, 0.25);
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }

        .converter-container {
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }

        .converter-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .converter-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.35);
          padding: 0.35rem 0.95rem;
          border-radius: 50px;
          color: #E6C265;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .gold-icon {
          color: #D4AF37;
        }

        .converter-title {
          font-family: var(--font-heading, 'Cinzel', serif);
          font-size: clamp(1.6rem, 3.2vw, 2.3rem);
          color: #FFFDF5;
          margin: 0 0 0.5rem;
          line-height: 1.25;
        }

        .converter-subtitle {
          color: rgba(255, 255, 255, 0.82);
          font-size: 0.95rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .converter-card {
          background: rgba(42, 14, 8, 0.85);
          border: 1.5px solid rgba(212, 175, 55, 0.35);
          border-radius: 20px;
          padding: 1.75rem;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.5);
          box-sizing: border-box;
          width: 100%;
        }

        /* 1. Mode Toggle */
        .converter-mode-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
          background: rgba(20, 8, 4, 0.8);
          padding: 0.35rem;
          border-radius: 14px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          margin-bottom: 1.5rem;
        }

        .mode-btn {
          min-height: 44px;
          padding: 0.65rem 0.85rem;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          line-height: 1.3;
        }

        .mode-btn.active {
          background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
          color: #1A0B07;
          box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
          font-weight: 700;
        }

        /* 2. Inputs Grid */
        .converter-inputs-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1.75rem;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }

        .input-label {
          font-size: 0.78rem;
          font-weight: 700;
          color: #E6C265;
          letter-spacing: 0.3px;
          word-break: break-word;
          overflow-wrap: break-word;
          line-height: 1.35;
        }

        .native-select,
        .native-date-input,
        .native-time-input {
          min-height: 44px;
          width: 100%;
          max-width: 100%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-radius: 12px;
          color: #FFFDF5;
          padding: 0.65rem 0.85rem;
          font-size: 16px; /* 16px prevents mobile safari auto-zoom */
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, background 0.2s ease;
          font-family: inherit;
        }

        .native-select:focus,
        .native-date-input:focus,
        .native-time-input:focus {
          border-color: #D4AF37;
          background: rgba(255, 255, 255, 0.12);
        }

        .native-select option {
          background: #2A0E08;
          color: #FFFDF5;
        }

        /* 3. Output Cards Grid */
        .converter-output-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .converter-arrow-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.12);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: #D4AF37;
          flex-shrink: 0;
        }

        .output-card {
          background: rgba(26, 11, 7, 0.95);
          border: 1.5px solid rgba(212, 175, 55, 0.3);
          border-radius: 16px;
          padding: 1.35rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          transition: border-color 0.2s ease, transform 0.2s ease;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
        }

        .output-card.source-card {
          border-color: rgba(212, 175, 55, 0.6);
          background: linear-gradient(180deg, rgba(38, 16, 10, 0.95) 0%, rgba(22, 9, 5, 0.95) 100%);
        }

        .output-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 0.25rem;
          min-width: 0;
        }

        .output-city-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: #E6C265;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          min-width: 0;
          flex: 1 1 auto;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .date-badge {
          font-size: clamp(0.68rem, 2.5vw, 0.74rem);
          font-weight: 800;
          padding: 0.2rem 0.55rem;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .badge-next {
          background: rgba(212, 175, 55, 0.2);
          color: #FBBF24;
          border: 1px solid rgba(251, 191, 36, 0.5);
        }

        .badge-prev {
          background: rgba(59, 130, 246, 0.2);
          color: #93C5FD;
          border: 1px solid rgba(147, 197, 253, 0.4);
        }

        .output-time-display {
          font-size: clamp(1.6rem, 4.5vw, 2.4rem);
          font-weight: 800;
          font-family: var(--font-heading, 'Cinzel', serif);
          color: #FFFDF5;
          line-height: 1.1;
          letter-spacing: 0.5px;
          min-width: 0;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .output-date-display {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.85);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          flex-wrap: wrap;
          min-width: 0;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .output-weekday {
          font-weight: 700;
          color: #D4AF37;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .dot-divider {
          opacity: 0.5;
        }

        .output-zone-tag {
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.55);
          margin-top: 0.2rem;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        /* 4. Muhurat Advisory Note */
        .converter-muhurat-note {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 12px;
          padding: 0.85rem 1rem;
          margin-bottom: 1.5rem;
        }

        .note-sparkle {
          color: #D4AF37;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .converter-muhurat-note p {
          margin: 0;
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.5;
        }

        /* 5. CTA Button */
        .converter-cta-wrap {
          display: flex;
          justify-content: center;
        }

        .converter-whatsapp-btn {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          color: #FFFFFF;
          font-weight: 700;
          font-size: 0.96rem;
          padding: 0.85rem 2rem;
          border-radius: 50px;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          width: 100%;
          max-width: 420px;
        }

        .converter-whatsapp-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 211, 102, 0.5);
        }

        /* ══ RESPONSIVE ADAPTATIONS (Mobile < 768px and 360px) ══ */
        @media (max-width: 840px) {
          .converter-inputs-grid {
            grid-template-columns: 1fr;
            gap: 0.85rem;
          }
          .converter-output-grid {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .converter-arrow-divider {
            margin: 0 auto;
            transform: rotate(90deg);
            width: 32px;
            height: 32px;
          }
        }

        @media (max-width: 768px) {
          .puja-time-converter-section {
            padding: 2.5rem 1rem;
          }

          .converter-card {
            padding: 1.25rem 1rem;
            border-radius: 16px;
            overflow: hidden;
            max-width: 100%;
            box-sizing: border-box;
          }

          .converter-mode-toggle {
            grid-template-columns: 1fr;
            gap: 0.45rem;
            width: 100%;
            box-sizing: border-box;
          }

          .mode-btn {
            font-size: 0.84rem;
            min-height: 44px;
            width: 100%;
            box-sizing: border-box;
            word-break: break-word;
          }

          .output-card {
            padding: 1.15rem 1rem;
            overflow: hidden;
            max-width: 100%;
            box-sizing: border-box;
          }

          .output-time-display {
            font-size: clamp(1.6rem, 5vw, 2.1rem);
          }
        }

        @media (max-width: 400px) {
          .puja-time-converter-section {
            padding: 2rem 0.75rem;
          }
          .converter-card {
            padding: 1.1rem 0.85rem;
          }
          .output-card {
            padding: 1rem 0.75rem;
          }
          .mode-btn {
            font-size: 0.8rem;
            padding: 0.55rem 0.65rem;
          }
        }
      `}</style>
    </section>
  );
}
