// VKVV Pandit Central Lead & Booking Management Service
import { trackGenerateLead } from './analytics';

const STORAGE_KEYS = {
  BOOKINGS: 'vkvv_bookings',
  LEADS: 'vkvv_leads',
  CONSULTATIONS: 'vkvv_consultations',
  NOTIFICATIONS: 'vkvv_admin_notifications'
};

// Initial sample seed data for Admin demonstration
const initialBookings = [
  {
    id: 'BK-1001',
    name: 'Rajesh Sharma',
    email: 'r.sharma@example.com',
    phone: '+1 (408) 555-0192',
    ritual: 'Griha Pravesh & Vastu Shanti',
    preferredDate: '2026-08-15',
    timeSlot: 'Morning (07:30 AM EST)',
    location: 'San Jose, CA (USA)',
    gotra: 'Kashyap',
    status: 'Confirmed',
    createdAt: '2026-08-03T10:15:00Z',
    notes: 'Family moving into new home. Requested complete samagri guidance.'
  },
  {
    id: 'BK-1002',
    name: 'Priya Iyer',
    email: 'priya.iyer@example.co.uk',
    phone: '+44 7700 900077',
    ritual: 'Shri Satyanarayan Puja & Katha',
    preferredDate: '2026-08-20',
    timeSlot: 'Evening (05:00 PM GMT)',
    location: 'London (UK)',
    gotra: 'Bharadwaj',
    status: 'Pending Review',
    createdAt: '2026-08-04T08:30:00Z',
    notes: 'Purnima Puja celebration with extended family online.'
  },
  {
    id: 'BK-1003',
    name: 'Vikram Joshi',
    email: 'vjoshi@example.com',
    phone: '+91 98200 12345',
    ritual: 'Nav Chandi Pooja',
    preferredDate: '2026-08-28',
    timeSlot: 'Morning (08:00 AM IST)',
    location: 'Mumbai (India)',
    gotra: 'Vashistha',
    status: 'In Consultation',
    createdAt: '2026-08-04T14:20:00Z',
    notes: 'Special Navratri path and havan arrangements.'
  }
];

const initialNotifications = [
  {
    id: 'NOTIF-1',
    title: 'New Puja Booking Received',
    message: 'Rajesh Sharma booked Griha Pravesh for Aug 15',
    time: '10 minutes ago',
    unread: true
  },
  {
    id: 'NOTIF-2',
    title: 'Muhurat Inquiry',
    message: 'Priya Iyer requested Muhurat calculation for London time zone',
    time: '2 hours ago',
    unread: true
  }
];

// Helper to initialize local storage
const initStorage = () => {
  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(initialBookings));
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(initialNotifications));
  }
};

initStorage();

export const leadService = {
  // Get all bookings
  getBookings: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
      return data ? JSON.parse(data) : initialBookings;
    } catch (err) {
      console.error('Failed to get bookings', err);
      return initialBookings;
    }
  },

  // Save new booking
  addBooking: (bookingData) => {
    const bookings = leadService.getBookings();
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending Review',
      createdAt: new Date().toISOString(),
      ...bookingData
    };
    bookings.unshift(newBooking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));

    // Notify Admin
    leadService.addNotification({
      title: `New Booking: ${newBooking.ritual}`,
      message: `${newBooking.name} (${newBooking.location || 'Online'}) submitted a booking request.`,
      time: 'Just now',
      unread: true
    });

    // Track GA4 generate_lead conversion event
    trackGenerateLead({
      lead_type: 'booking_form_submission',
      ritual_name: newBooking.ritual,
      customer_name: newBooking.name,
      customer_location: newBooking.location
    });

    return newBooking;
  },

  // Update status
  updateBookingStatus: (id, newStatus) => {
    const bookings = leadService.getBookings();
    const updated = bookings.map(b => b.id === id ? { ...b, status: newStatus } : b);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
    return updated;
  },

  // Get notifications
  getNotifications: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return data ? JSON.parse(data) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  },

  // Add notification
  addNotification: (notif) => {
    const notifs = leadService.getNotifications();
    notifs.unshift({ id: `NOTIF-${Date.now()}`, ...notif });
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  // Mark notifications as read
  clearUnreadNotifications: () => {
    const notifs = leadService.getNotifications().map(n => ({ ...n, unread: false }));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  }
};

/**
 * Sends lead notification via Web3Forms with maximum 4-second timeout.
 * Never throws — guarantees completion or timeout, allowing caller to continue to WhatsApp.
 */
export const sendLeadNotification = async ({
  name,
  phone,
  country,
  ritual,
  preferredLanguage,
  dateTime,
  message,
  pageUrl
}) => {
  const safeCountry = country || 'Not Specified';
  const safeRitual = ritual || 'General Inquiry';
  const subject = `New VKVV Pandit enquiry: ${safeRitual} (${safeCountry})`;

  const payload = {
    access_key: '40a5fee1-16fa-4c22-a3cf-4817a5c591f2',
    subject: subject,
    from_name: 'VKVV Pandit Website Enquiry',
    name: name || 'Not provided',
    phone: phone || 'Not provided',
    country: safeCountry,
    ritual: safeRitual,
    preferred_language: preferredLanguage || 'English',
    date_time: dateTime || new Date().toLocaleString(),
    message: message || 'N/A',
    page_url: pageUrl || (typeof window !== 'undefined' ? window.location.href : '')
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      controller.abort();
    }, 4000);

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timer);
    const data = await res.json().catch(() => ({}));
    return data;
  } catch (err) {
    console.warn('Lead notification skipped or timed out (<4s):', err);
    return null;
  }
};

/**
 * Safely opens WhatsApp redirect.
 */
export const openWhatsApp = (waUrl) => {
  try {
    const win = window.open(waUrl, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = waUrl;
    }
  } catch {
    window.location.href = waUrl;
  }
};

