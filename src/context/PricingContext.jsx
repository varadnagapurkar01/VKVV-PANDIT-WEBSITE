import React, { createContext, useContext, useState, useEffect } from 'react';

export const PRICING_COUNTRIES = {
  US: {
    code: 'US',
    name: 'USA',
    currency: 'USD',
    symbol: '$',
    amount: '51',
    displayPrice: '$51',
    flag: '🇺🇸',
    label: 'USA ($51)'
  },
  IN: {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    symbol: '₹',
    amount: '2,001',
    displayPrice: '₹2,001',
    flag: '🇮🇳',
    label: 'India (₹2,001)'
  },
  GB: {
    code: 'GB',
    name: 'UK',
    currency: 'GBP',
    symbol: '£',
    amount: '41',
    displayPrice: '£41',
    flag: '🇬🇧',
    label: 'UK (£41)'
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    currency: 'CAD',
    symbol: 'C$',
    amount: '71',
    displayPrice: 'C$71',
    flag: '🇨🇦',
    label: 'Canada (C$71)'
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    currency: 'AUD',
    symbol: 'A$',
    amount: '71',
    displayPrice: 'A$71',
    flag: '🇦🇺',
    label: 'Australia (A$71)'
  },
  AE: {
    code: 'AE',
    name: 'UAE',
    currency: 'AED',
    symbol: 'AED ',
    amount: '185',
    displayPrice: 'AED 185',
    flag: '🇦🇪',
    label: 'UAE (AED 185)'
  },
  SG: {
    code: 'SG',
    name: 'Singapore',
    currency: 'SGD',
    symbol: 'S$',
    amount: '65',
    displayPrice: 'S$65',
    flag: '🇸🇬',
    label: 'Singapore (S$65)'
  },
  EU: {
    code: 'EU',
    name: 'Europe',
    currency: 'EUR',
    symbol: '€',
    amount: '45',
    displayPrice: '€45',
    flag: '🇪🇺',
    label: 'Europe (€45)'
  }
};

// UK alias
PRICING_COUNTRIES.UK = PRICING_COUNTRIES.GB;

export const COUNTRY_LIST = [
  PRICING_COUNTRIES.US,
  PRICING_COUNTRIES.IN,
  PRICING_COUNTRIES.GB,
  PRICING_COUNTRIES.CA,
  PRICING_COUNTRIES.AU,
  PRICING_COUNTRIES.AE,
  PRICING_COUNTRIES.SG,
  PRICING_COUNTRIES.EU
];

export const NORMALIZE_COUNTRY_MAP = {
  in: 'IN',
  india: 'IN',
  us: 'US',
  usa: 'US',
  uk: 'GB',
  gb: 'GB',
  ca: 'CA',
  canada: 'CA',
  au: 'AU',
  australia: 'AU',
  ae: 'AE',
  uae: 'AE',
  sg: 'SG',
  singapore: 'SG',
  eu: 'EU',
  europe: 'EU'
};

/**
 * Auto-detects visitor country code from browser timezone.
 * Fallback: 'US' (USA).
 */
export function detectCountryFromTimezone() {
  if (typeof window === 'undefined') return 'US';
  try {
    if (typeof Intl === 'undefined' || !Intl.DateTimeFormat) return 'US';
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (!tz) return 'US';

    // India
    if (
      tz === 'Asia/Kolkata' ||
      tz === 'Asia/Calcutta' ||
      tz === 'IST' ||
      tz.toLowerCase().includes('kolkata') ||
      tz.toLowerCase().includes('calcutta')
    ) {
      return 'IN';
    }

    // UK
    if (
      tz === 'Europe/London' ||
      tz === 'GB' ||
      tz === 'GMT' ||
      tz === 'UTC' ||
      tz.startsWith('Europe/Belfast') ||
      tz.startsWith('Europe/Jersey') ||
      tz.startsWith('Europe/Guernsey') ||
      tz.startsWith('Europe/Isle_of_Man')
    ) {
      return 'GB';
    }

    // Canada
    const canadaPrefixes = [
      'America/Toronto',
      'America/Vancouver',
      'America/Montreal',
      'America/Edmonton',
      'America/Winnipeg',
      'America/Halifax',
      'America/St_Johns',
      'America/Regina',
      'America/Whitehorse',
      'America/Yellowknife',
      'Canada/'
    ];
    if (canadaPrefixes.some(prefix => tz.startsWith(prefix))) {
      return 'CA';
    }

    // Australia
    if (tz.startsWith('Australia/') || tz.startsWith('Antarctica/Macquarie')) {
      return 'AU';
    }

    // UAE & Gulf
    if (tz === 'Asia/Dubai' || tz === 'Asia/Abu_Dhabi' || tz === 'Asia/Muscat') {
      return 'AE';
    }

    // Singapore
    if (tz === 'Asia/Singapore') {
      return 'SG';
    }

    // Europe (all remaining European timezones)
    if (
      tz.startsWith('Europe/') ||
      tz.startsWith('Atlantic/Reykjavik') ||
      tz.startsWith('Atlantic/Canary') ||
      tz.startsWith('Atlantic/Faroe')
    ) {
      return 'EU';
    }

    // USA / Americas fallback
    if (
      tz.startsWith('America/') ||
      tz.startsWith('US/') ||
      tz === 'Pacific/Honolulu'
    ) {
      return 'US';
    }

    return 'US';
  } catch (e) {
    return 'US';
  }
}

/**
 * Resolves country code with testing override support:
 * 1. URL search param ?country=in|us|uk|ca|au|ae|sg|eu
 * 2. sessionStorage ('vkvv_country_override')
 * 3. Browser timezone detection
 * 4. Fallback: 'US'
 */
export function resolveCountry() {
  if (typeof window === 'undefined') return 'US';
  try {
    // 1. Check URL query param: ?country=in|us|uk|ca|au|ae|sg|eu
    const params = new URLSearchParams(window.location.search);
    const countryParam = params.get('country');
    if (countryParam) {
      const key = countryParam.trim().toLowerCase();
      const mapped = NORMALIZE_COUNTRY_MAP[key] || (PRICING_COUNTRIES[key.toUpperCase()] ? key.toUpperCase() : null);
      if (mapped && PRICING_COUNTRIES[mapped]) {
        try {
          sessionStorage.setItem('vkvv_country_override', mapped);
        } catch (_) {}
        return mapped;
      }
    }

    // 2. Check sessionStorage for existing session override
    try {
      const stored = sessionStorage.getItem('vkvv_country_override');
      if (stored) {
        const key = stored.trim().toLowerCase();
        const mapped = NORMALIZE_COUNTRY_MAP[key] || (PRICING_COUNTRIES[key.toUpperCase()] ? key.toUpperCase() : null);
        if (mapped && PRICING_COUNTRIES[mapped]) {
          return mapped;
        }
      }
    } catch (_) {}

    // 3. Fallback to timezone auto-detection
    return detectCountryFromTimezone();
  } catch (e) {
    return 'US';
  }
}

const PricingContext = createContext();

export function PricingProvider({ children, initialCountry }) {
  const [country, setCountryState] = useState(() => {
    if (initialCountry && PRICING_COUNTRIES[initialCountry]) {
      return initialCountry;
    }
    // Initial state matches prerender USA to prevent hydration mismatch
    return 'US';
  });

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const active = resolveCountry();
    setCountryState(active);
    setIsReady(true);

    // Remove anti-price-flash style to smoothly reveal detected price
    const antiFlashStyle = document.getElementById('vkvv-anti-price-flash');
    if (antiFlashStyle) {
      antiFlashStyle.remove();
    }
  }, []);

  const setCountry = (code) => {
    const key = String(code).trim().toLowerCase();
    const mapped = NORMALIZE_COUNTRY_MAP[key] || (PRICING_COUNTRIES[key.toUpperCase()] ? key.toUpperCase() : null);
    if (mapped && PRICING_COUNTRIES[mapped]) {
      try {
        sessionStorage.setItem('vkvv_country_override', mapped);
      } catch (_) {}
      setCountryState(mapped);
    }
  };

  const countryData = PRICING_COUNTRIES[country] || PRICING_COUNTRIES.US;
  const isIndia = country === 'IN';

  return (
    <PricingContext.Provider
      value={{
        country,
        countryData,
        setCountry,
        isIndia,
        isReady,
        allCountries: COUNTRY_LIST,
        pricingCountries: PRICING_COUNTRIES
      }}
    >
      {children}
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (!context) {
    const countryData = PRICING_COUNTRIES.US;
    return {
      country: 'US',
      countryData,
      setCountry: () => {},
      isIndia: false,
      isReady: true,
      allCountries: COUNTRY_LIST,
      pricingCountries: PRICING_COUNTRIES
    };
  }
  return context;
}
