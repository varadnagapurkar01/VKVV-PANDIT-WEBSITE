// Client-side Database Service for VKVV Pandits using localStorage
import { trackGenerateLead } from './analytics';

const STORAGE_KEYS = {
  BOOKINGS: 'vkvv_bookings',
  INQUIRIES: 'vkvv_inquiries',
  AI_CONVERSATIONS: 'vkvv_ai_chats'
};

// Helper to safe parse JSON
const getStorageItem = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return [];
  }
};

const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to storage:`, e);
  }
};

export const db = {
  // Bookings
  saveBooking: (bookingData) => {
    const bookings = getStorageItem(STORAGE_KEYS.BOOKINGS);
    const newBooking = {
      id: 'BK-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'Pending Consultation',
      ...bookingData
    };
    bookings.unshift(newBooking);
    setStorageItem(STORAGE_KEYS.BOOKINGS, bookings);

    // Track GA4 generate_lead conversion event
    trackGenerateLead({
      lead_type: 'booking_form_submission',
      ritual_name: newBooking.ritual,
      customer_name: newBooking.name,
      customer_location: newBooking.timezone
    });

    return newBooking;
  },

  getBookings: () => {
    return getStorageItem(STORAGE_KEYS.BOOKINGS);
  },

  // Contact Inquiries
  saveInquiry: (inquiryData) => {
    const inquiries = getStorageItem(STORAGE_KEYS.INQUIRIES);
    const newInquiry = {
      id: 'INQ-' + Date.now(),
      createdAt: new Date().toISOString(),
      ...inquiryData
    };
    inquiries.unshift(newInquiry);
    setStorageItem(STORAGE_KEYS.INQUIRIES, inquiries);
    return newInquiry;
  },

  getInquiries: () => {
    return getStorageItem(STORAGE_KEYS.INQUIRIES);
  },

  // AI Chats
  saveAIChat: (chatData) => {
    const chats = getStorageItem(STORAGE_KEYS.AI_CONVERSATIONS);
    const newChat = {
      id: 'CHAT-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...chatData
    };
    chats.unshift(newChat);
    setStorageItem(STORAGE_KEYS.AI_CONVERSATIONS, chats);
    return newChat;
  },

  getAIChats: () => {
    return getStorageItem(STORAGE_KEYS.AI_CONVERSATIONS);
  },

  clearAllData: () => {
    localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
    localStorage.removeItem(STORAGE_KEYS.INQUIRIES);
    localStorage.removeItem(STORAGE_KEYS.AI_CONVERSATIONS);
  }
};
