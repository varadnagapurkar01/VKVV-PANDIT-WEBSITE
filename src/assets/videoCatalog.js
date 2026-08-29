// Centralized Video Ecosystem Database for VKVV Pandits
// Maps all 13 brand videos to specific services, ritual pages, and educational categories.

export const videoCategories = [
  'All Videos',
  'Watch Before Booking',
  'Ganesh Festival',
  'Vastu & Housewarming',
  'Satyanarayan Katha',
  'Navchandi Homa',
  'Rudrabhishek',
  'Pandit Heritage'
];

export const videoCatalog = [
  {
    id: 'vid-ganesh-invitation',
    title: 'Ganesh Chaturthi Sthapana & Festival Vidhi',
    category: 'Ganesh Festival',
    ritualId: 'ganpati-utsav',
    videoUrl: '/videos/ganesh-invitation.mp4',
    poster: '/ritule-photo/Ganesh Uthsav.png',
    duration: '0:45',
    description: 'Learn how our hereditary Pandits guide your family through live Ganesha Sthapana and daily Atharvashirsha avartan for authentic home puja abroad.',
    socialCTA: 'Follow Bappa Devotions on Instagram'
  },
  {
    id: 'vid-satyanarayan',
    title: 'Shri Satyanarayan Puja & Katha Significance',
    category: 'Satyanarayan Katha',
    ritualId: 'satyanarayan',
    videoUrl: '/videos/satyanarayan-vidhi.mp4',
    poster: '/ritule-photo/Satynarayan.png',
    duration: '1:15',
    description: 'Watch the step-by-step Mahapuja layout, Panchamrut preparation, and 5-chapter Katha recitation guided via live video call.',
    socialCTA: 'Subscribe for Satyanarayan Katha Highlights'
  },
  {
    id: 'vid-vastu-shanti',
    title: 'Vastu Shanti & Griha Pravesh Energy Cleansing',
    category: 'Vastu & Housewarming',
    ritualId: 'vastu-shanti',
    videoUrl: '/videos/vastu-shanti-vidhi.mp4',
    poster: '/ritule-photo/Vastushanti.png',
    duration: '1:10',
    description: 'Understand how Vastu Purusha Mandal Sthapana and Agni Homa purify stagnant energy in your new home before you step inside.',
    socialCTA: 'Explore Vastu Vidhi Reels on Instagram'
  },
  {
    id: 'vid-navchandi',
    title: 'Nav Chandi Pooja & Durga Saptashati Havan',
    category: 'Navchandi Homa',
    ritualId: 'navchandi',
    videoUrl: '/videos/navchandi-pooja-vidhi.mp4',
    poster: '/ritule-photo/Navchandi.png',
    duration: '1:20',
    description: 'A glimpse into the 700 sacred Chandi mantras chanted during Durga Saptashati Homa for ultimate family protection.',
    socialCTA: 'Watch Durga Aradhana on YouTube'
  },
  {
    id: 'vid-rudrabhishek',
    title: 'Maha Rudrabhishek & Shiva Lingam Snan',
    category: 'Rudrabhishek',
    ritualId: 'shivratri',
    videoUrl: '/videos/rudrabhishek-vidhi.mp4',
    poster: '/ritule-photo/Mahashiv Ratri.png',
    duration: '1:05',
    description: 'Experience the divine vibrations of Shiva Abhishek performed with 5 sacred liquids, bilva patra, and Laghurudra mantras.',
    socialCTA: 'Follow Shiv Devotions on Instagram'
  },
  {
    id: 'vid-samagri-prep',
    title: 'Puja Samagri Prep & Supermarket Substitutes Guide',
    category: 'Watch Before Booking',
    ritualId: 'samagri',
    videoUrl: '/videos/samagri-preparation.mp4',
    poster: '/Photos/Sacred Memories/photo_2026-08-24_06-26-30.jpg',
    duration: '0:55',
    description: 'See how easily NRI families can source ritual materials locally or use Pandit-approved grocery substitutes in the USA, UK & Canada.',
    socialCTA: 'Save Samagri Guide on Instagram'
  },
  {
    id: 'vid-live-experience',
    title: 'Live Video Call Puja Experience for Global Families',
    category: 'Watch Before Booking',
    ritualId: 'general',
    videoUrl: '/videos/live-puja-experience.mp4',
    poster: '/Photos/Sacred Memories/photo_2026-08-24_06-26-49.jpg',
    duration: '1:30',
    description: 'Discover how 1-on-1 live video guidance connects your family with real hereditary Brahmins across all timezones.',
    socialCTA: 'Watch Family Testimonials'
  },
  {
    id: 'vid-pandit-trust',
    title: 'Our Vedic Lineage & Pandit Credentials',
    category: 'Pandit Heritage',
    ritualId: 'heritage',
    videoUrl: '/videos/vkvv-pandit-trust.mp4',
    poster: '/Photos/Own self/photo_2026-08-03_05-51-45.jpg',
    duration: '1:00',
    description: 'Meet Pandit Kishorji Vyas and our team of respected Vedic scholars dedicated to upholding authentic Sanskrit vidhi.',
    socialCTA: 'Follow Pandit Ji on Instagram'
  },
  {
    id: 'vid-pandit-felicitation',
    title: 'Honors & Felicitations in Vedic Community',
    category: 'Pandit Heritage',
    ritualId: 'heritage',
    videoUrl: '/videos/pandit-felicitation.mp4',
    poster: '/Photos/Satkar/Kishorji Vyas 1.jpg',
    duration: '1:10',
    description: 'Recognition conferred upon our pandit lineage for decades of authentic priest practice and family service.',
    socialCTA: 'View Felicitation Gallery'
  },
  {
    id: 'vid-brand-intro',
    title: 'VKVV Pandits Brand Overview & Sacred Mission',
    category: 'Watch Before Booking',
    ritualId: 'about',
    videoUrl: '/videos/brand-intro.mp4',
    poster: '/vkvv-logo.png',
    duration: '0:50',
    description: 'Our mission to preserve Vedic rituals, exact Gotra Vidhi, and divine harmony for global NRI Hindu households.',
    socialCTA: 'Subscribe to Official YouTube Channel'
  }
];

export const socialLinks = {
  instagram: 'https://instagram.com',
  youtube: 'https://youtube.com',
  facebook: 'https://facebook.com',
  whatsapp: 'https://wa.me/918600671512'
};
