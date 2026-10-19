import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, X, Send } from 'lucide-react';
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

  const handleSend = (textToSend) => {
    const userText = (typeof textToSend === 'string' ? textToSend : input) || '';
    if (!userText.trim()) return;

    // Append user message
    setMessages(prev => [...prev, { sender: 'user', text: userText.trim() }]);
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

      setMessages(prev => [...prev, { sender: 'guide', text: replyText, options: replyOptions }]);
      setIsTyping(false);

      // Save to persistent db safely
      try {
        db.saveAIChat({ userPrompt: userText, guideReply: replyText });
      } catch (err) {
        console.error('Failed to save AI chat to db:', err);
      }
    }, 500);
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
                VKVV Guide <span style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 'normal' }}>(Pandit Mitra)</span>
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', display: 'block' }}>Vedic Ritual Advisor</span>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="vkvv-ai-close-btn"
            aria-label="Close VKVV Guide"
            title="Close Guide"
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
            placeholder="Ask about rituals, samagri, or timings..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            autoComplete="off"
          />
          <button 
            id="vkvv-ai-send-btn"
            className="vkvv-ai-send-btn" 
            onClick={() => handleSend()}
            aria-label="Send message"
            title="Send"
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
          padding: 1.5rem;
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
          border-bottom: 1px solid var(--accent-gold-border, rgba(212, 175, 55, 0.4));
        }

        .vkvv-ai-close-btn {
          color: rgba(255, 255, 255, 0.85);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        .vkvv-ai-close-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          color: #FFFFFF;
          transform: scale(1.05);
        }

        .vkvv-ai-messages-body {
          flex: 1 1 0%;
          min-height: 0;
          padding: 1.25rem;
          overflow-y: auto;
          overscroll-behavior: contain;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-y;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background: #FAF6F0;
        }

        .ai-quick-replies {
          margin-top: 0.75rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          max-width: 100%;
        }

        .ai-quick-reply-pill {
          background: #FFFFFF;
          border: 1px solid var(--accent-gold-border, rgba(212, 175, 55, 0.4));
          color: var(--secondary, #2C140E);
          font-size: 0.82rem;
          font-weight: 600;
          padding: 0.45rem 0.85rem;
          border-radius: 9999px;
          cursor: pointer;
          text-align: left;
          box-shadow: 0 2px 4px rgba(0,0,0,0.03);
          transition: all 0.2s ease;
          white-space: normal;
          word-break: break-word;
          line-height: 1.35;
        }
        .ai-quick-reply-pill:hover {
          background: var(--accent-gold-light, #FDF8E6);
          border-color: #D4AF37;
          transform: translateY(-1px);
        }

        .vkvv-ai-input-bar {
          flex-shrink: 0;
          padding: 0.85rem 1.15rem;
          background: #FFFFFF;
          border-top: 1px solid var(--border-color, #E8DEC7);
          display: flex;
          gap: 0.75rem;
          align-items: center;
          box-sizing: border-box;
        }

        .vkvv-ai-input-field {
          flex: 1;
          min-width: 0;
          border-radius: 9999px;
          padding: 0.75rem 1.15rem;
          font-size: 16px;
          border: 1.5px solid var(--border-color, #E8DEC7);
          outline: none;
          background: #FAFAFA;
          color: var(--text-primary, #2C1E18);
          transition: border-color 0.2s ease;
          font-family: inherit;
        }
        .vkvv-ai-input-field:focus {
          border-color: #D4AF37;
          background: #FFFFFF;
        }

        .vkvv-ai-send-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
          color: #1A0B07;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(212, 175, 55, 0.35);
          transition: all 0.2s ease;
        }
        .vkvv-ai-send-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 16px rgba(212, 175, 55, 0.5);
        }

        /* ══ MOBILE SCREEN ADAPTATION (< 768px) ══ */
        @media (max-width: 768px) {
          .vkvv-ai-backdrop {
            padding: 0 !important;
            align-items: stretch !important;
            justify-content: stretch !important;
          }

          .vkvv-ai-modal {
            width: 100% !important;
            max-width: 100% !important;
            height: 100% !important;
            height: 100dvh !important;
            max-height: 100dvh !important;
            border-radius: 0 !important;
            border: none !important;
            box-shadow: none !important;
          }

          .vkvv-ai-header {
            padding: calc(0.85rem + env(safe-area-inset-top, 0px)) 1rem 0.85rem 1rem !important;
          }

          .vkvv-ai-messages-body {
            padding: 1rem 0.85rem !important;
          }

          .vkvv-ai-input-bar {
            padding: 0.75rem 0.85rem calc(0.75rem + env(safe-area-inset-bottom, 0px)) 0.85rem !important;
            background: #FFFFFF !important;
            border-top: 1px solid rgba(212, 175, 55, 0.3) !important;
            box-shadow: 0 -4px 15px rgba(0,0,0,0.06) !important;
          }
        }
      `}</style>
    </div>
  );
}
