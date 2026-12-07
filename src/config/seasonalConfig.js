/**
 * Automated Hindu Seasonal Calendar & Active Offer Configuration
 * ───────────────────────────────────────────────────────────────
 * Single source of truth for:
 *  1. Current Promotional Offer (e.g. "60% OFF on Your First Puja")
 *  2. Automatic Festival & Season Detection (2026–2030+)
 *  3. Trilingual (EN / HI / MR) Hero, Featured Pujas, Quick Booking & Pricing Copy
 */

export const ACTIVE_OFFER = {
  id: 'first-puja-60',
  enabled: true,
  discountPercent: 60,
  badgeText: {
    en: '60% OFF',
    hi: '60% छूट',
    mr: '६०% सूट'
  },
  navLabel: {
    en: '60% OFF Offer',
    hi: '60% छूट ऑफ़र',
    mr: '६०% सूट ऑफर'
  },
  title: {
    en: '60% OFF on Your First Puja',
    hi: 'आपकी पहली पूजा पर 60% की विशेष छूट',
    mr: 'तुमच्या पहिल्या पूजेवर ६०% विशेष सूट'
  },
  subtitle: {
    en: 'Exclusively for NRIs Worldwide • Live, Step-by-Step Pandit Guidance',
    hi: 'विशेष रूप से विश्वभर के NRI परिवारों के लिए • लाइव चरणबद्ध पंडित मार्गदर्शन',
    mr: 'विशेषतः जगभरातील NRI कुटुंबांसाठी • थेट टप्प्याटप्प्याने गुरुजींचे मार्गदर्शन'
  },
  tagline: {
    en: "Don't Just Achieve Milestones Abroad, Bless Them the Traditional Way.",
    hi: 'विदेश में केवल सफलता ही न पाएं, उसे पारंपरिक वैदिक आशीर्वाद से पावन बनाएं।',
    mr: 'परदेशात केवळ यशच मिळवू नका, तर त्याला पारंपरिक वैदिक आशीर्वादाने पावन करा.'
  },
  posterImage: '/images/nri-first-puja-offer.jpg',
  whatsappMsg:
    'Namaste VKVV Pandit. I would like to claim the 60% OFF First Puja offer for NRIs and book a live guided puja.'
};

/**
 * Date windows (inclusive YYYY-MM-DD in IST) for each Hindu festival season.
 * Outside explicit festival windows, the site automatically shows the 'evergreen'
 * NRI Sacred Milestones + 60% OFF First Puja experience.
 */
export const SEASON_WINDOWS = [
  // 2026
  { seasonId: 'makar-sankranti', start: '2026-01-05', end: '2026-01-16' },
  { seasonId: 'mahashivratri', start: '2026-02-04', end: '2026-02-16' },
  { seasonId: 'holi', start: '2026-02-22', end: '2026-03-05' },
  { seasonId: 'gudhi-padwa', start: '2026-03-10', end: '2026-03-26' },
  { seasonId: 'ram-navami', start: '2026-03-27', end: '2026-04-04' },
  { seasonId: 'shravan', start: '2026-07-29', end: '2026-08-28' },
  { seasonId: 'janmashtami', start: '2026-08-29', end: '2026-09-05' },
  { seasonId: 'ganpati', start: '2026-09-06', end: '2026-09-25' },
  { seasonId: 'pitru-paksha', start: '2026-09-26', end: '2026-10-10' },
  { seasonId: 'navratri', start: '2026-10-11', end: '2026-10-21' },
  { seasonId: 'diwali', start: '2026-10-28', end: '2026-11-12' },

  // 2027
  { seasonId: 'makar-sankranti', start: '2027-01-05', end: '2027-01-16' },
  { seasonId: 'mahashivratri', start: '2027-02-24', end: '2027-03-07' },
  { seasonId: 'holi', start: '2027-03-11', end: '2027-03-23' },
  { seasonId: 'gudhi-padwa', start: '2027-03-29', end: '2027-04-14' },
  { seasonId: 'ram-navami', start: '2027-04-15', end: '2027-04-22' },
  { seasonId: 'shravan', start: '2027-07-19', end: '2027-08-17' },
  { seasonId: 'janmashtami', start: '2027-08-18', end: '2027-08-26' },
  { seasonId: 'ganpati', start: '2027-08-27', end: '2027-09-15' },
  { seasonId: 'pitru-paksha', start: '2027-09-16', end: '2027-09-30' },
  { seasonId: 'navratri', start: '2027-10-01', end: '2027-10-11' },
  { seasonId: 'diwali', start: '2027-10-19', end: '2027-11-02' },

  // 2028
  { seasonId: 'makar-sankranti', start: '2028-01-05', end: '2028-01-16' },
  { seasonId: 'mahashivratri', start: '2028-02-12', end: '2028-02-24' },
  { seasonId: 'holi', start: '2028-03-01', end: '2028-03-12' },
  { seasonId: 'gudhi-padwa', start: '2028-03-18', end: '2028-04-03' },
  { seasonId: 'ram-navami', start: '2028-04-04', end: '2028-04-11' },
  { seasonId: 'shravan', start: '2028-07-07', end: '2028-08-05' },
  { seasonId: 'janmashtami', start: '2028-08-06', end: '2028-08-14' },
  { seasonId: 'ganpati', start: '2028-08-15', end: '2028-09-02' },
  { seasonId: 'pitru-paksha', start: '2028-09-03', end: '2028-09-18' },
  { seasonId: 'navratri', start: '2028-09-19', end: '2028-09-29' },
  { seasonId: 'diwali', start: '2028-10-07', end: '2028-10-21' },

  // 2029
  { seasonId: 'makar-sankranti', start: '2029-01-05', end: '2029-01-16' },
  { seasonId: 'mahashivratri', start: '2029-02-01', end: '2029-02-12' },
  { seasonId: 'holi', start: '2029-02-18', end: '2029-03-01' },
  { seasonId: 'gudhi-padwa', start: '2029-03-07', end: '2029-03-23' },
  { seasonId: 'ram-navami', start: '2029-03-24', end: '2029-04-01' },
  { seasonId: 'shravan', start: '2029-07-27', end: '2029-08-24' },
  { seasonId: 'janmashtami', start: '2029-08-25', end: '2029-09-02' },
  { seasonId: 'ganpati', start: '2029-09-03', end: '2029-09-21' },
  { seasonId: 'pitru-paksha', start: '2029-09-22', end: '2029-10-06' },
  { seasonId: 'navratri', start: '2029-10-08', end: '2029-10-18' },
  { seasonId: 'diwali', start: '2029-10-25', end: '2029-11-09' },

  // 2030
  { seasonId: 'makar-sankranti', start: '2030-01-05', end: '2030-01-16' },
  { seasonId: 'mahashivratri', start: '2030-02-20', end: '2030-03-03' },
  { seasonId: 'holi', start: '2030-03-09', end: '2030-03-20' },
  { seasonId: 'gudhi-padwa', start: '2030-03-26', end: '2030-04-11' },
  { seasonId: 'ram-navami', start: '2030-04-12', end: '2030-04-19' },
  { seasonId: 'shravan', start: '2030-07-16', end: '2030-08-14' },
  { seasonId: 'janmashtami', start: '2030-08-15', end: '2030-08-22' },
  { seasonId: 'ganpati', start: '2030-08-23', end: '2030-09-11' },
  { seasonId: 'pitru-paksha', start: '2030-09-12', end: '2030-09-26' },
  { seasonId: 'navratri', start: '2030-09-27', end: '2030-10-07' },
  { seasonId: 'diwali', start: '2030-10-16', end: '2030-10-30' }
];

export const SEASONS = {
  evergreen: {
    id: 'evergreen',
    isFestival: false,
    emoji: '🪔',
    accentColor: '#F59E0B',
    posterImage: '/images/nri-first-puja-offer.jpg',
    spotlightRoute: '/pricing',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Ganpati Atharva Shirsha Path.png',
      '/ritule-photo/Mahashiv Ratri.png',
      '/ritule-photo/Shanti Path.png',
      '/ritule-photo/Ram Raksha Path.png',
      '/ritule-photo/Vastushanti.png',
      '/ritule-photo/Satynarayan.png'
    ],
    label: {
      en: 'NRI Sacred Milestones Season',
      hi: 'विश्वस्तरीय NRI पावन अनुष्ठान',
      mr: 'जागतिक NRI शुभ विधी पर्व'
    },
    hero: {
      en: {
        badge: '✈️ Exclusively for NRIs Worldwide • 60% OFF First Puja',
        title: 'Make Your Next Big Moment — a Sacred One.',
        subtitle:
          'Living abroad? You can still perform powerful Hindu Pujas at home — with our live, step-by-step guidance in English, Marathi & Hindi.',
        ctaWhatsApp: 'Book on WhatsApp (+91 8600671512)',
        whatsappText:
          'Namaste VKVV Pandit. I would like to claim the 60% OFF First Puja offer and book a live guided puja at home.',
        pricingBtn: 'View 60% OFF Offer & Dakshina',
        quickTitle: 'Book Your Sacred Puja & Muhurat',
        quickBadge: '60% OFF First Puja',
        defaultRitual: 'Ganpati Abhishek (New Beginnings)',
        options: [
          'Ganpati Abhishek (New Beginnings)',
          'Rudra Abhishek (Inner Peace & Strength)',
          'Shanti Path (Home Harmony & Well-being)',
          'Ram Raksha Path (Courage & Protection)',
          'Griha Pravesh & Vastu Shanti',
          'Shri Satyanarayan Puja & Katha',
          'Janmotsav / Birthday Pooja'
        ]
      },
      hi: {
        badge: '✈️ विशेष रूप से विश्वभर के NRIs के लिए • पहली पूजा पर 60% छूट',
        title: 'अपने अगले शुभ अवसर को — एक पावन अनुष्ठान बनाएं।',
        subtitle:
          'विदेश में रहते हुए भी आप घर पर शक्तिशाली वैदिक पूजा कर सकते हैं — हमारे लाइव, चरण-दर-चरण मार्गदर्शन के साथ।',
        ctaWhatsApp: 'WhatsApp पर बुक करें (+91 8600671512)',
        whatsappText:
          'नमस्ते VKVV पंडित जी। मैं पहली पूजा पर 60% छूट ऑफ़र के साथ लाइव वीडियो पूजा बुक करना चाहता हूँ।',
        pricingBtn: '60% छूट ऑफ़र व दक्षिणा देखें',
        quickTitle: 'शुभ मुहूर्त व पूजा परामर्श लें',
        quickBadge: 'पहली पूजा 60% छूट',
        defaultRitual: 'गणपति अभिषेक (नए कार्य की सफलता)',
        options: [
          'गणपति अभिषेक (नए कार्य की सफलता)',
          'रुद्राभिषेक (मानसिक शांति व आरोग्य)',
          'शांति पाठ (गृह शांति व समृद्धि)',
          'राम रक्षा पाठ (रक्षा व साहस)',
          'गृह प्रवेश एवं वास्तु शांति',
          'श्री सत्यनारायण पूजा एवं कथा',
          'जन्मोत्सव / जन्मदिन पूजा'
        ]
      },
      mr: {
        badge: '✈️ विशेषतः जगभरातील NRIs साठी • पहिल्या पूजेवर ६०% सूट',
        title: 'तुमचा पुढचा मोठा टप्पा — एका पवित्र विधीने साजरा करा.',
        subtitle:
          'परदेशात राहूनही तुम्ही घरी प्रभावी हिंदू पूजा करू शकता — आमच्या थेट, टप्प्याटप्प्याने मार्गदर्शनासह.',
        ctaWhatsApp: 'WhatsApp वर बुक करा (+91 8600671512)',
        whatsappText:
          'नमस्कार VKVV गुरुजी. मला पहिल्या पूजेवर ६०% सूट ऑफर अंतर्गत थेट व्हिडिओ पूजा बुक करायची आहे.',
        pricingBtn: '६०% सूट ऑफर व दक्षिणा पहा',
        quickTitle: 'शुभ मुहूर्त व पूजेसाठी सल्ला घ्या',
        quickBadge: 'पहिल्या पूजेवर ६०% सूट',
        defaultRitual: 'गणपती अभिषेक (नवीन कार्याची सुरुवात)',
        options: [
          'गणपती अभिषेक (नवीन कार्याची सुरुवात)',
          'रुद्राभिषेक (मनःशांती व तणावमुक्ती)',
          'शांती पाठ (सौख्य व कौटुंबिक कल्याण)',
          'रामरक्षा पाठ (धैर्य, संरक्षण व कृपा)',
          'गृहप्रवेश व वास्तुशांती',
          'श्री सत्यनारायण पूजा व कथा',
          'जन्मोत्सव / वाढदिवस पूजा'
        ]
      }
    },
    featuredPujas: [
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'For a successful new beginning (job, home, business or any new venture)',
          hi: 'नए कार्य, नौकरी, घर या व्यवसाय की सफल शुरुआत के लिए',
          mr: 'नोकरी, घर, व्यवसाय किंवा नवीन उपक्रमाच्या यशस्वी सुरुवातीसाठी'
        }
      },
      {
        id: 'rudra-abhishek',
        route: '/ritual/rudra-abhishek',
        img: '/ritule-photo/Mahashiv Ratri.png',
        title: { en: 'Rudra Abhishek', hi: 'रुद्राभिषेक', mr: 'रुद्राभिषेक' },
        desc: {
          en: 'For inner peace, mental strength and freedom from stress',
          hi: 'आंतरिक शांति, मानसिक शक्ति एवं तनाव से मुक्ति के लिए',
          mr: 'आंतरिक शांती, मानसिक बळ आणि तणावापासून मुक्तीसाठी'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'For harmony, positivity and family well-being',
          hi: 'पारिवारिक सौहार्द, सकारात्मकता एवं कल्याण के लिए',
          mr: 'सौख्य, सकारात्मकता आणि कौटुंबिक कल्याणासाठी'
        }
      },
      {
        id: 'ram-raksha',
        route: '/ritual/ram-raksha',
        img: '/ritule-photo/Ram Raksha Path.png',
        title: { en: 'Ram Raksha Path', hi: 'राम रक्षा पाठ', mr: 'रामरक्षा पाठ' },
        desc: {
          en: 'For courage, protection and divine support for you and your family',
          hi: 'साहस, सुरक्षा एवं परिवार पर दिव्य कृपा के लिए',
          mr: 'तुमच्या व कुटुंबाच्या धैर्य, संरक्षण आणि ईश्वरीय आशीर्वादासाठी'
        }
      }
    ]
  },

  ganpati: {
    id: 'ganpati',
    isFestival: true,
    emoji: '🐘',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Ganesh Uthsav.png',
    spotlightRoute: '/ganpati',
    featuredComponent: 'ganpati',
    priorityServiceImgs: [
      '/ritule-photo/Ganesh Uthsav.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png',
      '/ritule-photo/Satynarayan.png',
      '/ritule-photo/Shanti Path.png'
    ],
    label: {
      en: 'Ganeshotsav / Ganpati Pujan Season',
      hi: 'गणेशोत्सव / गणपति पूजन पर्व',
      mr: 'गणेशोत्सव / गणपती पूजन पर्व'
    },
    hero: {
      en: {
        badge: '🐘 Ganeshotsav Season Active • 60% OFF First Puja',
        title: 'Welcome Lord Ganesha Home — Live Vedic Sthapana & Aarti',
        subtitle:
          'Celebrate Ganesh Chaturthi & Ganeshotsav abroad with authentic Prana Pratishtha, Atharvashirsha Path & Visarjan Vidhi guided 1-on-1 live.',
        ctaWhatsApp: 'Book Ganpati Puja on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Ganeshotsav Sthapana / Ganpati Puja with live video guidance.',
        pricingBtn: 'View Ganeshotsav Offer & Dakshina',
        quickTitle: 'Consult on Ganeshotsav Muhurat',
        quickBadge: 'Ganpati Season',
        defaultRitual: 'Ganesh Sthapana & Prana Pratishtha',
        options: [
          'Ganesh Sthapana & Prana Pratishtha',
          'Ganpati Atharva Shirsha Path',
          'Ganesh Visarjan & Uttar Puja',
          'Ganpati Abhishek (New Beginnings)',
          'Shri Satyanarayan Puja & Katha',
          'Griha Pravesh & Vastu Shanti'
        ]
      },
      hi: {
        badge: '🐘 पावन गणेशोत्सव पर्व • पहली पूजा पर 60% छूट',
        title: 'घर पर करें श्री गणेश स्थापना — विश्वभर में लाइव वैदिक मार्गदर्शन',
        subtitle:
          'विदेश में रहकर भी संपूर्ण प्राण-प्रतिष्ठा, अथर्वशीर्ष पाठ एवं विसर्जन विधि के साथ पावन गणेशोत्सव मनाएं।',
        ctaWhatsApp: 'WhatsApp पर गणपति पूजा बुक करें',
        whatsappText:
          'नमस्ते VKVV पंडित जी। मैं गणेशोत्सव स्थापना व पूजन के लिए लाइव वीडियो मार्गदर्शन बुक करना चाहता हूँ।',
        pricingBtn: 'गणेशोत्सव ऑफ़र व दक्षिणा देखें',
        quickTitle: 'गणेश स्थापना शुभ मुहूर्त जानें',
        quickBadge: 'गणेशोत्सव विशेष',
        defaultRitual: 'गणेश स्थापना एवं प्राण-प्रतिष्ठा',
        options: [
          'गणेश स्थापना एवं प्राण-प्रतिष्ठा',
          'गणपति अथर्वशीर्ष पाठ',
          'गणेश विसर्जन एवं उत्तर पूजा',
          'गणपति अभिषेक',
          'श्री सत्यनारायण पूजा एवं कथा'
        ]
      },
      mr: {
        badge: '🐘 मंगलमय गणेशोत्सव पर्व • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी करा श्री गणेश प्रतिष्ठापना — थेट लाईव्ह वैदिक मार्गदर्शन',
        subtitle:
          'परदेशात राहूनही शास्त्रोक्त प्राणप्रतिष्ठा, अथर्वशीर्ष आवर्तन आणि उत्तरपूजेसह अस्सल गणेशोत्सव साजरा करा.',
        ctaWhatsApp: 'WhatsApp वर गणपती पूजा बुक करा',
        whatsappText:
          'नमस्कार VKVV गुरुजी. मला गणेशोत्सव प्रतिष्ठापना आणि पूजेसाठी थेट व्हिडिओ मार्गदर्शन बुक करायचे आहे.',
        pricingBtn: 'गणेशोत्सव ऑफर व दक्षिणा पहा',
        quickTitle: 'गणेश स्थापना मुहूर्त व सल्ला',
        quickBadge: 'गणेशोत्सव विशेष',
        defaultRitual: 'श्री गणेश प्रतिष्ठापना व आरती',
        options: [
          'श्री गणेश प्रतिष्ठापना व आरती',
          'गणपती अथर्वशीर्ष पठण',
          'गणेश विसर्जन व उत्तरपूजा',
          'गणपती अभिषेक',
          'श्री सत्यनारायण पूजा व कथा'
        ]
      }
    },
    featuredPujas: [
      {
        id: 'ganpati',
        route: '/ganpati',
        img: '/ritule-photo/Ganesh Uthsav.png',
        title: { en: 'Ganesh Sthapana', hi: 'गणेश स्थापना', mr: 'गणेश प्रतिष्ठापना' },
        desc: {
          en: 'Complete Prana Pratishtha, Shodashopachara Puja & Aarti',
          hi: 'संपूर्ण प्राण-प्रतिष्ठा, षोडशोपचार पूजा एवं आरती',
          mr: 'संपूर्ण प्राणप्रतिष्ठा, षोडशोपचार पूजा व आरती'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Atharvashirsha Path', hi: 'अथर्वशीर्ष पाठ', mr: 'अथर्वशीर्ष पठण' },
        desc: {
          en: 'Sacred Ganpati Abhishek & Atharvashirsha chanting for wisdom',
          hi: 'बुद्धि, सफलता और विघ्नहर्ता कृपा हेतु अथर्वशीर्ष पाठ',
          mr: 'विघ्नहर्त्याच्या कृपेसाठी अभिषेक व अथर्वशीर्ष आवर्तन'
        }
      },
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Auspicious family thanksgiving ritual during Ganeshotsav',
          hi: 'गणेशोत्सव में पारिवारिक सुख-समृद्धि हेतु सत्यनारायण कथा',
          mr: 'गणेशोत्सवातील कौटुंबिक मंगलमय सत्यनारायण महापूजा'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Vedic mantras for harmony, positivity and home blessings',
          hi: 'घर में शांति एवं सकारात्मक ऊर्जा हेतु वैदिक मंत्र',
          mr: 'घरातील शांतता आणि सकारात्मक ऊर्जेसाठी शांती पाठ'
        }
      }
    ]
  },

  navratri: {
    id: 'navratri',
    isFestival: true,
    emoji: '🔱',
    accentColor: '#DC2626',
    posterImage: '/ritule-photo/Navratri pooja.png',
    spotlightRoute: '/navratri',
    featuredComponent: 'navratri',
    priorityServiceImgs: [
      '/ritule-photo/Navratri pooja.png',
      '/ritule-photo/Navchandi.png',
      '/ritule-photo/Shanti Path.png',
      '/ritule-photo/Ram Raksha Path.png'
    ],
    label: {
      en: 'Sharad Navratri & Navchandi Season',
      hi: 'शारदीय नवरात्रि व नवचंडी पर्व',
      mr: 'शारदीय नवरात्र व नवचंडी पर्व'
    },
    hero: {
      en: {
        badge: '🔱 Navratri Maha Utsav Active • 60% OFF First Puja',
        title: 'Perform Navratri Ghatasthapana — Live Guided Worldwide',
        subtitle:
          'Invite Maa Durga’s blessings with live 1-on-1 Ghatasthapana guidance or Durga Saptashati & Navchandi Path performed on your family Gotra.',
        ctaWhatsApp: 'Book Navratri Puja on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Navratri Ghatasthapana / Durga Saptashati Path with live guidance.',
        pricingBtn: 'View Navratri Offer & Dakshina',
        quickTitle: 'Consult on Navratri Ghatasthapana',
        quickBadge: 'Navratri Season',
        defaultRitual: 'Navratri Ghatasthapana & Devi Puja',
        options: [
          'Navratri Ghatasthapana & Devi Puja',
          'Durga Saptashati Path (700 Shlokas)',
          'Navchandi Maha Yagna & Havan',
          'Kanya Pujan & Ashtami Havan',
          'Ganpati Abhishek',
          'Shanti Path'
        ]
      },
      hi: {
        badge: '🔱 पावन नवरात्रि महाउत्सव • पहली पूजा पर 60% छूट',
        title: 'घर पर करें नवरात्रि घटस्थापना — लाइव वैदिक मार्गदर्शन',
        subtitle:
          'मां दुर्गा की कृपा हेतु घटस्थापना का लाइव 1-ऑन-1 मार्गदर्शन या सगोत्र संकल्प से दुर्गा सप्तशती व नवचंडी पाठ कराएं।',
        ctaWhatsApp: 'WhatsApp पर नवरात्रि पूजा बुक करें',
        whatsappText:
          'नमस्ते VKVV पंडित जी। मैं नवरात्रि घटस्थापना / दुर्गा सप्तशती पाठ हेतु लाइव मार्गदर्शन बुक करना चाहता हूँ।',
        pricingBtn: 'नवरात्रि ऑफ़र व दक्षिणा देखें',
        quickTitle: 'घटस्थापना मुहूर्त व पूजा परामर्श',
        quickBadge: 'नवरात्रि विशेष',
        defaultRitual: 'नवरात्रि घटस्थापना एवं देवी पूजन',
        options: [
          'नवरात्रि घटस्थापना एवं देवी पूजन',
          'दुर्गा सप्तशती पाठ (700 श्लोक)',
          'नवचंडी महायज्ञ एवं हवन',
          'अष्टमी हवन एवं कन्या पूजन'
        ]
      },
      mr: {
        badge: '🔱 पावन नवरात्र महाउत्सव • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी करा नवरात्र घटस्थापना — थेट लाईव्ह वैदिक मार्गदर्शन',
        subtitle:
          'आदिमाया जगदंबेच्या कृपेसाठी थेट १-ऑन-१ घटस्थापना मार्गदर्शन किंवा कुटुंबाच्या नावे दुर्गा सप्तशती व नवचंडी पाठ करा.',
        ctaWhatsApp: 'WhatsApp वर नवरात्र पूजा बुक करा',
        whatsappText:
          'नमस्कार VKVV गुरुजी. मला नवरात्र घटस्थापना व दुर्गा सप्तशती पाठासाठी मार्गदर्शन बुक करायचे आहे.',
        pricingBtn: 'नवरात्र ऑफर व दक्षिणा पहा',
        quickTitle: 'घटस्थापना मुहूर्त व सल्ला',
        quickBadge: 'नवरात्र विशेष',
        defaultRitual: 'नवरात्र घटस्थापना व देवी पूजन',
        options: [
          'नवरात्र घटस्थापना व देवी पूजन',
          'दुर्गा सप्तशती पाठ',
          'नवचंडी महायज्ञ व हवन',
          'अष्टमी होम व कन्या पूजन'
        ]
      }
    },
    featuredPujas: [
      {
        id: 'navratri',
        route: '/navratri',
        img: '/ritule-photo/Navratri pooja.png',
        title: { en: 'Ghatasthapana Puja', hi: 'घटस्थापना पूजा', mr: 'घटस्थापना पूजा' },
        desc: {
          en: 'Live step-by-step Kalash Sthapana & daily Devi Aarti',
          hi: 'लाइव कलश स्थापना एवं दैनिक मां दुर्गा आराधना',
          mr: 'थेट कलश स्थापना व नित्य देवी आरती मार्गदर्शन'
        }
      },
      {
        id: 'nav-chandi-pooja',
        route: '/ritual/nav-chandi-pooja',
        img: '/ritule-photo/Navchandi.png',
        title: { en: 'Navchandi & Saptashati', hi: 'नवचंडी व सप्तशती', mr: 'नवचंडी व सप्तशती' },
        desc: {
          en: 'Complete 700-verse Durga Saptashati & Navchandi Havan',
          hi: 'संपूर्ण 700 श्लोक दुर्गा सप्तशती पाठ एवं महायज्ञ',
          mr: 'संपूर्ण ७०० श्लोक दुर्गा सप्तशती व नवचंडी महायज्ञ'
        }
      },
      {
        id: 'ram-raksha',
        route: '/ritual/ram-raksha',
        img: '/ritule-photo/Ram Raksha Path.png',
        title: { en: 'Ram Raksha Path', hi: 'राम रक्षा पाठ', mr: 'रामरक्षा पाठ' },
        desc: {
          en: 'For courage, protection & Dussehra Vijayadashami blessings',
          hi: 'साहस, सुरक्षा एवं विजयादशमी आशीर्वाद हेतु पाठ',
          mr: 'धैर्य, संरक्षण आणि विजयादशमीच्या शुभ आशीर्वादासाठी'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Vedic peace mantras for household harmony',
          hi: 'पारिवारिक शांति एवं सकारात्मकता हेतु वैदिक पाठ',
          mr: 'घरातील शांतता आणि सौख्यासाठी वैदिक शांती पाठ'
        }
      }
    ]
  },

  diwali: {
    id: 'diwali',
    isFestival: true,
    emoji: '🪔',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Diwali Pooja.png',
    spotlightRoute: '/diwali',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Diwali Pooja.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png',
      '/ritule-photo/Satynarayan.png',
      '/ritule-photo/Vastushanti.png'
    ],
    label: {
      en: 'Diwali Mahalakshmi Puja Season',
      hi: 'दीपावली महालक्ष्मी पूजा पर्व',
      mr: 'दिवाळी महालक्ष्मी पूजा पर्व'
    },
    hero: {
      en: {
        badge: '🪔 Diwali Maha Lakshmi Season • 60% OFF First Puja',
        title: 'Perform Diwali Lakshmi Puja at Home — Guided Live Worldwide',
        subtitle:
          'Authentic Vedic Lakshmi-Ganesh Puja, Shri Suktam & Chopda Pujan with live 1-on-1 Pandit guidance matching your local timezone.',
        ctaWhatsApp: 'Book Diwali Lakshmi Puja',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Diwali Lakshmi Puja with live guidance.',
        pricingBtn: 'View Diwali Offer & Dakshina',
        quickTitle: 'Consult on Diwali Muhurat & Puja',
        quickBadge: 'Diwali Season',
        defaultRitual: 'Diwali Lakshmi Pooja & Chopda Pujan',
        options: [
          'Diwali Lakshmi Pooja & Chopda Pujan',
          'Dhanteras & Kuber Puja',
          'Bhai Dooj & Govardhan Puja',
          'Ganpati Abhishek',
          'Griha Pravesh & Vastu Shanti'
        ]
      },
      hi: {
        badge: '🪔 शुभ दीपावली पर्व • पहली पूजा पर 60% छूट',
        title: 'घर पर करें दिवाली लक्ष्मी पूजा — विश्वभर में लाइव मार्गदर्शन',
        subtitle:
          'अमावस्या पर शुद्ध वैदिक लक्ष्मी-गणेश पूजन, श्री सूक्त व चोपड़ा पूजन आपके स्थानीय समय अनुसार लाइव मार्गदर्शन के साथ।',
        ctaWhatsApp: 'WhatsApp पर दिवाली पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं दिवाली लक्ष्मी पूजा बुक करना चाहता हूँ।',
        pricingBtn: 'दिवाली ऑफ़र व दक्षिणा देखें',
        quickTitle: 'दिवाली मुहूर्त व पूजा परामर्श',
        quickBadge: 'दिवाली विशेष',
        defaultRitual: 'दिवाली लक्ष्मी पूजा एवं चोपड़ा पूजन',
        options: [
          'दिवाली लक्ष्मी पूजा एवं चोपड़ा पूजन',
          'धनतेरस एवं कुबेर पूजा',
          'गोवर्धन एवं भाई दूज पूजा',
          'गणपति अभिषेक'
        ]
      },
      mr: {
        badge: '🪔 शुभ दिवाळी पर्व • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी करा दिवाळी लक्ष्मी पूजा — जगभरात थेट लाईव्ह मार्गदर्शन',
        subtitle:
          'शास्त्रोक्त लक्ष्मी-कुबेर पूजन, श्री सूक्त पठण आणि चोपडा पूजन तुमच्या स्थानिक वेळेनुसार थेट मार्गदर्शनासह.',
        ctaWhatsApp: 'WhatsApp वर दिवाळी पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला दिवाळी लक्ष्मी पूजा बुक करायची आहे.',
        pricingBtn: 'दिवाळी ऑफर व दक्षिणा पहा',
        quickTitle: 'दिवाळी मुहूर्त व सल्ला',
        quickBadge: 'दिवाळी विशेष',
        defaultRitual: 'दिवाळी लक्ष्मी पूजा व चोपडा पूजन',
        options: [
          'दिवाळी लक्ष्मी पूजा व चोपडा पूजन',
          'धनत्रयोदशी व कुबेर पूजा',
          'भाऊबीज व बलिप्रतिपदा पूजा',
          'गणपती अभिषेक'
        ]
      }
    },
    featuredPujas: [
      {
        id: 'diwali',
        route: '/diwali',
        img: '/ritule-photo/Diwali Pooja.png',
        title: { en: 'Diwali Lakshmi Puja', hi: 'दिवाली लक्ष्मी पूजा', mr: 'दिवाळी लक्ष्मी पूजा' },
        desc: {
          en: 'Shodashopachara Lakshmi-Ganesh Puja & Chopda Pujan on Amavasya',
          hi: 'अमावस्या रात्रि को श्री सूक्त व चोपड़ा पूजन सहित लक्ष्मी पूजा',
          mr: 'अमावास्येला श्री सूक्त व चोपडा पूजनासह लक्ष्मी पूजन'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'Auspicious new Hindu financial year & venture blessings',
          hi: 'नव वर्ष एवं नए व्यवसाय की शुभ शुरुआत के लिए',
          mr: 'नूतन वर्ष व नवीन व्यवसायाच्या शुभ सुरुवातीसाठी'
        }
      },
      {
        id: 'vastu-shanti',
        route: '/ritual/vastu-shanti',
        img: '/ritule-photo/Vastushanti.png',
        title: { en: 'Vastu Shanti', hi: 'वास्तु शांति', mr: 'वास्तुशांती' },
        desc: {
          en: 'Purify and energize your home or office for prosperity',
          hi: 'घर एवं व्यापार स्थल में सुख-समृद्धि के लिए वास्तु शांति',
          mr: 'घर व कार्यालयात समृद्धीसाठी वास्तुशांती पूजन'
        }
      },
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Express family gratitude & invite blessings of Lord Vishnu',
          hi: 'परिवार में सुख-शांति व कृतज्ञता हेतु सत्यनारायण कथा',
          mr: 'कौटुंबिक कृतज्ञता व मांगल्यासाठी सत्यनारायण पूजा'
        }
      }
    ]
  },

  mahashivratri: {
    id: 'mahashivratri',
    isFestival: true,
    emoji: '🔱',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Mahashiv Ratri.png',
    spotlightRoute: '/ritual/rudra-abhishek',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Mahashiv Ratri.png',
      '/ritule-photo/Shanti Path.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png'
    ],
    label: {
      en: 'Mahashivratri & Rudrabhishek Season',
      hi: 'महाशिवरात्रि व रुद्राभिषेक पर्व',
      mr: 'महाशिवरात्री व रुद्राभिषेक पर्व'
    },
    hero: {
      en: {
        badge: '🔱 Mahashivratri Season Active • 60% OFF First Puja',
        title: 'Perform Sacred Rudrabhishek at Home — Live Guided Worldwide',
        subtitle:
          'Experience the spiritual power of Mahashivratri with authentic Vedic Rudra chanting, Bilvarchan & Shanti Path live from your home altar.',
        ctaWhatsApp: 'Book Rudrabhishek on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Mahashivratri Rudrabhishek Puja with live guidance.',
        pricingBtn: 'View Shivratri Offer & Dakshina',
        quickTitle: 'Book Mahashivratri Rudrabhishek',
        quickBadge: 'Shivratri Season',
        defaultRitual: 'Mahashivratri Rudrabhishek Puja',
        options: [
          'Mahashivratri Rudrabhishek Puja',
          'Laghu Rudra & Maha Mrityunjaya Jaap',
          'Shanti Path (Inner Peace & Health)',
          'Ganpati Abhishek'
        ]
      },
      hi: {
        badge: '🔱 पावन महाशिवरात्रि पर्व • पहली पूजा पर 60% छूट',
        title: 'घर पर करें पावन रुद्राभिषेक — विश्वभर में लाइव मार्गदर्शन',
        subtitle:
          'महाशिवरात्रि पर शुद्ध वैदिक रुद्राष्टाध्यायी मंत्रोच्चार, बिल्वार्चन एवं शांति पाठ के साथ भगवान शिव की कृपा प्राप्त करें।',
        ctaWhatsApp: 'WhatsApp पर रुद्राभिषेक बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं महाशिवरात्रि रुद्राभिषेक बुक करना चाहता हूँ।',
        pricingBtn: 'शिवरात्रि ऑफ़र व दक्षिणा देखें',
        quickTitle: 'महाशिवरात्रि रुद्राभिषेक मुहूर्त',
        quickBadge: 'शिवरात्रि विशेष',
        defaultRitual: 'महाशिवरात्रि रुद्राभिषेक पूजा',
        options: [
          'महाशिवरात्रि रुद्राभिषेक पूजा',
          'लघुरुद्र एवं महामृत्युंजय जप',
          'शांति पाठ',
          'गणपति अभिषेक'
        ]
      },
      mr: {
        badge: '🔱 पावन महाशिवरात्री पर्व • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी करा शास्त्रोक्त रुद्राभिषेक — थेट लाईव्ह मार्गदर्शन',
        subtitle:
          'महाशिवरात्रीनिमित्त शुद्ध वैदिक रुद्रपठण, बिल्वार्चन आणि शांती पाठासह महादेवाची कृपा अनुभवा.',
        ctaWhatsApp: 'WhatsApp वर रुद्राभिषेक बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला महाशिवरात्री रुद्राभिषेक बुक करायचा आहे.',
        pricingBtn: 'शिवरात्री ऑफर व दक्षिणा पहा',
        quickTitle: 'महाशिवरात्री रुद्राभिषेक सल्ला',
        quickBadge: 'शिवरात्री विशेष',
        defaultRitual: 'महाशिवरात्री रुद्राभिषेक पूजा',
        options: [
          'महाशिवरात्री रुद्राभिषेक पूजा',
          'लघुरुद्र व महामृत्युंजय जप',
          'शांती पाठ',
          'गणपती अभिषेक'
        ]
      }
    },
    featuredPujas: [
      {
        id: 'rudra-abhishek',
        route: '/ritual/rudra-abhishek',
        img: '/ritule-photo/Mahashiv Ratri.png',
        title: { en: 'Rudra Abhishek', hi: 'रुद्राभिषेक', mr: 'रुद्राभिषेक' },
        desc: {
          en: 'For inner peace, mental strength and Lord Shiva’s blessings',
          hi: 'मानसिक शांति, आरोग्य और शिव कृपा के लिए रुद्राभिषेक',
          mr: 'मनःशांती, आरोग्य आणि शिवकृपेसाठी शास्त्रोक्त रुद्राभिषेक'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Vedic Shanti mantras for harmony & stress-free home energy',
          hi: 'गृह शांति व सकारात्मकता हेतु वैदिक शांति पाठ',
          mr: 'घरातील शांतता आणि तणावमुक्तीसाठी शांती पाठ'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'Begin with Lord Ganesha’s grace for auspiciousness',
          hi: 'शुभ आरंभ और विघ्न निवारण हेतु गणपति अभिषेक',
          mr: 'शुभ कार्याच्या यशस्वीतेसाठी गणपती अभिषेक'
        }
      },
      {
        id: 'ram-raksha',
        route: '/ritual/ram-raksha',
        img: '/ritule-photo/Ram Raksha Path.png',
        title: { en: 'Ram Raksha Path', hi: 'राम रक्षा पाठ', mr: 'रामरक्षा पाठ' },
        desc: {
          en: 'For divine protection, courage & family well-being',
          hi: 'परिवार की सुरक्षा व बल हेतु राम रक्षा पाठ',
          mr: 'कुटुंबाच्या संरक्षणासाठी रामरक्षा स्तोत्र पठण'
        }
      }
    ]
  },

  shravan: {
    id: 'shravan',
    isFestival: true,
    emoji: '🕉️',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Mahashiv Ratri.png',
    spotlightRoute: '/ritual/rudra-abhishek',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Mahashiv Ratri.png',
      '/ritule-photo/Satynarayan.png',
      '/ritule-photo/Shanti Path.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png'
    ],
    label: {
      en: 'Holy Shravan Maas & Somvar Puja Season',
      hi: 'पावन श्रावण मास व रुद्राभिषेक पर्व',
      mr: 'पवित्र श्रावण मास व रुद्राभिषेक पर्व'
    },
    hero: {
      en: {
        badge: '🕉️ Shravan Maas Active • 60% OFF First Puja',
        title: 'Celebrate Holy Shravan at Home — Live Rudrabhishek & Satyanarayan',
        subtitle:
          'Perform Shravan Somvar Rudrabhishek, Shravan Satyanarayan & Shivamuth Puja at home abroad with live 1-on-1 Pandit guidance.',
        ctaWhatsApp: 'Book Shravan Puja on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Shravan Maas Rudrabhishek / Satyanarayan Puja with live guidance.',
        pricingBtn: 'View Shravan Offer & Dakshina',
        quickTitle: 'Book Shravan Somvar / Satyanarayan',
        quickBadge: 'Shravan Maas',
        defaultRitual: 'Shravan Rudra Abhishek',
        options: [
          'Shravan Rudra Abhishek',
          'Shravan Satyanarayan Puja & Katha',
          'Shanti Path',
          'Ganpati Abhishek'
        ]
      },
      hi: {
        badge: '🕉️ पावन श्रावण मास • पहली पूजा पर 60% छूट',
        title: 'श्रावण मास में घर पर करें रुद्राभिषेक व सत्यनारायण पूजा',
        subtitle:
          'श्रावण सोमवार रुद्राभिषेक एवं सावन सत्यनारायण कथा का लाइव 1-ऑन-1 वैदिक मार्गदर्शन घर बैठे प्राप्त करें।',
        ctaWhatsApp: 'WhatsApp पर श्रावण पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं श्रावण मास रुद्राभिषेक / सत्यनारायण पूजा बुक करना चाहता हूँ।',
        pricingBtn: 'श्रावण ऑफ़र व दक्षिणा देखें',
        quickTitle: 'श्रावण पूजा मुहूर्त व सल्ला',
        quickBadge: 'श्रावण विशेष',
        defaultRitual: 'श्रावण रुद्राभिषेक पूजा',
        options: ['श्रावण रुद्राभिषेक पूजा', 'श्री सत्यनारायण पूजा', 'शांति पाठ', 'गणपति अभिषेक']
      },
      mr: {
        badge: '🕉️ पवित्र श्रावण मास • पहिल्या पूजेवर ६०% सूट',
        title: 'श्रावण मासात घरी करा रुद्राभिषेक व सत्यनारायण पूजा',
        subtitle:
          'श्रावण सोमवार रुद्राभिषेक, शिवामूठ व श्रावणी सत्यनारायण पूजेचे घरबसल्या थेट लाईव्ह मार्गदर्शन घ्या.',
        ctaWhatsApp: 'WhatsApp वर श्रावण पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला श्रावण मास रुद्राभिषेक / सत्यनारायण पूजा बुक करायची आहे.',
        pricingBtn: 'श्रावण ऑफर व दक्षिणा पहा',
        quickTitle: 'श्रावण पूजा मुहूर्त व सल्ला',
        quickBadge: 'श्रावण विशेष',
        defaultRitual: 'श्रावण रुद्राभिषेक पूजा',
        options: ['श्रावण रुद्राभिषेक पूजा', 'श्री सत्यनारायण पूजा', 'शांती पाठ', 'गणपती अभिषेक']
      }
    },
    featuredPujas: [
      {
        id: 'rudra-abhishek',
        route: '/ritual/rudra-abhishek',
        img: '/ritule-photo/Mahashiv Ratri.png',
        title: { en: 'Rudra Abhishek', hi: 'रुद्राभिषेक', mr: 'रुद्राभिषेक' },
        desc: {
          en: 'Shravan Somvar Rudrabhishek for inner peace & family grace',
          hi: 'श्रावण सोमवार विशेष रुद्राभिषेक एवं शिव कृपा',
          mr: 'श्रावण सोमवार विशेष रुद्राभिषेक व मनःशांतीसाठी'
        }
      },
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Auspicious Shravan family Katha & Vishnu Aradhana',
          hi: 'श्रावण मास की शुभ पारिवारिक सत्यनारायण कथा',
          mr: 'श्रावणातील कौटुंबिक सत्यनारायण महापूजा व कथा'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Vedic peace chanting for family well-being',
          hi: 'पारिवारिक कल्याण व शांति हेतु वैदिक मंत्र',
          mr: 'कौटुंबिक सौख्यासाठी वैदिक शांती पाठ'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'For successful new ventures, jobs & family beginnings',
          hi: 'नए कार्य एवं सफलता हेतु गणपति अभिषेक',
          mr: 'नवीन कार्याच्या यशस्वी सुरुवातीसाठी गणपती अभिषेक'
        }
      }
    ]
  },

  'pitru-paksha': {
    id: 'pitru-paksha',
    isFestival: true,
    emoji: '🕊️',
    accentColor: '#D4AF37',
    posterImage: '/ritule-photo/Pitru Tarpan.png',
    spotlightRoute: '/ritual/pitru-tarpan',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Pitru Tarpan.png',
      '/ritule-photo/Shraddha.png',
      '/ritule-photo/Shanti Path.png'
    ],
    label: {
      en: 'Pitru Paksha • Shraddha & Tarpan Season',
      hi: 'पितृपक्ष • श्राद्ध एवं तर्पण पर्व',
      mr: 'पितृपक्ष • श्राद्ध व तर्पण पर्व'
    },
    hero: {
      en: {
        badge: '🕊️ Pitru Paksha Active • 60% OFF First Puja',
        title: 'Honor Your Ancestors Abroad — Live Shraddha & Pitru Tarpan',
        subtitle:
          'Perform authentic Pitru Tarpan and Shraddha Vidhi with exact Gotra Sankalpa from home anywhere in the world, guided step-by-step.',
        ctaWhatsApp: 'Book Pitru Tarpan on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Pitru Paksha Shraddha / Pitru Tarpan guidance with our family Gotra.',
        pricingBtn: 'View Pitru Paksha Offer & Dakshina',
        quickTitle: 'Book Pitru Paksha Tithi & Tarpan',
        quickBadge: 'Pitru Paksha',
        defaultRitual: 'Pitru Tarpan Vidhi',
        options: [
          'Pitru Tarpan Vidhi',
          'Shraddha Karma (Mahalaya)',
          'Shanti Path (Ancestral Peace)',
          'Satyanarayan Puja'
        ]
      },
      hi: {
        badge: '🕊️ पावन पितृपक्ष • पहली पूजा पर 60% छूट',
        title: 'विदेश में रहकर भी करें शास्त्रोक्त श्राद्ध व पितृ तर्पण',
        subtitle:
          'सगोत्र संकल्प एवं शुद्ध वैदिक विधि से पूर्वजों के निमित्त तर्पण व श्राद्ध कर्म का लाइव मार्गदर्शन प्राप्त करें।',
        ctaWhatsApp: 'WhatsApp पर तर्पण बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मुझे पितृपक्ष तर्पण व श्राद्ध विधि हेतु मार्गदर्शन चाहिए।',
        pricingBtn: 'पितृपक्ष ऑफ़र व दक्षिणा देखें',
        quickTitle: 'पितृपक्ष तिथि व तर्पण परामर्श',
        quickBadge: 'पितृपक्ष विशेष',
        defaultRitual: 'पितृ तर्पण विधि',
        options: ['पितृ तर्पण विधि', 'श्राद्ध कर्म (महालया)', 'शांति पाठ']
      },
      mr: {
        badge: '🕊️ पवित्र पितृपक्ष • पहिल्या पूजेवर ६०% सूट',
        title: 'परदेशातूनही करा शास्त्रोक्त श्राद्ध व पितृतर्पण विधी',
        subtitle:
          'पूर्वजांप्रती कृतज्ञता व्यक्त करण्यासाठी सगोत्र संकल्पासह घरबसल्या थेट लाईव्ह तर्पण व श्राद्ध मार्गदर्शन घ्या.',
        ctaWhatsApp: 'WhatsApp वर तर्पण बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला पितृपक्ष तर्पण व श्राद्ध विधीसाठी मार्गदर्शन बुक करायचे आहे.',
        pricingBtn: 'पितृपक्ष ऑफर व दक्षिणा पहा',
        quickTitle: 'पितृपक्ष तिथी व तर्पण सल्ला',
        quickBadge: 'पितृपक्ष विशेष',
        defaultRitual: 'पितृतर्पण विधी',
        options: ['पितृतर्पण विधी', 'महालया श्राद्ध विधी', 'शांती पाठ']
      }
    },
    featuredPujas: [
      {
        id: 'pitru-tarpan',
        route: '/ritual/pitru-tarpan',
        img: '/ritule-photo/Pitru Tarpan.png',
        title: { en: 'Pitru Tarpan', hi: 'पितृ तर्पण', mr: 'पितृतर्पण' },
        desc: {
          en: 'Sacred water & sesame offering with exact Gotra Sankalpa',
          hi: 'सगोत्र संकल्प सहित पवित्र जल एवं तिल तर्पण',
          mr: 'सगोत्र संकल्पासह शास्त्रोक्त तीळ-तर्पण विधी'
        }
      },
      {
        id: 'shraddha',
        route: '/ritual/shraddha',
        img: '/ritule-photo/Shraddha.png',
        title: { en: 'Shraddha Vidhi', hi: 'श्राद्ध विधि', mr: 'श्राद्ध विधी' },
        desc: {
          en: 'Honor departed ancestors on their Pitru Paksha Tithi',
          hi: 'पितृपक्ष की तिथि पर शास्त्रोक्त श्राद्ध कर्म',
          mr: 'पितृपक्षातील तिथीवर शास्त्रोक्त श्राद्ध विधी'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Vedic peace chanting for family harmony & ancestral blessings',
          hi: 'पितृ शांति एवं पारिवारिक सुख के लिए वैदिक पाठ',
          mr: 'पितृशांती व कौटुंबिक सौख्यासाठी शांती पाठ'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'Seek blessings for upcoming auspicious family milestones',
          hi: 'आगामी शुभ कार्यों की सफलता हेतु गणपति अभिषेक',
          mr: 'आगामी शुभ कार्यांच्या यशासाठी गणपती अभिषेक'
        }
      }
    ]
  },

  holi: {
    id: 'holi',
    isFestival: true,
    emoji: '🔥',
    accentColor: '#EA580C',
    posterImage: '/ritule-photo/Holi.png',
    spotlightRoute: '/catalog',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Holi.png',
      '/ritule-photo/Vastushanti.png',
      '/ritule-photo/Shanti Path.png',
      '/ritule-photo/Satynarayan.png'
    ],
    label: {
      en: 'Holi & Holika Dahan Season',
      hi: 'होली व होलिका दहन पर्व',
      mr: 'होळी व होलिका दहन पर्व'
    },
    hero: {
      en: {
        badge: '🔥 Holi & Holika Dahan Season • 60% OFF First Puja',
        title: 'Celebrate Sacred Holika Dahan & Family Shanti Puja Live',
        subtitle:
          'Purify negativity and welcome spring joy with authentic Holika Puja, Vastu Shanti & Satyanarayan Katha guided live at home.',
        ctaWhatsApp: 'Book Holi Puja on WhatsApp',
        whatsappText: 'Namaste VKVV Pandit. I would like to book Holi / Vastu Shanti Puja with live guidance.',
        pricingBtn: 'View Holi Offer & Dakshina',
        quickTitle: 'Consult on Holi Muhurat & Puja',
        quickBadge: 'Holi Season',
        defaultRitual: 'Holika Dahan & Agni Puja',
        options: [
          'Holika Dahan & Agni Puja',
          'Vastu Shanti & Home Purification',
          'Shanti Path',
          'Satyanarayan Puja & Katha'
        ]
      },
      hi: {
        badge: '🔥 पावन होली पर्व • पहली पूजा पर 60% छूट',
        title: 'घर पर करें होलिका पूजन व वास्तु शांति — लाइव वैदिक मार्गदर्शन',
        subtitle:
          'नकारात्मकता दूर कर सुख-समृद्धि के स्वागत हेतु शास्त्रोक्त होलिका पूजन, वास्तु शांति एवं सत्यनारायण कथा करें।',
        ctaWhatsApp: 'WhatsApp पर होली पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं होली पूजन / वास्तु शांति बुक करना चाहता हूँ।',
        pricingBtn: 'होली ऑफ़र व दक्षिणा देखें',
        quickTitle: 'होलिका पूजन मुहूर्त जानें',
        quickBadge: 'होली विशेष',
        defaultRitual: 'होलिका दहन पूजन',
        options: ['होलिका दहन पूजन', 'वास्तु शांति', 'शांति पाठ', 'सत्यनारायण पूजा']
      },
      mr: {
        badge: '🔥 पावन होळी पर्व • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी करा शास्त्रोक्त होळी पूजन व वास्तुशांती — थेट मार्गदर्शन',
        subtitle:
          'नकारात्मकता दूर करून आनंदाचे स्वागत करण्यासाठी होलिका पूजन, वास्तुशांती व सत्यनारायण पूजा संपन्न करा.',
        ctaWhatsApp: 'WhatsApp वर होळी पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला होळी पूजन / वास्तुशांती बुक करायची आहे.',
        pricingBtn: 'होळी ऑफर व दक्षिणा पहा',
        quickTitle: 'होळी मुहूर्त व सल्ला',
        quickBadge: 'होळी विशेष',
        defaultRitual: 'होलिका दहन पूजन',
        options: ['होलिका दहन पूजन', 'वास्तुशांती', 'शांती पाठ', 'सत्यनारायण पूजा']
      }
    },
    featuredPujas: [
      {
        id: 'holi',
        route: '/catalog',
        img: '/ritule-photo/Holi.png',
        title: { en: 'Holika Dahan Puja', hi: 'होलिका दहन पूजा', mr: 'होलिका दहन पूजा' },
        desc: {
          en: 'Sacred Agni worship to burn negativity & welcome positivity',
          hi: 'पवित्र अग्नि पूजन एवं नकारात्मकता निवारण',
          mr: 'नकारात्मकता नष्ट करून सकारात्मक ऊर्जेसाठी होळी पूजन'
        }
      },
      {
        id: 'vastu-shanti',
        route: '/ritual/vastu-shanti',
        img: '/ritule-photo/Vastushanti.png',
        title: { en: 'Vastu Shanti', hi: 'वास्तु शांति', mr: 'वास्तुशांती' },
        desc: {
          en: 'Cleansing home energies for the upcoming Hindu New Year',
          hi: 'आगामी नववर्ष हेतु घर की ऊर्जा शुद्धि एवं वास्तु शांति',
          mr: 'नवीन वर्षापूर्वी घराच्या शुद्धीसाठी वास्तुशांती'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Harmony and protection for the entire household',
          hi: 'पूरे परिवार के सौहार्द व शांति हेतु वैदिक पाठ',
          mr: 'संपूर्ण कुटुंबाच्या शांती व आरोग्यासाठी पाठ'
        }
      },
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Family thanksgiving & prosperity prayers',
          hi: 'पारिवारिक सुख एवं समृद्धि हेतु सत्यनारायण कथा',
          mr: 'कौटुंबिक सौख्यासाठी सत्यनारायण महापूजा'
        }
      }
    ]
  },

  'gudhi-padwa': {
    id: 'gudhi-padwa',
    isFestival: true,
    emoji: '🚩',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Gudhi Padwa.png',
    spotlightRoute: '/navratri',
    featuredComponent: 'navratri',
    priorityServiceImgs: [
      '/ritule-photo/Gudhi Padwa.png',
      '/ritule-photo/Navratri pooja.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png',
      '/ritule-photo/Vastushanti.png'
    ],
    label: {
      en: 'Gudhi Padwa & Chaitra Navratri Season',
      hi: 'गुढ़ी पाड़वा व चैत्र नवरात्रि पर्व',
      mr: 'गुढीपाडवा व चैत्र नवरात्र पर्व'
    },
    hero: {
      en: {
        badge: '🚩 Gudhi Padwa & New Year Season • 60% OFF First Puja',
        title: 'Welcome the Hindu New Year — Live Gudhi Padwa & Panchang Puja',
        subtitle:
          'Perform authentic Gudhi Sthapana, Panchang Shravan & Chaitra Navratri Ghatasthapana abroad with live 1-on-1 Pandit guidance.',
        ctaWhatsApp: 'Book Gudhi Padwa Puja',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Gudhi Padwa / Hindu New Year Puja with live guidance.',
        pricingBtn: 'View New Year Offer & Dakshina',
        quickTitle: 'Book Gudhi Padwa & New Year Puja',
        quickBadge: 'Hindu New Year',
        defaultRitual: 'Gudhi Padwa & Panchang Puja',
        options: [
          'Gudhi Padwa & Panchang Puja',
          'Chaitra Navratri Ghatasthapana',
          'Ganpati Abhishek (New Beginnings)',
          'Vastu Shanti & Griha Pravesh'
        ]
      },
      hi: {
        badge: '🚩 गुढ़ी पाड़वा व नवसंवत्सर • पहली पूजा पर 60% छूट',
        title: 'हिन्दू नववर्ष का पावन स्वागत — लाइव गुढ़ी पूजन व घटस्थापना',
        subtitle:
          'विदेश में रहकर भी विधिपूर्वक गुढ़ी स्थापना, पंचांग पूजन एवं चैत्र नवरात्रि घटस्थापना का लाइव मार्गदर्शन पाएं।',
        ctaWhatsApp: 'WhatsApp पर गुढ़ी पाड़वा पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं गुढ़ी पाड़वा / नववर्ष पूजन बुक करना चाहता हूँ।',
        pricingBtn: 'नववर्ष ऑफ़र व दक्षिणा देखें',
        quickTitle: 'गुढ़ी पाड़वा मुहूर्त व सल्ला',
        quickBadge: 'हिन्दू नववर्ष',
        defaultRitual: 'गुढ़ी पाड़वा एवं पंचांग पूजन',
        options: ['गुढ़ी पाड़वा एवं पंचांग पूजन', 'चैत्र नवरात्रि घटस्थापना', 'गणपति अभिषेक']
      },
      mr: {
        badge: '🚩 मराठी नववर्ष गुढीपाडवा • पहिल्या पूजेवर ६०% सूट',
        title: 'मराठी नववर्षाचे स्वागत — थेट गुढी पूजन व पंचांग श्रवण',
        subtitle:
          'परदेशातही शास्त्रोक्त गुढी उभारणी, पंचांग पूजन आणि चैत्र नवरात्र घटस्थापना थेट १-ऑन-१ मार्गदर्शनासह साजरी करा.',
        ctaWhatsApp: 'WhatsApp वर गुढीपाडवा पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला गुढीपाडवा व नववर्ष पूजा बुक करायची आहे.',
        pricingBtn: 'गुढीपाडवा ऑफर व दक्षिणा पहा',
        quickTitle: 'गुढीपाडवा मुहूर्त व सल्ला',
        quickBadge: 'मराठी नववर्ष',
        defaultRitual: 'गुढीपाडवा व पंचांग पूजन',
        options: ['गुढीपाडवा व पंचांग पूजन', 'चैत्र नवरात्र घटस्थापना', 'गणपती अभिषेक']
      }
    },
    featuredPujas: [
      {
        id: 'gudhi-padwa',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Gudhi Padwa.png',
        title: { en: 'Gudhi Padwa Puja', hi: 'गुढ़ी पाड़वा पूजा', mr: 'गुढीपाडवा पूजा' },
        desc: {
          en: 'Traditional Gudhi Sthapana & Hindu New Year Sankalpa',
          hi: 'पारंपरिक गुढ़ी स्थापना एवं नववर्ष पंचांग पूजन',
          mr: 'शास्त्रोक्त गुढी उभारणी व नववर्ष पंचांग पूजन'
        }
      },
      {
        id: 'navratri',
        route: '/navratri',
        img: '/ritule-photo/Navratri pooja.png',
        title: { en: 'Chaitra Navratri', hi: 'चैत्र नवरात्रि', mr: 'चैत्र नवरात्र' },
        desc: {
          en: 'Nine auspicious days of Devi worship & Ghatasthapana',
          hi: 'नवरात्रि घटस्थापना एवं देवी आराधना',
          mr: 'चैत्र नवरात्र घटस्थापना व देवी उपासना'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'Auspicious start for new year goals, career & business',
          hi: 'नववर्ष के नए लक्ष्यों व सफलता हेतु गणपति अभिषेक',
          mr: 'नवीन वर्षातील संकल्पांच्या सिद्धीसाठी गणपती अभिषेक'
        }
      },
      {
        id: 'vastu-shanti',
        route: '/ritual/vastu-shanti',
        img: '/ritule-photo/Vastushanti.png',
        title: { en: 'Vastu Shanti', hi: 'वास्तु शांति', mr: 'वास्तुशांती' },
        desc: {
          en: 'One of the 3.5 Sade Tin Muhurtas — ideal for new home puja',
          hi: 'साढ़े तीन शुभ मुहूर्तों में से एक — गृह प्रवेश व वास्तु शांति हेतु उत्तम',
          mr: 'साडेतीन मुहूर्तांपैकी एक — गृहप्रवेश व वास्तुशांतीसाठी सर्वोत्तम'
        }
      }
    ]
  },

  'ram-navami': {
    id: 'ram-navami',
    isFestival: true,
    emoji: '🏹',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Ram Raksha Path.png',
    spotlightRoute: '/ritual/ram-raksha',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Ram Raksha Path.png',
      '/ritule-photo/Ram Stotra Path.png',
      '/ritule-photo/Hanuman Chalisa Path.png',
      '/ritule-photo/Shanti Path.png'
    ],
    label: {
      en: 'Ram Navami & Hanuman Jayanti Season',
      hi: 'रामनवमी व हनुमान जयंती पर्व',
      mr: 'रामनवमी व हनुमान जयंती पर्व'
    },
    hero: {
      en: {
        badge: '🏹 Ram Navami & Hanuman Jayanti • 60% OFF First Puja',
        title: 'Invoke Shri Ram & Hanuman’s Grace — Live Stotra & Chalisa Path',
        subtitle:
          'Celebrate Ram Navami & Hanuman Jayanti at home abroad with live Ram Raksha Path, Sundarkand & 108 Hanuman Chalisa guidance.',
        ctaWhatsApp: 'Book Ram Navami Puja',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Ram Raksha Path / Hanuman Chalisa Path with live guidance.',
        pricingBtn: 'View Festival Offer & Dakshina',
        quickTitle: 'Book Ram Navami / Hanuman Puja',
        quickBadge: 'Ram Navami Season',
        defaultRitual: 'Shri Ram Raksha & Stotra Path',
        options: [
          'Shri Ram Raksha & Stotra Path',
          'Hanuman Chalisa 108 Path',
          'Satyanarayan Puja & Katha',
          'Shanti Path'
        ]
      },
      hi: {
        badge: '🏹 रामनवमी व हनुमान जयंती • पहली पूजा पर 60% छूट',
        title: 'प्रभु श्रीराम व हनुमान कृपा — लाइव राम रक्षा व चालीसा पाठ',
        subtitle:
          'रामनवमी एवं हनुमान जयंती पर घर बैठे शुद्ध सस्वर राम रक्षा स्तोत्र व हनुमान चालीसा पाठ संपन्न करें।',
        ctaWhatsApp: 'WhatsApp पर रामनवमी पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं राम रक्षा पाठ / हनुमान चालीसा पाठ बुक करना चाहता हूँ।',
        pricingBtn: 'पर्व ऑफ़र व दक्षिणा देखें',
        quickTitle: 'रामनवमी व हनुमान जयंती पूजा',
        quickBadge: 'रामनवमी विशेष',
        defaultRitual: 'श्री राम रक्षा व स्तोत्र पाठ',
        options: ['श्री राम रक्षा व स्तोत्र पाठ', 'हनुमान चालीसा 108 पाठ', 'शांति पाठ']
      },
      mr: {
        badge: '🏹 रामनवमी व हनुमान जयंती • पहिल्या पूजेवर ६०% सूट',
        title: 'प्रभू श्रीराम व हनुमानाची कृपा — थेट रामरक्षा व चालीसा पठण',
        subtitle:
          'रामनवमी व हनुमान जयंतीनिमित्त घरी बसून शास्त्रोक्त रामरक्षा स्तोत्र व हनुमान चालीसा पठण करा.',
        ctaWhatsApp: 'WhatsApp वर रामनवमी पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला रामरक्षा पाठ / हनुमान चालीसा पठण बुक करायचे आहे.',
        pricingBtn: 'सण ऑफर व दक्षिणा पहा',
        quickTitle: 'रामनवमी व हनुमान जयंती सल्ला',
        quickBadge: 'रामनवमी विशेष',
        defaultRitual: 'श्री रामरक्षा व स्तोत्र पाठ',
        options: ['श्री रामरक्षा व स्तोत्र पाठ', 'हनुमान चालीसा १०८ पठण', 'शांती पाठ']
      }
    },
    featuredPujas: [
      {
        id: 'ram-raksha',
        route: '/ritual/ram-raksha',
        img: '/ritule-photo/Ram Raksha Path.png',
        title: { en: 'Ram Raksha Path', hi: 'राम रक्षा पाठ', mr: 'रामरक्षा पाठ' },
        desc: {
          en: 'Sacred protective hymn of Lord Rama for family strength',
          hi: 'परिवार की सुरक्षा व साहस हेतु श्री राम रक्षा पाठ',
          mr: 'कुटुंबाच्या रक्षणासाठी व बळासाठी रामरक्षा स्तोत्र'
        }
      },
      {
        id: 'hanuman-paat',
        route: '/ritual/hanuman-paat',
        img: '/ritule-photo/Hanuman Chalisa Path.png',
        title: { en: 'Hanuman Chalisa Path', hi: 'हनुमान चालीसा पाठ', mr: 'हनुमान चालीसा पाठ' },
        desc: {
          en: '108 recitations for courage, health & obstacle removal',
          hi: 'संकट मोचन और बल-बुद्धि हेतु 108 हनुमान चालीसा पाठ',
          mr: 'संकट निवारण व धैर्यासाठी १०८ हनुमान चालीसा पठण'
        }
      },
      {
        id: 'ram-stotra',
        route: '/ritual/ram-stotra',
        img: '/ritule-photo/Ram Stotra Path.png',
        title: { en: 'Shri Ram Stotra', hi: 'श्री राम स्तोत्र', mr: 'श्री राम स्तोत्र' },
        desc: {
          en: 'Devotional Ram Navami Puja & Stotra chanting',
          hi: 'रामनवमी जन्मोत्सव पूजन एवं स्तोत्र पाठ',
          mr: 'रामनवमी जन्मोत्सव पूजन व स्तोत्र पठण'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Harmony, positivity & peace for your home',
          hi: 'गृह शांति एवं सकारात्मक ऊर्जा हेतु वैदिक पाठ',
          mr: 'घरातील सौख्य व शांतीसाठी वैदिक शांती पाठ'
        }
      }
    ]
  },

  janmashtami: {
    id: 'janmashtami',
    isFestival: true,
    emoji: '🦚',
    accentColor: '#F59E0B',
    posterImage: '/ritule-photo/Krushna Janmasthami.png',
    spotlightRoute: '/ritual/satyanarayan',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Krushna Janmasthami.png',
      '/ritule-photo/Satynarayan.png',
      '/ritule-photo/Janmotsav  or BirthDay.png',
      '/ritule-photo/Shanti Path.png'
    ],
    label: {
      en: 'Krishna Janmashtami Season',
      hi: 'श्रीकृष्ण जन्माष्टमी पर्व',
      mr: 'श्रीकृष्ण जन्माष्टमी पर्व'
    },
    hero: {
      en: {
        badge: '🦚 Krishna Janmashtami Active • 60% OFF First Puja',
        title: 'Celebrate Shri Krishna Janmashtami Live at Home Worldwide',
        subtitle:
          'Perform Bal Gopal Abhishek, Panchamrit Snan & Janmashtami Puja abroad with authentic 1-on-1 Pandit guidance.',
        ctaWhatsApp: 'Book Janmashtami Puja',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book Krishna Janmashtami Bal Gopal Puja with live guidance.',
        pricingBtn: 'View Janmashtami Offer & Dakshina',
        quickTitle: 'Book Janmashtami Bal Gopal Puja',
        quickBadge: 'Janmashtami',
        defaultRitual: 'Krishna Janmashtami Bal Gopal Puja',
        options: [
          'Krishna Janmashtami Bal Gopal Puja',
          'Shri Satyanarayan Puja & Katha',
          'Janmotsav / Child Blessing Puja',
          'Shanti Path'
        ]
      },
      hi: {
        badge: '🦚 श्रीकृष्ण जन्माष्टमी पर्व • पहली पूजा पर 60% छूट',
        title: 'घर पर मनाएं श्रीकृष्ण जन्माष्टमी — लाइव बाल गोपाल अभिषेक',
        subtitle:
          'बाल गोपाल पंचामृत स्नान, पूजन एवं मध्यरात्रि आरती का लाइव 1-ऑन-1 मार्गदर्शन घर बैठे प्राप्त करें।',
        ctaWhatsApp: 'WhatsApp पर जन्माष्टमी पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं श्रीकृष्ण जन्माष्टमी बाल गोपाल पूजा बुक करना चाहता हूँ।',
        pricingBtn: 'जन्माष्टमी ऑफ़र व दक्षिणा देखें',
        quickTitle: 'जन्माष्टमी पूजा व मुहूर्त',
        quickBadge: 'जन्माष्टमी विशेष',
        defaultRitual: 'श्रीकृष्ण जन्माष्टमी बाल गोपाल पूजा',
        options: ['श्रीकृष्ण जन्माष्टमी बाल गोपाल पूजा', 'श्री सत्यनारायण पूजा', 'शांति पाठ']
      },
      mr: {
        badge: '🦚 श्रीकृष्ण जन्माष्टमी पर्व • पहिल्या पूजेवर ६०% सूट',
        title: 'घरी साजरी करा श्रीकृष्ण जन्माष्टमी — थेट बाळकृष्ण पूजन',
        subtitle:
          'बाळगोपाळ पंचामृत स्नान, अभिषेक व जन्माष्टमी आरतीचे घरी बसून थेट १-ऑन-१ मार्गदर्शन घ्या.',
        ctaWhatsApp: 'WhatsApp वर जन्माष्टमी पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला श्रीकृष्ण जन्माष्टमी पूजा बुक करायची आहे.',
        pricingBtn: 'जन्माष्टमी ऑफर व दक्षिणा पहा',
        quickTitle: 'जन्माष्टमी मुहूर्त व सल्ला',
        quickBadge: 'जन्माष्टमी विशेष',
        defaultRitual: 'श्रीकृष्ण जन्माष्टमी बाळगोपाळ पूजा',
        options: ['श्रीकृष्ण जन्माष्टमी बाळगोपाळ पूजा', 'श्री सत्यनारायण पूजा', 'शांती पाठ']
      }
    },
    featuredPujas: [
      {
        id: 'janmashtami',
        route: '/ritual/janmotsav',
        img: '/ritule-photo/Krushna Janmasthami.png',
        title: { en: 'Bal Gopal Puja', hi: 'बाल गोपाल पूजा', mr: 'बाळगोपाळ पूजा' },
        desc: {
          en: 'Panchamrit Abhishek & midnight Krishna Janmashtami Vidhi',
          hi: 'पंचामृत अभिषेक एवं श्रीकृष्ण जन्मोत्सव विधि',
          mr: 'पंचामृत अभिषेक व श्रीकृष्ण जन्माष्टमी आरती'
        }
      },
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Vishnu Sahasranama & family Satyanarayan Katha',
          hi: 'भगवान विष्णु आराधना एवं सत्यनारायण कथा',
          mr: 'भगवान विष्णू पूजन व सत्यनारायण कथा'
        }
      },
      {
        id: 'janmotsav',
        route: '/birthday',
        img: '/ritule-photo/Janmotsav  or BirthDay.png',
        title: { en: 'Child Blessing Puja', hi: 'बालक आयुष्य पूजा', mr: 'बाळ आशीर्वाद पूजा' },
        desc: {
          en: 'Vedic health & wisdom blessings for children',
          hi: 'संतान की दीर्घायु व बुद्धि हेतु वैदिक पूजा',
          mr: 'मुलांच्या आरोग्य व दीर्घायुष्यासाठी वैदिक पूजा'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'Joy, harmony & positive energy at home',
          hi: 'घर में सुख, शांति एवं सकारात्मक ऊर्जा हेतु पाठ',
          mr: 'घरातील आनंद व सकारात्मकतेसाठी शांती पाठ'
        }
      }
    ]
  },

  'makar-sankranti': {
    id: 'makar-sankranti',
    isFestival: true,
    emoji: '☀️',
    accentColor: '#F59E0B',
    posterImage: '/images/nri-first-puja-offer.jpg',
    spotlightRoute: '/ritual/satyanarayan',
    featuredComponent: 'annual-seva',
    priorityServiceImgs: [
      '/ritule-photo/Satynarayan.png',
      '/ritule-photo/Ganpati Atharva Shirsha Path.png',
      '/ritule-photo/Shanti Path.png'
    ],
    label: {
      en: 'Makar Sankranti & Uttarayan Season',
      hi: 'मकर संक्रांति व उत्तरायण पर्व',
      mr: 'मकर संक्रांत व उत्तरायण पर्व'
    },
    hero: {
      en: {
        badge: '☀️ Uttarayan / Makar Sankranti • 60% OFF First Puja',
        title: 'Begin Uttarayan with Auspicious Vedic Puja — Guided Live',
        subtitle:
          'Celebrate Makar Sankranti & Pongal with Satyanarayan Katha, Ganpati Abhishek & Surya Blessings live at home abroad.',
        ctaWhatsApp: 'Book Uttarayan Puja on WhatsApp',
        whatsappText:
          'Namaste VKVV Pandit. I would like to book an auspicious Makar Sankranti / Satyanarayan Puja with live guidance.',
        pricingBtn: 'View Sankranti Offer & Dakshina',
        quickTitle: 'Book Uttarayan Muhurat & Puja',
        quickBadge: 'Uttarayan Season',
        defaultRitual: 'Shri Satyanarayan Puja & Katha',
        options: [
          'Shri Satyanarayan Puja & Katha',
          'Ganpati Abhishek (New Beginnings)',
          'Shanti Path',
          'Rudra Abhishek'
        ]
      },
      hi: {
        badge: '☀️ पावन मकर संक्रांति व उत्तरायण • पहली पूजा पर 60% छूट',
        title: 'उत्तरायण का शुभ आरंभ — लाइव सत्यनारायण व गणपति अभिषेक',
        subtitle:
          'मकर संक्रांति के पावन पर्व पर घर बैठे सत्यनारायण कथा, गणपति अभिषेक एवं शांति पाठ संपन्न करें।',
        ctaWhatsApp: 'WhatsApp पर संक्रांति पूजा बुक करें',
        whatsappText: 'नमस्ते VKVV पंडित जी। मैं मकर संक्रांति पूजा बुक करना चाहता हूँ।',
        pricingBtn: 'संक्रांति ऑफ़र व दक्षिणा देखें',
        quickTitle: 'उत्तरायण मुहूर्त व सल्ला',
        quickBadge: 'मकर संक्रांति',
        defaultRitual: 'श्री सत्यनारायण पूजा एवं कथा',
        options: ['श्री सत्यनारायण पूजा एवं कथा', 'गणपति अभिषेक', 'शांति पाठ']
      },
      mr: {
        badge: '☀️ पावन मकर संक्रांत व उत्तरायण • पहिल्या पूजेवर ६०% सूट',
        title: 'उत्तरायणाची मंगल सुरुवात — थेट सत्यनारायण व गणपती अभिषेक',
        subtitle:
          'मकर संक्रांतीनिमित्त घरी बसून सत्यनारायण महापूजा, गणपती अभिषेक व शांती पाठ थेट मार्गदर्शनासह करा.',
        ctaWhatsApp: 'WhatsApp वर संक्रांत पूजा बुक करा',
        whatsappText: 'नमस्कार VKVV गुरुजी. मला मकर संक्रांत विशेष पूजा बुक करायची आहे.',
        pricingBtn: 'संक्रांत ऑफर व दक्षिणा पहा',
        quickTitle: 'संक्रांत मुहूर्त व सल्ला',
        quickBadge: 'उत्तरायण विशेष',
        defaultRitual: 'श्री सत्यनारायण पूजा व कथा',
        options: ['श्री सत्यनारायण पूजा व कथा', 'गणपती अभिषेक', 'शांती पाठ']
      }
    },
    featuredPujas: [
      {
        id: 'satyanarayan',
        route: '/ritual/satyanarayan',
        img: '/ritule-photo/Satynarayan.png',
        title: { en: 'Satyanarayan Puja', hi: 'सत्यनारायण पूजा', mr: 'सत्यनारायण पूजा' },
        desc: {
          en: 'Auspicious Uttarayan thanksgiving & family harmony ritual',
          hi: 'उत्तरायण पर्व पर पारिवारिक सुख व समृद्धि हेतु पूजा',
          mr: 'उत्तरायणानिमित्त कौटुंबिक सौख्य व कृतज्ञतेची पूजा'
        }
      },
      {
        id: 'ganpati-abhishek',
        route: '/ritual/ganpati-abhishek',
        img: '/ritule-photo/Ganpati Atharva Shirsha Path.png',
        title: { en: 'Ganpati Abhishek', hi: 'गणपति अभिषेक', mr: 'गणपती अभिषेक' },
        desc: {
          en: 'For successful new jobs, ventures & beginnings',
          hi: 'नए कार्य एवं सफलता हेतु गणपति अभिषेक',
          mr: 'नवीन कामाच्या यशस्वी सुरुवातीसाठी गणपती अभिषेक'
        }
      },
      {
        id: 'rudra-abhishek',
        route: '/ritual/rudra-abhishek',
        img: '/ritule-photo/Mahashiv Ratri.png',
        title: { en: 'Rudra Abhishek', hi: 'रुद्राभिषेक', mr: 'रुद्राभिषेक' },
        desc: {
          en: 'For inner peace, mental strength & freedom from stress',
          hi: 'आंतरिक शांति एवं तनाव से मुक्ति के लिए',
          mr: 'आंतरिक शांती आणि तणावमुक्तीसाठी'
        }
      },
      {
        id: 'shanti-paat',
        route: '/ritual/shanti-paat',
        img: '/ritule-photo/Shanti Path.png',
        title: { en: 'Shanti Path', hi: 'शांति पाठ', mr: 'शांती पाठ' },
        desc: {
          en: 'For harmony, positivity & family well-being',
          hi: 'सौहार्द एवं पारिवारिक कल्याण के लिए',
          mr: 'सौख्य व कौटुंबिक कल्याणासाठी'
        }
      }
    ]
  }
};

/**
 * Formats a Date in Asia/Kolkata (IST) as YYYY-MM-DD so festival windows
 * stay consistent worldwide regardless of the visitor's browser timezone.
 */
export function getIstDateString(date = new Date()) {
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
    // fallback to UTC ISO date
  }
  return date.toISOString().split('T')[0];
}

/**
 * Resolves the active season automatically for the given date.
 * Falls back to 'evergreen' (NRI Sacred Milestones + 60% OFF First Puja).
 */
export function detectActiveSeasonId(date = new Date()) {
  const istStr = getIstDateString(date);
  for (const w of SEASON_WINDOWS) {
    if (istStr >= w.start && istStr <= w.end && SEASONS[w.seasonId]) {
      return w.seasonId;
    }
  }
  return 'evergreen';
}

/**
 * Finds the next upcoming festival window after the given date, so visitors
 * can also see what festival is coming up next!
 */
export function getNextUpcomingFestival(date = new Date()) {
  const istStr = getIstDateString(date);
  const upcoming = SEASON_WINDOWS.filter((w) => w.start > istStr).sort((a, b) =>
    a.start.localeCompare(b.start)
  );
  if (upcoming.length === 0) return null;
  const next = upcoming[0];
  return {
    ...next,
    season: SEASONS[next.seasonId]
  };
}

/**
 * Computes discounted first-puja price string for a given country's pricing object.
 */
export function getDiscountedOfferPrice(countryData, discountPercent = ACTIVE_OFFER.discountPercent) {
  if (!countryData) return '';
  const raw = String(countryData.amount || '').replace(/,/g, '');
  const num = parseFloat(raw);
  if (Number.isNaN(num)) return countryData.displayPrice;
  const discounted = Math.max(1, Math.round(num * (1 - discountPercent / 100)));
  const formatted = countryData.code === 'IN' ? discounted.toLocaleString('en-IN') : String(discounted);
  return `${countryData.symbol}${formatted}`;
}
