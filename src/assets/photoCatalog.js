// Comprehensive & Dynamic Photo Asset Catalog for VKVV Pandit
// Automatically indexes and categorizes authentic ceremony photos from /Photos

export const photoCategories = [
  { id: 'all', label: 'All Curated Moments', countLabel: 'All' },
  { id: 'vastushanti', label: 'Griha Pravesh & Vastu', countLabel: 'Vastu' },
  { id: 'navchandi', label: 'Nav Chandi & Maha Yajna', countLabel: 'Havan' },
  { id: 'satkar', label: 'Vedic Honors & Felicitations', countLabel: 'Satkar' },
  { id: 'heritage', label: 'Spiritual Lineage & Puja', countLabel: 'Heritage' }
];

export const allPhotoAssets = [
  // --- Griha Pravesh & Vastu Shanti ---
  {
    id: 'vs-1',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-51-19.jpg',
    category: 'vastushanti',
    title: 'Vastu Purusha Havan & Altar Preparation',
    location: 'Sacred Household Vidhi',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'vs-2',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-52-18.jpg',
    category: 'vastushanti',
    title: 'Griha Pravesh Kalash Sthapana',
    location: 'Family Milestone',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'vs-3',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-52-36.jpg',
    category: 'vastushanti',
    title: 'Ghee Ahuti & Agni Hotra Puja',
    location: 'Vedic Energy Cleansing',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'vs-4',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-52-05.jpg',
    category: 'vastushanti',
    title: 'Navagraha Mandala Sanctification',
    location: 'Auspicious Threshold',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'vs-5',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-52-16.jpg',
    category: 'vastushanti',
    title: 'Panchamrut Abhishek & Sankalp',
    location: 'Griha Shanti Vidhi',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'vs-6',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-52-19.jpg',
    category: 'vastushanti',
    title: 'Purnahuti & Mangal Aarti',
    location: 'Sacred Completion',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'vs-7',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-53-00.jpg',
    category: 'vastushanti',
    title: 'Toran & Dwar Shanti Puja',
    location: 'New Residence Blessing',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'vs-8',
    src: '/Photos/Vastushanti/photo_2026-08-03_05-53-04.jpg',
    category: 'vastushanti',
    title: 'Family Ashirwad & Vedic Blessings',
    location: 'Vedic Tradition',
    aspect: 'landscape',
    featured: false
  },

  // --- Nav Chandi & Maha Yajna ---
  {
    id: 'nc-1',
    src: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-01.jpg',
    category: 'navchandi',
    title: 'Nav Chandi Maha Yajna Kund',
    location: 'Devi Aradhana',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'nc-2',
    src: '/Photos/Navchandi pooja/photo_2026-08-03_05-53-05.jpg',
    category: 'navchandi',
    title: 'Chandi Paat Vedic Recitation',
    location: 'Divine Grace Invocation',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'nc-3',
    src: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-37.jpg',
    category: 'navchandi',
    title: 'Durga Saptashati Samputit Havan',
    location: 'Spiritual Energy Purification',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'nc-4',
    src: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-56.jpg',
    category: 'navchandi',
    title: 'Kumkum & Pushpa Archana',
    location: 'Maha Puja Vidhi',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'nc-5',
    src: '/Photos/Navchandi pooja/photo_2026-08-03_05-52-58.jpg',
    category: 'navchandi',
    title: 'Brahmin Varana & Swasti Vachan',
    location: 'Yajna Mandala',
    aspect: 'portrait',
    featured: false
  },

  // --- Vedic Honors & Felicitations (Satkar) ---
  {
    id: 'st-1',
    src: '/Photos/Satkar/Kishorji Vyas 1.jpg',
    category: 'satkar',
    title: 'VKVV Pandit Vedic Lineage at Spiritual Sabha',
    location: 'Vedic Honor & Sabha',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'st-2',
    src: '/Photos/Satkar/photo_2026-08-03_05-53-15.jpg',
    category: 'satkar',
    title: 'Spiritual Felicitation & Shawl Offering',
    location: 'Community Ceremony',
    aspect: 'landscape',
    featured: true
  },
  {
    id: 'st-3',
    src: '/Photos/Satkar/photo_2026-08-03_05-53-34.jpg',
    category: 'satkar',
    title: 'Dharma & Sanskar Honor Ceremony',
    location: 'Institutional Trust',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'st-4',
    src: '/Photos/Satkar/photo_2026-08-03_05-53-59.jpg',
    category: 'satkar',
    title: 'Vedic Scholar Recognition Award',
    location: 'Prestigious Sabha',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'st-5',
    src: '/Photos/Satkar/photo_2026-08-03_05-51-12.jpg',
    category: 'satkar',
    title: 'Distinguished Guest Blessing',
    location: 'Spiritual Conclave',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'st-6',
    src: '/Photos/Satkar/photo_2026-08-03_05-51-31.jpg',
    category: 'satkar',
    title: 'Devotional Assembly Honor',
    location: 'Temple Felicitation',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'st-7',
    src: '/Photos/Satkar/photo_2026-08-03_05-51-33.jpg',
    category: 'satkar',
    title: 'Brahmarshi Samman Moment',
    location: 'Vedic Heritage',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'st-8',
    src: '/Photos/Satkar/photo_2026-08-03_05-52-40.jpg',
    category: 'satkar',
    title: 'Community Blessing Assembly',
    location: 'Utsav Celebration',
    aspect: 'landscape',
    featured: false
  },

  // --- Spiritual Lineage & Puja (Heritage / Sacred Moments) ---
  {
    id: 'sm-1',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-30.jpg',
    category: 'heritage',
    title: 'Deepa Jyoti & Divine Altar Sanctum',
    location: 'Vedic Household Harmony',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'sm-2',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-42.jpg',
    category: 'heritage',
    title: 'Authentic Samagri & Pushpa Arrangement',
    location: 'Pure Ritual Preparation',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'sm-3',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-44.jpg',
    category: 'heritage',
    title: 'Sacred Sankalp & Gotra Invocation',
    location: 'Devotional Presence',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'sm-4',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-45.jpg',
    category: 'heritage',
    title: 'Shree Ganapati Atharvashirsha Paat',
    location: 'Holy Vibration',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'sm-5',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-47.jpg',
    category: 'heritage',
    title: 'Mangala Aarti & Camphor Illumination',
    location: 'Family Peace',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'sm-6',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-49.jpg',
    category: 'heritage',
    title: 'Goddess Lakshmi Panchopachara Vidhi',
    location: 'Prosperity & Abundance',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'sm-7',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-51.jpg',
    category: 'heritage',
    title: 'Vedic Shanti Mantra Chanting',
    location: 'Universal Harmony',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'sm-8',
    src: '/Photos/Sacred Memories/photo_2026-08-24_06-26-52.jpg',
    category: 'heritage',
    title: 'Prasad Blessing & Family Gratitude',
    location: 'Divine Closure',
    aspect: 'landscape',
    featured: false
  },

  // --- Own Self & Lineage ---
  {
    id: 'os-1',
    src: '/Photos/Own self/photo_2026-08-03_05-51-45.jpg',
    category: 'heritage',
    title: 'Acharya in Devotional Dhyana',
    location: 'Spiritual Dedication',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'os-2',
    src: '/Photos/Own self/photo_2026-08-03_05-51-59.jpg',
    category: 'heritage',
    title: 'Vedic Scripture Study & Mantrik Purity',
    location: 'Gurukul Discipline',
    aspect: 'landscape',
    featured: false
  },
  {
    id: 'os-3',
    src: '/Photos/Own self/photo_2026-08-03_05-52-06.jpg',
    category: 'heritage',
    title: 'Sacred Ritual Preparation & Focus',
    location: 'Devotional Presence',
    aspect: 'portrait',
    featured: false
  },
  {
    id: 'os-4',
    src: '/Photos/Own self/photo_2026-08-03_05-52-12.jpg',
    category: 'heritage',
    title: 'Acharya Guiding Family Puja',
    location: 'Compassionate Guidance',
    aspect: 'landscape',
    featured: false
  }
];
