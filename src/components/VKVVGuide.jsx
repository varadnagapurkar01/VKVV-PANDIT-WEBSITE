import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, Compass, CheckCircle2 } from 'lucide-react';
import { db } from '../services/db';
import { trackWhatsAppClick } from '../services/analytics';
import { OmIcon } from './Motifs';

export default function VKVVGuide({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: 'guide',
      text: 'Namaste! I am your VKVV Vedic Guide (Pandit Mitra). How may I assist your family for Navratri & sacred Pujas today?',
      options: [
        'Tell me about the Annual Vedic Seva (वार्षिक वैदिक सेवा).',
        'How does Navratri Ghatasthapana work on live video?',
        'Tell me about the 5-10 Min Live Sankalp + Saptashati Path.',
        'Upcoming Birthday Puja & Ayushya Homam.',
        'Which Puja should I perform for moving into a new home?'
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Lock body scroll on mobile when AI guide is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overscrollBehavior = 'none';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overscrollBehavior = '';
    };
  }, [isOpen]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend) => {
    const userText = textToSend || input;
    if (!userText.trim()) return;

    // Append user message
    const newMessages = [...messages, { sender: 'user', text: userText }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Generate intelligent Vedic response
    setTimeout(() => {
      let replyText = '';
      let replyOptions = [];

      const query = userText.toLowerCase();

      if (query.includes('annual') || query.includes('varshik') || query.includes('subscription') || query.includes('monthly') || query.includes('year') || query.includes('seva')) {
        replyText = "Our 'Annual Vedic Seva' (वार्षिक वैदिक सेवा) provides your family with 12 months of continuous spiritual protection. Every month, sacred Abhishek (Ganpati/Shiva) and Path (Ramraksha/Saptashati) are performed in your family's Name and Gotra on flexible dates, with an annual consecrated Blessing Box (Shri Yantra, Bhasma, Kumkum, Prasad) delivered to your home!";
        replyOptions = ['Explore Annual Seva Plans', 'Chat with Pandit on WhatsApp (+91 8600671512)'];
      } else if (query.includes('birthday') || query.includes('janmotsav') || query.includes('vadhdivas') || query.includes('ayushya') || query.includes('nakshatra')) {
        replyText = "Our upcoming Vedic Birthday Puja (जन्मोत्सव पूजा) celebrates your special day with authentic Ayushya Homam, Janma Nakshatra Shanti, Markandeya Puja, and protective Ramraksha chanting for health and longevity.";
        replyOptions = ['Pre-Register Birthday on WhatsApp', 'Chat with Pandit (+91 8600671512)'];
      } else if (query.includes('navratri') || query.includes('ghatasthapana') || query.includes('durga') || query.includes('saptashati') || query.includes('sankalp') || query.includes('chandi')) {
        replyText = "For Navratri, we offer 2 flexible ways: (1) Live 1-on-1 Video Guidance where Pandit ji guides your Ghatasthapana & daily Aarti step-by-step at home, OR (2) A brief 5-10 Min Live Video Sankalp with your family, after which our Pandits perform the complete Durga Saptashati Path on your behalf.";
        replyOptions = ['Book Navratri Home Puja', 'Book 5-10 Min Live Sankalp & Path', 'Chat on WhatsApp (+91 8600671512)'];
      } else if (query.includes('home') || query.includes('griha') || query.includes('move') || query.includes('housewarming')) {
        replyText = "For entering a new home, we recommend Griha Pravesh paired with Vastu Shanti. This purifies the threshold, balances Vastu energy, and establishes divine protection for your family before moving in.";
        replyOptions = ['Book Griha Pravesh Consultation', 'What samagri is needed for Griha Pravesh?'];
      } else if (query.includes('ganesh') || query.includes('bappa') || query.includes('sthapana')) {
        replyText = "We conduct authentic Ganesh Pujas with complete Prana Pratishtha and Shodashopachara Vidhi. Our Pandits provide simple supermarket item lists so there is zero stress.";
        replyOptions = ['Enquire About Ganesh Puja', 'Chat on WhatsApp (+91 8600671512)'];
      } else if (query.includes('nri') || query.includes('samagri') || query.includes('video') || query.includes('how')) {
        replyText = "Our live video sessions connect your family directly with an experienced Vedic Pandit over HD video. We adjust to your local timezone (EST, PST, GMT, AEST) and provide simple grocery list substitutes so you never feel stressed.";
        replyOptions = ['Speak directly with Pandit on WhatsApp', 'See Available Ceremonies'];
      } else {
        replyText = "Thank you for asking! Every family ritual is coordinated with care according to your local schedule, family Gotra, and tradition. Would you like to connect directly with our Pandit on WhatsApp for personal advice?";
        replyOptions = ['Chat on WhatsApp (+91 8600671512)', 'Explore Navratri Ceremonies'];
      }

      const updated = [...newMessages, { sender: 'guide', text: replyText, options: replyOptions }];
      setMessages(updated);
      setIsTyping(false);

      // Save to persistent db
      db.saveAIChat({ userPrompt: userText, guideReply: replyText });
    }, 600);
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
      onClick={onClose}
    >
      <div 
        className="vkvv-ai-modal"
        style={{
          width: '100%',
          maxWidth: '560px',
          background: '#FFFDF9',
          borderRadius: '20px',
          border: '1px solid var(--accent-gold-border)',
          boxShadow: '0 25px 60px rgba(42, 14, 8, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, #2A0E08 0%, #1A0B07 100%)', color: '#FAF6F0', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--accent-gold-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <OmIcon className="w-6 h-6" color="#D4AF37" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: 0 }}>
                VKVV Guide <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 'normal' }}>(Pandit Mitra)</span>
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Vedic Ritual Advisor</span>
            </div>
          </div>
          <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.8)', padding: '0.4rem', borderRadius: '50%' }}>
            <X size={22} />
          </button>
        </div>

        {/* Chat Body */}
        <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#FAF6F0' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              <div 
                style={{
                  maxWidth: '85%',
                  padding: '1rem 1.25rem',
                  borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                  background: msg.sender === 'user' ? 'var(--primary)' : '#FFFFFF',
                  color: msg.sender === 'user' ? '#FFFFFF' : 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-color)',
                  fontSize: '0.95rem',
                  lineHeight: '1.6'
                }}
              >
                {msg.text}
              </div>

              {/* Quick Options */}
              {msg.options && (
                <div className="ai-quick-replies" style={{ marginTop: '0.75rem' }}>
                  {msg.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => {
                        if (opt.includes('WhatsApp')) {
                          const waUrl = 'https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20am%20chatting%20with%20VKVV%20Guide%20and%20need%20assistance.';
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
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid var(--accent-gold-border)',
                        color: 'var(--secondary)',
                        fontSize: '0.82rem',
                        fontWeight: '600',
                        padding: '0.45rem 0.85rem',
                        borderRadius: '9999px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap'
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
                  padding: '1rem 1.25rem',
                  borderRadius: '18px 18px 18px 2px',
                  background: '#FFFFFF',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  gap: '4px',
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
        <div style={{ padding: '1rem 1.25rem', background: '#FFFFFF', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <input 
            type="text"
            className="form-control"
            placeholder="Ask about rituals, samagri, or timings..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            style={{ borderRadius: '9999px', padding: '0.75rem 1.25rem', fontSize: '16px' }}
          />
          <button 
            className="btn btn-gold" 
            onClick={() => handleSend()}
            style={{ padding: '0.75rem', borderRadius: '50%', flexShrink: 0 }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
