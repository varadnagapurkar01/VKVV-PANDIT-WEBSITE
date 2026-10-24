// Google Analytics 4 Central Tracking Service
// Measurement ID: G-ELM3NH0VYJ

export const GA_MEASUREMENT_ID = 'G-ELM3NH0VYJ';

// Recent events cache to prevent double-firing from multiple simultaneous hooks
const recentEventsCache = new Map();

function isDuplicate(key, windowMs = 400) {
  const now = Date.now();
  const lastTime = recentEventsCache.get(key);
  if (lastTime && now - lastTime < windowMs) {
    return true;
  }
  recentEventsCache.set(key, now);
  // Clean up cache periodically
  if (recentEventsCache.size > 50) {
    for (const [k, time] of recentEventsCache.entries()) {
      if (now - time > 5000) recentEventsCache.delete(k);
    }
  }
  return false;
}

/**
 * Core event dispatcher to gtag / dataLayer
 */
export function trackEvent(eventName, eventParams = {}) {
  try {
    const params = {
      transport_type: 'beacon',
      page_location: typeof window !== 'undefined' ? window.location.href : '',
      page_path: typeof window !== 'undefined' ? window.location.pathname : '',
      timestamp: new Date().toISOString(),
      ...eventParams
    };

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params
      });
    }

    // Optional console log for development debugging
    if (import.meta.env?.DEV) {
      console.log(`[GA4 Event] ${eventName}:`, params);
    }
  } catch (err) {
    console.error(`[GA4 Track Error] Failed to send ${eventName}:`, err);
  }
}

/**
 * Custom Event: whatsapp_click
 * Fires whenever any WhatsApp link or button is clicked BEFORE redirect.
 */
export function trackWhatsAppClick(customParams = {}) {
  const dedupKey = `whatsapp_${customParams.link_url || ''}_${customParams.link_text || ''}`;
  if (isDuplicate(dedupKey)) return;

  trackEvent('whatsapp_click', {
    transport_type: 'beacon',
    event_category: 'engagement',
    event_label: customParams.link_text || customParams.label || 'WhatsApp Click',
    link_url: customParams.link_url || 'https://wa.me/918600671512',
    link_text: customParams.link_text || 'WhatsApp',
    button_location: customParams.button_location || customParams.source || 'website',
    ...customParams
  });
}

/**
 * Custom Event: generate_lead
 * Fires whenever a booking form is submitted OR a booking link is clicked BEFORE redirect.
 */
export function trackGenerateLead(customParams = {}) {
  const dedupKey = `lead_${customParams.lead_type || ''}_${customParams.ritual_name || ''}_${customParams.link_text || ''}_${customParams.form_name || ''}`;
  if (isDuplicate(dedupKey)) return;

  trackEvent('generate_lead', {
    transport_type: 'beacon',
    event_category: 'conversion',
    event_label: customParams.ritual_name || customParams.link_text || customParams.form_name || 'Booking Lead',
    lead_type: customParams.lead_type || 'booking_submission',
    ...(customParams.currency ? { currency: customParams.currency } : {}),
    ...customParams
  });
}

/**
 * Custom Event: timezone_convert
 * Fires whenever a user converts/calculates a puja time across time zones.
 */
export function trackTimezoneConvert(customParams = {}) {
  trackEvent('timezone_convert', {
    event_category: 'engagement',
    event_label: `${customParams.city || 'Unknown'} - ${customParams.mode || 'convert'}`,
    target_city: customParams.city || '',
    target_timezone: customParams.timezone || '',
    conversion_mode: customParams.mode || '',
    ritual_name: customParams.ritual_name || '',
    ...customParams
  });
}

/**
 * Helpers to test if element or its text signifies WhatsApp or Booking
 */
function isWhatsAppElement(element) {
  if (!element || !(element instanceof Element)) return false;
  const link = element.closest('a, button, [role="button"]');
  if (!link) return false;

  const href = (link.getAttribute('href') || '').toLowerCase();
  const className = (link.className || '').toString().toLowerCase();
  const ariaLabel = (link.getAttribute('aria-label') || '').toLowerCase();
  const title = (link.getAttribute('title') || '').toLowerCase();
  const text = (link.textContent || '').toLowerCase();
  const dataAnalytics = link.getAttribute('data-analytics') || '';

  return (
    href.includes('wa.me') ||
    href.includes('whatsapp.com') ||
    href.includes('api.whatsapp.com') ||
    className.includes('whatsapp') ||
    ariaLabel.includes('whatsapp') ||
    title.includes('whatsapp') ||
    text.includes('whatsapp') ||
    dataAnalytics === 'whatsapp' ||
    link.hasAttribute('data-whatsapp')
  );
}

function isBookingElement(element) {
  if (!element || !(element instanceof Element)) return false;
  const link = element.closest('a, button, [role="button"]');
  if (!link) return false;

  const className = (link.className || '').toString().toLowerCase();
  const ariaLabel = (link.getAttribute('aria-label') || '').toLowerCase();
  const title = (link.getAttribute('title') || '').toLowerCase();
  const text = (link.textContent || '').trim().toLowerCase();
  const href = (link.getAttribute('href') || '').toLowerCase();
  const dataAnalytics = link.getAttribute('data-analytics') || '';

  // Class indicators (e.g., header-book-cta, btn-book)
  if (className.includes('book-cta') || className.includes('btn-book') || dataAnalytics === 'booking' || link.hasAttribute('data-booking')) {
    return true;
  }

  // Regex for booking keywords across English, Hindi, and Marathi
  const bookingKeywords = [
    'book',
    'booking',
    'pre-register',
    'reserve',
    'enroll',
    'बुक करा',
    'बुक करें',
    'नोंदणी करा',
    'नोंदणी',
    'पंजीकरण',
    'book ritual',
    'book puja',
    'book navratri',
    'check auspicious muhurat'
  ];

  const matchesText = bookingKeywords.some(keyword => 
    text.includes(keyword) || ariaLabel.includes(keyword) || title.includes(keyword)
  );

  if (matchesText) return true;

  // Href check if it specifically anchors to booking
  if (href.includes('#booking') || href.includes('booking')) {
    return true;
  }

  return false;
}

/**
 * Automatically attaches listeners to document to capture any WhatsApp or Booking clicks/submits
 */
export function initGlobalAnalyticsListeners() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // 1. Global Click Tracking
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clickable = target.closest('a, button, [role="button"]');
      if (!clickable) return;

      const isWA = isWhatsAppElement(clickable);
      const isBook = isBookingElement(clickable);

      const linkText = (clickable.textContent || clickable.getAttribute('aria-label') || '').trim();
      const linkUrl = clickable.getAttribute('href') || clickable.getAttribute('to') || '';

      // If it's a WhatsApp link/button, fire whatsapp_click
      if (isWA) {
        trackWhatsAppClick({
          link_url: linkUrl || 'WhatsApp CTA',
          link_text: linkText || 'WhatsApp Link',
          button_location: window.location.pathname
        });
      }

      // If it's a Booking link/button, fire generate_lead
      if (isBook) {
        trackGenerateLead({
          lead_type: 'booking_link_click',
          link_text: linkText || 'Booking Link',
          link_url: linkUrl || window.location.pathname,
          button_location: window.location.pathname
        });
      }
    },
    { capture: true, passive: true }
  );

  // 2. Global Form Submit Tracking
  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;

      // Identify form details
      const formId = form.id || form.className || 'booking_form';
      const formData = new FormData(form);
      const formEntries = Object.fromEntries(formData.entries());

      const ritualName =
        formEntries.ritual ||
        formEntries.plan ||
        formEntries.ceremony ||
        form.querySelector('select')?.value ||
        'Vedic Ritual Booking';

      trackGenerateLead({
        lead_type: 'booking_form_submission',
        form_name: formId,
        ritual_name: ritualName,
        customer_location: formEntries.location || formEntries.timezone || formEntries.city || undefined
      });
    },
    { capture: true, passive: true }
  );
}
