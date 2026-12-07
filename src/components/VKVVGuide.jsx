import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, X, Send } from 'lucide-react';
import { db } from '../services/db';
import { trackWhatsAppClick } from '../services/analytics';
import { useLanguage } from '../context/LanguageContext';
import { usePricing } from '../context/PricingContext';
import { OmIcon } from './Motifs';

const guideI18n = {
  en: {
    headerTitle: 'VKVV AI',
    headerSub: '(Pandit Mitra)',
    roleBadge: 'Vedic Ritual Advisor',
    closeAria: 'Close VKVV AI',
    inputPlaceholder: 'Ask about rituals, samagri, or timings...',
    sendAria: 'Send message',
    greeting: 'Namaste! I am your VKVV AI Guide (Pandit Mitra). We currently have 60% OFF on your first live-guided puja for NRIs. How may I assist your family today?',
    switchNotice: 'Language updated to English. I am ready to guide your family. How may I assist you?',
    options: [
      'Tell me about Ganpati Abhishek, Rudra Abhishek & Shanti Path.',
      'How does live video puja guidance work abroad (USA, UK, Canada)?',
      'Tell me about the 60% OFF First Puja offer & dakshina.',
      'Puja for moving into a new home (Griha Pravesh & Vastu).',
      'Tell me about the Annual Vedic Seva.'
    ]
  },
  mr: {
    headerTitle: 'VKVV AI',
    headerSub: '(पंडित मित्र)',
    roleBadge: 'वैदिक विधी मार्गदर्शक',
    closeAria: 'VKVV AI बंद करा',
    inputPlaceholder: 'पूजा विधी, साहित्य किंवा शुभ वेळेबद्दल विचारा...',
    sendAria: 'संदेश पाठवा',
    greeting: 'नमस्कार! मी आपला VKVV AI मार्गदर्शक (पंडित मित्र). सध्या पहिल्या पूजेवर ६०% सूट ऑफर सुरू आहे. मी आपल्या कुटुंबासाठी कशी मदत करू शकेन?',
    switchNotice: 'भाषा मराठी निवडली आहे. मी आपल्या कुटुंबाला शास्त्रोक्त मार्गदर्शनासाठी तत्पर आहे. मी काय मदत करू?',
    options: [
      'गणपती अभिषेक, रुद्राभिषेक व शांती पाठाविषयी सांगा.',
      'परदेशात (USA, UK, कॅनडा) थेट व्हिडिओ पूजा कशी होते?',
      'पहिल्या पूजेवर ६०% सूट ऑफर व दक्षिणा सांगा.',
      'नवीन घरात प्रवेश करताना कोणती पूजा करावी (गृहप्रवेश व वास्तुशांती)?',
      'वार्षिक वैदिक सेवेबद्दल माहिती द्या.'
    ]
  },
  hi: {
    headerTitle: 'VKVV AI',
    headerSub: '(पंडित मित्र)',
    roleBadge: 'वैदिक विधि मार्गदर्शक',
    closeAria: 'VKVV AI बंद करें',
    inputPlaceholder: 'पूजा विधि, सामग्री अथवा शुभ समय के बारे में पूछें...',
    sendAria: 'संदेश भेजें',
    greeting: 'नमस्ते! मैं आपका VKVV AI मार्गदर्शक (पंडित मित्र) हूं। अभी पहली पूजा पर 60% छूट ऑफ़र चल रहा है। आज आपके परिवार के लिए मैं क्या सहायता कर सकता हूं?',
    switchNotice: 'भाषा हिंदी चुनी गई है। मैं आपके परिवार के पावन मार्गदर्शन हेतु उपस्थित हूं। बताएं मैं क्या सहायता कर सकता हूं?',
    options: [
      'गणपति अभिषेक, रुद्राभिषेक व शांति पाठ की जानकारी दें।',
      'विदेशों (USA, UK, कनाडा) में लाइव वीडियो पूजा कैसे संपन्न होती है?',
      'पहली पूजा पर 60% छूट ऑफ़र व दक्षिणा बताएं।',
      'नए गृह प्रवेश हेतु कौन सा अनुष्ठान आवश्यक है (गृह प्रवेश व वास्तु)?',
      'वार्षिक वैदिक सेवा के बारे में बताएं।'
    ]
  }
};

export default function VKVVGuide({ isOpen, onClose }) {
  const { language } = useLanguage();
  const { countryData } = usePricing();
  const currentLang = guideI18n[language] ? language : 'en';
  const t = guideI18n[currentLang];

  const [messages, setMessages] = useState(() => [
    {
      sender: 'guide',
      text: guideI18n[currentLang].greeting,
      options: guideI18n[currentLang].options
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const prevLangRef = useRef(currentLang);

  // Synchronize when site language changes
  useEffect(() => {
    if (prevLangRef.current !== currentLang) {
      prevLangRef.current = currentLang;
      setMessages(prev => [
        ...prev,
        {
          sender: 'guide',
          text: guideI18n[currentLang].switchNotice,
          options: guideI18n[currentLang].options
        }
      ]);
    }
  }, [currentLang]);

  // Lock body scroll on mobile & desktop when AI guide is open
  useEffect(() => {
    if (isOpen) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      return () => {
        document.body.style.overflow = originalBodyOverflow;
        document.documentElement.style.overflow = originalHtmlOverflow;
        document.body.style.touchAction = originalTouchAction;
      };
    }
  }, [isOpen]);

  // Auto scroll to bottom of chat body
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const getLocalizedResponse = (userText, lang) => {
    const q = userText.toLowerCase();

    // 1. DIWALI / LAKSHMI / CHOPDA
    if (q.includes('diwali') || q.includes('दिवाळी') || q.includes('दिवाली') || q.includes('lakshmi') || q.includes('लक्ष्मी') || q.includes('chopda') || q.includes('चोपडा') || q.includes('चोपड़ा')) {
      if (lang === 'mr') {
        return {
          text: "अमावस्येच्या शुभ रात्री षोडशोपचार विधी, श्री सूक्त पठण आणि चोपडा पूजनासह संपूर्ण शास्त्रोक्त वैदिक दिवाळी लक्ष्मी पूजा. VKVV पंडित थेट Google Meet वर प्रत्येक कृती व मंत्राचे मार्गदर्शन करतात.",
          options: ['WhatsApp वर वेळ बुक करा (+91 8600671512)', 'शुभ पूजा वेळ तपासा', 'साहित्याची यादी सांगा']
        };
      }
      if (lang === 'hi') {
        return {
          text: "दिवाली अमावस्या की पावन रात्रि में षोडशोपचार विधि, श्री सूक्त पाठ और चोपड़ा पूजन सहित संपूर्ण वैदिक विधि से मां लक्ष्मी का स्वागत। VKVV पंडित Google Meet पर लाइव हर विधि और मंत्र का प्रत्यक्ष मार्गदर्शन करते हैं।",
          options: ['WhatsApp पर समय बुक करें (+91 8600671512)', 'शुभ मुहूर्त समय जांचें', 'पूजा सामग्री सूची बताएं']
        };
      }
      return {
        text: "Authentic Vedic Diwali Lakshmi Puja & Chopda Pujan conducted on Amavasya night with Shodashopachara Vidhi, Shri Suktam chanting, and family blessings. VKVV Pandit guides every step, mantra, and offering in real time over Google Meet.",
        options: ['Book Diwali Slot on WhatsApp (+91 8600671512)', 'Check Auspicious Puja Time', 'What samagri is needed?']
      };
    }

    // REFUND / RESCHEDULE
    if (q.includes('refund') || q.includes('cancell') || q.includes('reschedul') || q.includes('रिफंड') || q.includes('रद्द') || q.includes('पुनर्निर्धारण') || q.includes('वेळ बदल')) {
      if (lang === 'mr') {
        return {
          text: "कृपया यासाठी आम्हाला WhatsApp +91 8600671512 वर संदेश पाठवा.",
          options: ['WhatsApp वर मेसेज करा (+91 8600671512)', 'दिवाळी महालक्ष्मी पूजेची दक्षिणा विचारा']
        };
      }
      if (lang === 'hi') {
        return {
          text: "कृपया इसके लिए हमें WhatsApp +91 8600671512 पर संदेश भेजें।",
          options: ['WhatsApp पर संदेश भेजें (+91 8600671512)', 'दिवाली महालक्ष्मी पूजा की दक्षिणा पूछें']
        };
      }
      return {
        text: "Please message us on WhatsApp +91 8600671512 for this.",
        options: ['Message on WhatsApp (+91 8600671512)', 'Ask Diwali Mahalakshmi Puja Dakshina']
      };
    }

    // 2. ANNUAL SEVA
    if (q.includes('annual') || q.includes('वार्षिक') || q.includes('subscription') || q.includes('monthly') || q.includes('year') || q.includes('seva') || q.includes('सेवा')) {
      if (lang === 'mr') {
        return {
          text: "आमची 'वार्षिक वैदिक सेवा' आपल्या कुटुंबाला १२ महिने अखंड धार्मिक संरक्षण व सात्त्विक शांती प्रदान करते. दरमहा आपल्या कुल, गोत्र व नावाने अभिषेक व पाठ थेट व्हिडिओ मार्गदर्शनासह संपन्न होतात!",
          options: ['वार्षिक सेवेचे पर्याय पहा', 'WhatsApp वर संपर्क साधा (+91 8600671512)']
        };
      }
      if (lang === 'hi') {
        return {
          text: "हमारी 'वार्षिक वैदिक सेवा' आपके परिवार को पूरे 12 महीने निरंतर वैदिक सुरक्षा और शांति प्रदान करती है। प्रति माह आपके कुल, गोत्र और नाम से लाइव वीडियो मार्गदर्शन में अभिषेक व पाठ संपन्न किए जाते हैं!",
          options: ['वार्षिक सेवा योजनाएं देखें', 'WhatsApp पर संपर्क करें (+91 8600671512)']
        };
      }
      return {
        text: "Our 'Annual Vedic Seva' provides your family with 12 months of continuous devotional connection. Every month, sacred Abhishek and Path are performed in your family's Name and Gotra on flexible dates, with live guided video sessions and prep checklists!",
        options: ['Explore Annual Seva Plans', 'Chat with VKVV Pandit on WhatsApp (+91 8600671512)']
      };
    }

    // 3. BIRTHDAY / AYUSHYA
    if (q.includes('birthday') || q.includes('जन्मोत्सव') || q.includes('वाढदिवस') || q.includes('ayushya') || q.includes('आयुष्य') || q.includes('nakshatra') || q.includes('नक्षत्र')) {
      if (lang === 'mr') {
        return {
          text: "आमची वैदिक वाढदिवस पूजा आयुष्य होम, जन्म नक्षत्र शांती, मार्कंडेय पूजन आणि शुभ आशीर्वादाने संपन्न केली जाते, ज्यामुळे दीर्घायुष्य, आरोग्य व शांती लाभते.",
          options: ['WhatsApp वर वाढदिवस पूजा नोंदवा', 'WhatsApp वर बोला (+91 8600671512)']
        };
      }
      if (lang === 'hi') {
        return {
          text: "हमारी वैदिक जन्मोत्सव पूजा में आयुष्य होम, जन्म नक्षत्र शांति, मार्कंडेय पूजन और दीर्घायु हेतु विशेष वैदिक आशीर्वाद संपन्न किए जाते हैं।",
          options: ['WhatsApp पर जन्मोत्सव पूजा बुक करें', 'WhatsApp पर बात करें (+91 8600671512)']
        };
      }
      return {
        text: "Our Vedic Birthday Puja celebrates your special day with authentic Ayushya Homam, Janma Nakshatra Shanti, Markandeya Puja, and devotional chanting for peaceful family well-being.",
        options: ['Pre-Register Birthday on WhatsApp', 'Chat with VKVV Pandit (+91 8600671512)']
      };
    }

    // 4. GRIHA PRAVESH / VASTU SHANTI
    if (q.includes('home') || q.includes('griha') || q.includes('vastu') || q.includes('वास्तु') || q.includes('गृह') || q.includes('घर') || q.includes('move') || q.includes('housewarming')) {
      if (lang === 'mr') {
        return {
          text: "नवीन घरात प्रवेश करताना गृहप्रवेश आणि वास्तुशांती पूजा अत्यंत शुभ व आवश्यक मानली जाते. यामुळे वास्तूतील ऊर्जा संतुलित होऊन कुटुंबात सुख, शांतता व समृद्धी नांदते.",
          options: ['गृहप्रवेश सल्लामसलत बुक करा', 'कोणते साहित्य लागते?']
        };
      }
      if (lang === 'hi') {
        return {
          text: "नए घर में प्रवेश हेतु गृह प्रवेश एवं वास्तु शांति पूजा अत्यंत मंगलकारी मानी जाती है। इससे गृह ऊर्जा शुद्ध होती है और परिवार में सुख-शांति का वास होता है।",
          options: ['गृह प्रवेश परामर्श बुक करें', 'आवश्यक सामग्री क्या है?']
        };
      }
      return {
        text: "For entering a new home, we recommend Griha Pravesh paired with Vastu Shanti. This purifies the threshold, balances Vastu energy, and establishes divine protection for your family before moving in.",
        options: ['Book Griha Pravesh Consultation', 'What samagri is needed for Griha Pravesh?']
      };
    }

    // 5. PRICING / DAKSHINA
    if (q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('fee') || q.includes('dakshina') || q.includes('दर') || q.includes('किंमत') || q.includes('शुल्क') || q.includes('दक्षिणा')) {
      const isDiwali = q.includes('diwali') || q.includes('दिवाळी') || q.includes('दिवाली') || q.includes('lakshmi') || q.includes('लक्ष्मी') || q.includes('chopda') || q.includes('चोपडा') || q.includes('चोपड़ा');

      if (isDiwali) {
        if (lang === 'mr') {
          return {
            text: `दिवाळी महालक्ष्मी पूजेसाठी (${countryData.name}) दक्षिणा ${countryData.displayPrice} आहे. यामध्ये संपूर्ण थेट व्हिडिओ मार्गदर्शन व चोपडा पूजन समाविष्ट आहे.`,
            options: ['दिवाळी पूजा पृष्ठ पहा', 'WhatsApp वर संपर्क साधा (+91 8600671512)']
          };
        }
        if (lang === 'hi') {
          return {
            text: `दिवाली महालक्ष्मी पूजा हेतु (${countryData.name}) दक्षिणा ${countryData.displayPrice} है। इसमें संपूर्ण लाइव वीडियो मार्गदर्शन एवं चोपड़ा पूजन सम्मिलित है।`,
            options: ['दिवाली पूजा पृष्ठ देखें', 'WhatsApp पर संपर्क करें (+91 8600671512)']
          };
        }
        return {
          text: `For Diwali Mahalakshmi Puja, the dakshina for ${countryData.name} is ${countryData.displayPrice}. This includes full live video guidance and Chopda Pujan.`,
          options: ['View Diwali Puja Page', 'Chat on WhatsApp (+91 8600671512)']
        };
      } else {
        if (lang === 'mr') {
          return {
            text: "इतर पूजांसाठी दक्षिणा विधी, कालावधी व आवश्यकतेनुसार ठरते. कृपया दक्षिणेच्या माहितीसाठी आम्हाला WhatsApp वर संदेश पाठवा: +91 8600671512.",
            options: ['WhatsApp वर मेसेज करा (+91 8600671512)', 'दिवाळी महालक्ष्मी पूजेची दक्षिणा विचारा']
          };
        }
        if (lang === 'hi') {
          return {
            text: "अन्य पूजाओं के लिए दक्षिणा अनुष्ठान के स्वरूप, समय एवं आवश्यकतानुसार निर्धारित होती है। कृपया दक्षिणा की जानकारी हेतु हमें WhatsApp पर संदेश भेजें: +91 8600671512.",
            options: ['WhatsApp पर संदेश भेजें (+91 8600671512)', 'दिवाली महालक्ष्मी पूजा की दक्षिणा पूछें']
          };
        }
        return {
          text: "For other pujas, dakshina depends on the specific ritual, duration, and requirements. Please message us on WhatsApp (+91 8600671512) for dakshina details.",
          options: ['Message on WhatsApp (+91 8600671512)', 'Ask Diwali Mahalakshmi Puja Dakshina']
        };
      }
    }

    // 6. NRI / VIDEO / HOW IT WORKS / SAMAGRI
    if (q.includes('nri') || q.includes('samagri') || q.includes('video') || q.includes('how') || q.includes('timezone') || q.includes('कसे') || q.includes('कसा') || q.includes('साहित्य') || q.includes('टाइमझोन') || q.includes('कैसे')) {
      if (lang === 'mr') {
        return {
          text: "आमचे थेट सत्र Google Meet वर आपल्या कुटुंबाला थेट अनुभवी वैदिक पंडितांशी जोडते. आम्ही आपल्या स्थानिक टाइमझोननुसार (USA, UK, कॅनडा, ऑस्ट्रेलिया) वेळ जुळवून घेतो आणि साध्या स्थानिक साहित्याची यादी देतो, ज्यामुळे कोणतीही चिंता राहत नाही.",
          options: ['WhatsApp वर थेट बोला (+91 8600671512)', 'सर्व पूजा विधी पहा']
        };
      }
      if (lang === 'hi') {
        return {
          text: "हमारा लाइव सत्र Google Meet पर आपके परिवार को सीधे अनुभवी वैदिक पंडित से जोड़ता है। हम आपके स्थानीय टाइमजोन (USA, UK, कनाडा, ऑस्ट्रेलिया) के अनुसार समय निर्धारित करते हैं और आसान स्थानीय सामग्री विकल्प प्रदान करते हैं।",
          options: ['WhatsApp पर सीधे बात करें (+91 8600671512)', 'सभी पूजा अनुष्ठान देखें']
        };
      }
      return {
        text: "Our live sessions connect your family directly with an experienced Vedic Pandit over Google Meet. We adjust to your local timezone (EST, PST, GMT, AEST) and provide simple grocery list substitutes so you never feel stressed.",
        options: ['Speak directly with VKVV Pandit on WhatsApp', 'See Available Ceremonies']
      };
    }

    // 7. DEFAULT FALLBACK
    if (lang === 'mr') {
      return {
        text: "विचारल्याबद्दल धन्यवाद! प्रत्येक पूजा आपल्या स्थानिक वेळेनुसार, कुल-गोत्र आणि परंपरेनुसार आयोजित केली जाते. वैयक्तिक मार्गदर्शनासाठी आपण थेट VKVV पंडित यांच्याशी WhatsApp वर बोलू इच्छिता का?",
        options: ['WhatsApp वर थेट संपर्क साधा (+91 8600671512)', 'शुभ वेळ तपासा', 'दिवाळी पूजा दक्षिणा']
      };
    }
    if (lang === 'hi') {
      return {
        text: "पूछने के लिए धन्यवाद! प्रत्येक अनुष्ठान आपके स्थानीय समय, गोत्र और कुलपरंपरा के अनुसार आयोजित किया जाता है। क्या आप व्यक्तिगत परामर्श हेतु VKVV पंडित से सीधे WhatsApp पर जुड़ना चाहते हैं?",
        options: ['WhatsApp पर संपर्क करें (+91 8600671512)', 'शुभ समय जांचें', 'दिवाली पूजा दक्षिणा']
      };
    }
    return {
      text: "Thank you for asking! Every family ritual is coordinated with care according to your local schedule, family Gotra, and tradition. Would you like to connect directly with VKVV Pandit on WhatsApp for personal advice?",
      options: ['Chat on WhatsApp (+91 8600671512)', 'Check Auspicious Puja Time', 'Explore Ceremonies']
    };
  };

  const handleSend = (textToSend) => {
    const userText = (typeof textToSend === 'string' ? textToSend : input) || '';
    if (!userText.trim()) return;

    // Append user message
    setMessages(prev => [...prev, { sender: 'user', text: userText.trim() }]);
    setInput('');
    setIsTyping(true);

    // Generate intelligent localized response in selected language
    setTimeout(() => {
      const { text: replyText, options: replyOptions } = getLocalizedResponse(userText, currentLang);

      setMessages(prev => [...prev, { sender: 'guide', text: replyText, options: replyOptions }]);
      setIsTyping(false);

      // Save to persistent db safely
      try {
        db.saveAIChat({ userPrompt: userText, guideReply: replyText, language: currentLang });
      } catch (err) {
        console.error('Failed to save AI chat to db:', err);
      }
    }, 450);
  };

  return (
    <div
      className="vkvv-ai-backdrop"
      onClick={onClose}
    >
      <div
        className="vkvv-ai-modal"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="vkvv-ai-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <OmIcon className="w-6 h-6" color="#D4AF37" />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: '1.15rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {t.headerTitle} <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 'normal' }}>{t.headerSub}</span>
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', display: 'block' }}>{t.roleBadge}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="vkvv-ai-close-btn"
            aria-label={t.closeAria}
            title={t.closeAria}
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat Body */}
        <div className="vkvv-ai-messages-body">
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              <div
                style={{
                  maxWidth: '85%',
                  padding: '0.9rem 1.15rem',
                  borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                  background: msg.sender === 'user' ? 'var(--primary)' : '#FFFFFF',
                  color: msg.sender === 'user' ? '#FFFFFF' : 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  fontSize: '0.94rem',
                  lineHeight: '1.6'
                }}
              >
                {msg.text}
              </div>

              {/* Quick Options */}
              {msg.options && (
                <div className="ai-quick-replies">
                  {msg.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      className="ai-quick-reply-pill"
                      onClick={() => {
                        if (opt.includes('WhatsApp')) {
                          const waUrl = 'https://wa.me/918600671512?text=Namaste%20VKVV%20Pandit%2C%20I%20am%20chatting%20with%20VKVV%20AI%20and%20need%20assistance.';
                          trackWhatsAppClick({
                            link_url: waUrl,
                            link_text: opt,
                            button_location: 'vkvv_ai_guide_dialog',
                            transport_type: 'beacon'
                          });
                          window.open(waUrl, '_blank');
                        } else {
                          handleSend(opt);
                        }
                      }}
                    >
                      💡 {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div
                style={{
                  padding: '0.85rem 1.15rem',
                  borderRadius: '18px 18px 18px 2px',
                  background: '#FFFFFF',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  gap: '5px',
                  alignItems: 'center'
                }}
              >
                <div style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'vkFabPulse 1s infinite' }} />
                <div style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'vkFabPulse 1s infinite 0.2s' }} />
                <div style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'vkFabPulse 1s infinite 0.4s' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="vkvv-ai-input-bar">
          <input
            type="text"
            id="vkvv-ai-input"
            className="vkvv-ai-input-field"
            placeholder={t.inputPlaceholder}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            autoComplete="off"
          />
          <button
            id="vkvv-ai-send-btn"
            className="vkvv-ai-send-btn"
            onClick={() => handleSend()}
            aria-label={t.sendAria}
            title={t.sendAria}
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      <style>{`
        .vkvv-ai-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000000;
          background: rgba(10, 5, 2, 0.82);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          box-sizing: border-box;
        }

        .vkvv-ai-modal {
          width: 100%;
          max-width: 560px;
          height: 82vh;
          max-height: 720px;
          background: #FFFDF9;
          border-radius: 20px;
          border: 1.5px solid var(--accent-gold-border, rgba(212, 175, 55, 0.4));
          box-shadow: 0 25px 60px rgba(42, 14, 8, 0.5);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: vkvvAiSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes vkvvAiSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .vkvv-ai-header {
          flex-shrink: 0;
          background: linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%);
          color: #FAF6F0;
          padding: 1.15rem 1.35rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1.5px solid rgba(212, 175, 55, 0.3);
        }

        .vkvv-ai-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #FAF6F0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .vkvv-ai-close-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          transform: scale(1.05);
        }

        .vkvv-ai-messages-body {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.04) 0%, transparent 60%);
        }

        .ai-quick-replies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }

        .ai-quick-reply-pill {
          background: #FFFFFF;
          border: 1px solid rgba(212, 175, 55, 0.45);
          border-radius: 20px;
          padding: 0.45rem 0.9rem;
          font-size: 0.82rem;
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 5px rgba(0,0,0,0.03);
          text-align: left;
          line-height: 1.4;
        }

        .ai-quick-reply-pill:hover {
          background: rgba(212, 175, 55, 0.12);
          border-color: #D4AF37;
          transform: translateY(-1px);
        }

        .vkvv-ai-input-bar {
          flex-shrink: 0;
          padding: 0.85rem 1.15rem;
          background: #FFFFFF;
          border-top: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .vkvv-ai-input-field {
          flex: 1;
          height: 44px;
          border-radius: 22px;
          border: 1.5px solid var(--border-color);
          padding: 0 1.2rem;
          font-size: 0.92rem;
          outline: none;
          background: #FAF6F0;
          color: var(--text-primary);
          transition: border-color 0.2s;
        }

        .vkvv-ai-input-field:focus {
          border-color: var(--primary);
          background: #FFFFFF;
        }

        .vkvv-ai-send-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--primary);
          color: #FFFFFF;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .vkvv-ai-send-btn:hover {
          transform: scale(1.05);
          filter: brightness(1.1);
        }

        @media (max-width: 600px) {
          .vkvv-ai-backdrop {
            padding: 0;
          }
          .vkvv-ai-modal {
            max-width: 100%;
            height: 100vh;
            max-height: 100vh;
            border-radius: 0;
            border: none;
          }
          .vkvv-ai-input-bar {
            padding-bottom: calc(0.85rem + env(safe-area-inset-bottom, 0px));
          }
        }
      `}</style>
    </div>
  );
}
