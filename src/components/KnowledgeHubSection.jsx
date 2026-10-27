import React, { useState } from 'react';
import { videoCatalog } from '../assets/videoCatalog';
import SpiritualVideoCard from './SpiritualVideoCard';
import { BookOpen, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';

const knowledgeTopics = [
  {
    id: 'satyanarayan-hub',
    title: 'Why Perform Shri Satyanarayan Puja?',
    subtitle: 'Gratitude, Family Unity & Divine Harmony',
    videoId: 'vid-satyanarayan',
    description: 'Satyanarayan Puja expresses deep family gratitude to Lord Vishnu for milestones, new homes, and newborn children. The 5-chapter Katha reminds us of truth, devotion, and community sharing.',
    keyTakeaways: [
      'Brings family members together in shared devotional chanting',
      'Purifies household energy and attracts prosperity',
      'Simple Panchamrut Prasad preparation'
    ]
  },
  {
    id: 'vastu-hub',
    title: 'How Vastu Shanti Purifies New Home Energy',
    subtitle: 'Cosmic Alignment & Energy Cleansing',
    videoId: 'vid-vastu-shanti',
    description: 'Before moving into a new residence, Vastu Purusha Mandal Sthapana and Agni Homa harmonize the 5 natural elements (Pancha Bhoota) to dispel stagnant construction energy.',
    keyTakeaways: [
      'Sanctifies the living space with traditional Vedic chants',
      'Invokes Lord Vastu Purusha and 9 planetary deities for peace',
      'Provides sacred copper Kalash placement'
    ]
  },
  {
    id: 'ganesh-hub',
    title: 'Ganesh Festival Sthapana Vidhi',
    subtitle: 'Welcoming & Honoring Lord Ganesha',
    videoId: 'vid-ganesh-invitation',
    description: 'Ganesha Sthapana invokes the sacred presence of Lord Ganesha in your household. Reciting Atharva Shirsha 21 times is a revered tradition celebrating wisdom and devotion.',
    keyTakeaways: [
      'Live video guidance for Pranpratishtha & Murti Sthapana',
      '21 Durva grass and Modak Archana offerings',
      'Authentic Sthapana & Daily Aarti Guidance'
    ]
  },
  {
    id: 'rudra-hub',
    title: 'Significance of Maha Rudrabhishek',
    subtitle: 'Health, Peace & Lord Shiva’s Grace',
    videoId: 'vid-rudrabhishek',
    description: 'Bathing the Shiva Lingam with milk, honey, ghee, and bilva leaves while chanting Laghurudra mantras is a sacred tradition fostering inner tranquility and devotion.',
    keyTakeaways: [
      'Deeply meditative Vedic chanting session for inner peace',
      'Chanted by experienced Vedic pandits with Sanskrit phonetics',
      'Ideal for birthdays, family milestones, and auspicious observances'
    ]
  }
];

export default function KnowledgeHubSection() {
  const [selectedTopicId, setSelectedTopicId] = useState(knowledgeTopics[0].id);

  const activeTopic = knowledgeTopics.find(t => t.id === selectedTopicId) || knowledgeTopics[0];
  const activeVideo = videoCatalog.find(v => v.id === activeTopic.videoId) || videoCatalog[0];

  return (
    <section className="section-padding bg-sacred-pattern" style={{ borderTop: '1px solid var(--border-gold)' }}>
      <div className="container">

        {/* Section Header */}
        <div className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
          <div className="badge-sacred" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(212,175,55,0.15)', padding: '0.5rem 1.1rem', borderRadius: '99px', border: '1px solid #D4AF37', color: '#B8860B', fontWeight: 'bold' }}>
            <BookOpen style={{ width: '16px', height: '16px', color: '#D4AF37' }} />
            <span>Spiritual Knowledge Hub</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'var(--secondary)', marginBottom: '0.85rem', fontFamily: 'var(--font-heading)' }}>
            Educate First, Perform with Devotion
          </h2>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
            Learn the deep Vedic significance and steps behind every ritual before scheduling your live video session.
          </p>
        </div>

        {/* Topic Selector Tabs */}
        <div style={{ display: 'flex', gap: '0.85rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '2.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {knowledgeTopics.map((topic) => {
            const isSelected = topic.id === selectedTopicId;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopicId(topic.id)}
                style={{
                  padding: '0.75rem 1.4rem',
                  borderRadius: '50px',
                  border: isSelected ? '2px solid #D4AF37' : '1px solid var(--border-gold)',
                  background: isSelected ? 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)' : '#FFFFFF',
                  color: isSelected ? '#1A0B07' : 'var(--text-primary)',
                  fontWeight: isSelected ? '700' : '600',
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 6px 18px rgba(212,175,55,0.35)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                {topic.title}
              </button>
            );
          })}
        </div>

        {/* Active Topic Card Showcase */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem', alignItems: 'center' }}>
          
          {/* Left — Topic Educational Details */}
          <div className="animate-fade-up" style={{ background: '#FFFFFF', padding: '2.25rem', borderRadius: '24px', border: '1px solid var(--border-gold)', boxShadow: '0 15px 35px rgba(42,14,8,0.06)' }}>
            <span style={{ display: 'inline-block', background: 'rgba(212,175,55,0.15)', color: '#7A5B0B', padding: '3px 10px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: '700', marginBottom: '0.85rem' }}>
              {activeTopic.subtitle}
            </span>

            <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary)', marginBottom: '1rem', fontFamily: 'var(--font-heading)', lineHeight: '1.3' }}>
              {activeTopic.title}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              {activeTopic.description}
            </p>

            <h4 style={{ fontSize: '1.05rem', color: 'var(--secondary)', marginBottom: '0.75rem', fontFamily: 'var(--font-heading)' }}>
              Key Ritual Takeaways:
            </h4>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {activeTopic.keyTakeaways.map((takeaway, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                  <HelpCircle size={18} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20read%20the%20guide%20for%20${encodeURIComponent(activeTopic.title)}%20and%20would%20like%20to%20consult%20a%20Pandit.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-primary"
            >
              <MessageSquare size={18} />
              <span>Ask Pandit About This Ritual</span>
            </a>
          </div>

          {/* Right — Video Card */}
          <div className="animate-fade-up">
            <SpiritualVideoCard video={activeVideo} />
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .section-padding div[style*="grid-template-columns: 1.1fr 0.9fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
