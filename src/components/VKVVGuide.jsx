import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, X, Send, Bot, Compass, CheckCircle2 } from 'lucide-react';
import { db } from '../services/db';
import { OmIcon } from './Motifs';

export default function VKVVGuide({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: 'guide',
      text: 'Namaste! I am your VKVV Vedic Guide (Pandit Mitra). How may I assist your family today?',
      options: [
        'Which Puja should I perform for moving into a new home?',
        'What household samagri do I need for Ganesh Sthapana?',
        'Tell me about Nav Chandi Pooja for family protection.',
        'How does live video guidance work for NRI families?'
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

      if (query.includes('home') || query.includes('griha') || query.includes('move') || query.includes('housewarming')) {
        replyText = "For entering a new home, we recommend Griha Pravesh paired with Vastu Shanti. This purifies the threshold, balances Vastu energy, and establishes divine protection for your family before moving in.";
        replyOptions = ['Book Griha Pravesh Consultation', 'What samagri is needed for Griha Pravesh?'];
      } else if (query.includes('ganesh') || query.includes('bappa') || query.includes('sthapana')) {
        replyText = "For Ganesh Utsav, we provide live 1-on-1 video guidance for Sthapana (Prana Pratishtha & Shodashopachara), Atharvashirsha recitation, and daily puja. Don't worry about rare items—simple supermarket flowers and modak ingredients work perfectly!";
        replyOptions = ['Book Ganesh Festival Guidance', 'Chat on WhatsApp (+91 8600671512)'];
      } else if (query.includes('nav chandi') || query.includes('durga') || query.includes('saptashati') || query.includes('protection')) {
        replyText = "Nav Chandi Pooja & Durga Path invokes supreme Shakti energy. It is ideal during Navratri, major life transitions, or whenever your household seeks health, inner strength, and divine mother grace.";
        replyOptions = ['Enquire about Nav Chandi Pooja', 'How long is the live session?'];
      } else if (query.includes('nri') || query.includes('samagri') || query.includes('video') || query.includes('how')) {
        replyText = "Our live video sessions connect your family directly with an experienced Vedic Pandit over HD video. We adjust to your local timezone (EST, PST, GMT, AEST) and provide simple grocery list substitutes so you never feel stressed.";
        replyOptions = ['Speak directly with Pandit on WhatsApp', 'See Available Ceremonies'];
      } else {
        replyText = "Thank you for asking! Every family ritual is coordinated with care according to your local schedule, family Gotra, and tradition. Would you like to connect directly with our Pandit on WhatsApp for personal advice?";
        replyOptions = ['Chat on WhatsApp (+91 8600671512)', 'Explore All Ceremonies'];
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
        style={{
          width: '100%',
          maxWidth: '560px',
          height: '90dvh', // Use dynamic viewport height for mobile keyboards
          maxHeight: '620px',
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
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.75rem', maxWidth: '90%' }}>
                  {msg.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => {
                        if (opt.includes('WhatsApp')) {
                          window.open('https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20am%20chatting%20with%20VKVV%20Guide%20and%20need%20assistance.', '_blank');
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
                        transition: 'all 0.2s ease'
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
            style={{ borderRadius: '9999px', padding: '0.75rem 1.25rem', fontSize: '0.92rem' }}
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
