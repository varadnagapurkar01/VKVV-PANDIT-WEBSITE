/**
 * Single Source of Truth for the NRI First-Puja Offer & Pricing
 * ─────────────────────────────────────────────────────────────
 * - Base regular price: 8,000 INR (never displayed in INR in the offer block)
 * - First-puja discount: 60% off (firstPuja = regular * 0.40)
 * - Valid for first-time clients until 31 Dec 2026 end of day (Asia/Kolkata)
 */

export const OFFER_EXPIRY_IST = '2026-12-31';

export const OFFER_ELIGIBLE_PUJAS = [
  {
    id: 'ganpati-abhishek',
    route: '/ritual/ganpati-abhishek',
    name: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' }
  },
  {
    id: 'rudra-abhishek',
    route: '/ritual/rudra-abhishek',
    name: { en: 'Rudra Abhishek', hi: 'रुद्राभिषेक', mr: 'रुद्राभिषेक' }
  },
  {
    id: 'shanti-paat',
    route: '/ritual/shanti-paat',
    name: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' }
  },
  {
    id: 'ram-raksha',
    route: '/ritual/ram-raksha',
    name: { en: 'Ram Raksha Path', hi: 'राम रक्षा पाठ', mr: 'रामरक्षा पाठ' }
  }
];

export const OFFER_PRICING_CONFIG = {
  id: 'first-puja-60-dec-2026',
  enabled: true,
  discountPercent: 60,
  firstPujaMultiplier: 0.4,
  baseRegularInr: 8000,
  expiresAtIst: OFFER_EXPIRY_IST, // Inclusive through 2026-12-31 23:59:59 Asia/Kolkata
  defaultCountryCode: 'US',
  eligiblePujas: OFFER_ELIGIBLE_PUJAS,
  countries: {
    US: {
      code: 'US',
      name: 'USA',
      flag: '🇺🇸',
      currency: 'USD',
      symbol: '$',
      regularAmount: 85,
      spaceAfterSymbol: false
    },
    GB: {
      code: 'GB',
      name: 'UK',
      flag: '🇬🇧',
      currency: 'GBP',
      symbol: '£',
      regularAmount: 65,
      spaceAfterSymbol: false
    },
    CA: {
      code: 'CA',
      name: 'Canada',
      flag: '🇨🇦',
      currency: 'CAD',
      symbol: 'C$',
      regularAmount: 120,
      spaceAfterSymbol: false
    },
    AU: {
      code: 'AU',
      name: 'Australia',
      flag: '🇦🇺',
      currency: 'AUD',
      symbol: 'A$',
      regularAmount: 120,
      spaceAfterSymbol: false
    },
    AE: {
      code: 'AE',
      name: 'UAE',
      flag: '🇦🇪',
      currency: 'AED',
      symbol: 'AED',
      regularAmount: 310,
      spaceAfterSymbol: true
    },
    SG: {
      code: 'SG',
      name: 'Singapore',
      flag: '🇸🇬',
      currency: 'SGD',
      symbol: 'S$',
      regularAmount: 110,
      spaceAfterSymbol: false
    },
    EU: {
      code: 'EU',
      name: 'Europe',
      flag: '🇪🇺',
      currency: 'EUR',
      symbol: '€',
      regularAmount: 75,
      spaceAfterSymbol: false
    }
  }
};

export const OFFER_COUNTRY_LIST = [
  OFFER_PRICING_CONFIG.countries.US,
  OFFER_PRICING_CONFIG.countries.GB,
  OFFER_PRICING_CONFIG.countries.CA,
  OFFER_PRICING_CONFIG.countries.AU,
  OFFER_PRICING_CONFIG.countries.AE,
  OFFER_PRICING_CONFIG.countries.SG,
  OFFER_PRICING_CONFIG.countries.EU
];

function formatOfferAmount(country, amount) {
  return country.spaceAfterSymbol ? `${country.symbol} ${amount}` : `${country.symbol}${amount}`;
}

export function getOfferCountryPricing(countryCode) {
  const code = OFFER_PRICING_CONFIG.countries[countryCode]
    ? countryCode
    : OFFER_PRICING_CONFIG.defaultCountryCode;
  const entry = OFFER_PRICING_CONFIG.countries[code];
  const firstPujaAmount = Math.round(entry.regularAmount * OFFER_PRICING_CONFIG.firstPujaMultiplier);
  return {
    ...entry,
    firstPujaAmount,
    regularDisplay: formatOfferAmount(entry, entry.regularAmount),
    firstPujaDisplay: formatOfferAmount(entry, firstPujaAmount)
  };
}

/**
 * Resolves the visitor's NRI offer country code from browser timezone.
 * Always defaults to USA ('US') for India/unknown so no INR price appears in the offer block.
 */
export function detectOfferCountryCode() {
  if (typeof window === 'undefined') return OFFER_PRICING_CONFIG.defaultCountryCode;
  try {
    const saved = sessionStorage.getItem('vkvv_offer_country');
    if (saved && OFFER_PRICING_CONFIG.countries[saved]) {
      return saved;
    }
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (!tz) return OFFER_PRICING_CONFIG.defaultCountryCode;

    if (
      tz === 'Europe/London' ||
      tz === 'GB' ||
      tz.startsWith('Europe/Belfast') ||
      tz.startsWith('Europe/Jersey') ||
      tz.startsWith('Europe/Guernsey') ||
      tz.startsWith('Europe/Isle_of_Man')
    ) {
      return 'GB';
    }
    if (
      tz.startsWith('America/Toronto') ||
      tz.startsWith('America/Vancouver') ||
      tz.startsWith('America/Montreal') ||
      tz.startsWith('America/Edmonton') ||
      tz.startsWith('America/Winnipeg') ||
      tz.startsWith('America/Halifax') ||
      tz.startsWith('America/St_Johns') ||
      tz.startsWith('America/Regina') ||
      tz.startsWith('Canada/')
    ) {
      return 'CA';
    }
    if (tz.startsWith('Australia/')) return 'AU';
    if (tz === 'Asia/Dubai' || tz === 'Asia/Abu_Dhabi' || tz === 'Asia/Muscat') return 'AE';
    if (tz === 'Asia/Singapore') return 'SG';
    if (tz.startsWith('Europe/')) return 'EU';
  } catch {
    // fallback to default USA
  }
  return OFFER_PRICING_CONFIG.defaultCountryCode;
}

export function getIstDateKey(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(date);
    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });
    if (map.year && map.month && map.day) {
      return `${map.year}-${map.month}-${map.day}`;
    }
  } catch {
    // fallback
  }
  return date.toISOString().split('T')[0];
}

/**
 * Returns true only when the offer is enabled and today in Asia/Kolkata is <= 2026-12-31.
 */
export function isOfferActive(date = new Date()) {
  if (!OFFER_PRICING_CONFIG.enabled) return false;
  return getIstDateKey(date) <= OFFER_PRICING_CONFIG.expiresAtIst;
}
