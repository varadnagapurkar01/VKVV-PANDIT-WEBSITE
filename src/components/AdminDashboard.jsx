import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { useSeason } from '../context/SeasonContext';
import { ShieldCheck, X, Trash2, Calendar, MessageSquare, RefreshCw, Sparkles } from 'lucide-react';

export default function AdminDashboard({ isOpen, onClose }) {
  const { seasonId, autoSeasonId, isPreviewOverride, allSeasons, offer, setPreviewSeason } = useSeason();
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [aiChats, setAiChats] = useState([]);
  const [activeTab, setActiveTab] = useState('bookings');

  const loadData = () => {
    setBookings(db.getBookings());
    setInquiries(db.getInquiries());
    setAiChats(db.getAIChats());
  };

  useEffect(() => {
    if (isOpen) loadData();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1001,
        background: 'rgba(0,0,0,0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '900px',
          height: '700px',
          background: '#FFFFFF',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.5)'
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ background: '#2A0E08', color: '#FAF6F0', padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--accent-gold-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck style={{ color: '#D4AF37', width: '24px', height: '24px' }} />
            <div>
              <h3 style={{ fontSize: '1.25rem', color: '#FFFDF5', fontFamily: 'var(--font-heading)', margin: 0 }}>
                VKVV Admin Console
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)' }}>Live Booking & Consultation Notifications</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={loadData} style={{ color: '#D4AF37', padding: '0.4rem' }}>
              <RefreshCw size={18} />
            </button>
            <button onClick={onClose} style={{ color: '#FAF6F0', padding: '0.4rem' }}>
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', background: '#FAF6F0', borderBottom: '1px solid var(--border-color)', padding: '0.5rem 1.5rem 0' }}>
          <button 
            onClick={() => setActiveTab('bookings')}
            style={{ padding: '0.75rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: activeTab === 'bookings' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'bookings' ? '3px solid var(--primary)' : 'none' }}
          >
            Requested Bookings ({bookings.length})
          </button>
          <button 
            onClick={() => setActiveTab('inquiries')}
            style={{ padding: '0.75rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: activeTab === 'inquiries' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'inquiries' ? '3px solid var(--primary)' : 'none' }}
          >
            Contact Inquiries ({inquiries.length})
          </button>
          <button 
            onClick={() => setActiveTab('aiChats')}
            style={{ padding: '0.75rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: activeTab === 'aiChats' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'aiChats' ? '3px solid var(--primary)' : 'none' }}
          >
            AI Conversations ({aiChats.length})
          </button>
          <button 
            onClick={() => setActiveTab('season')}
            style={{ padding: '0.75rem 1.25rem', fontWeight: '700', fontSize: '0.9rem', color: activeTab === 'season' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'season' ? '3px solid var(--primary)' : 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Sparkles size={15} /> Season &amp; Offer
          </button>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', background: '#FFFFFF' }}>
          {activeTab === 'bookings' && (
            <div>
              {bookings.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>
                  No booking requests submitted yet. Use any booking form or WhatsApp CTA to test persistence.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {bookings.map(item => (
                    <div key={item.id} style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.25rem', background: '#FAF6F0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '700', color: 'var(--secondary)' }}>{item.name || 'Anonymous User'}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                        <strong>Ceremony:</strong> {item.ritual || 'N/A'} | <strong>Timezone:</strong> {item.timezone || 'N/A'}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        <strong>Contact:</strong> {item.phone || item.email || 'N/A'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div>
              {inquiries.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>
                  No contact inquiries recorded yet.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {inquiries.map(item => (
                    <div key={item.id} style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.25rem', background: '#FAF6F0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: '700', color: 'var(--secondary)' }}>{item.name}</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.notes || item.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'aiChats' && (
            <div>
              {aiChats.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem 0' }}>
                  No AI Guide interactions recorded yet.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {aiChats.map(item => (
                    <div key={item.id} style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.25rem', background: '#FAF6F0' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>{new Date(item.timestamp).toLocaleString()}</div>
                      <div style={{ fontWeight: '600', color: 'var(--primary)', marginBottom: '0.3rem' }}>Q: {item.userPrompt}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>A: {item.guideReply}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'season' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ padding: '1rem 1.25rem', borderRadius: '12px', background: '#FAF6F0', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: '700', color: 'var(--secondary)', marginBottom: '0.3rem' }}>
                  Auto-Detected Season Today: <span style={{ color: '#B45309' }}>{autoSeasonId}</span>
                </div>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Active Offer: <strong>{offer.title.en}</strong> ({offer.discountPercent}% OFF)
                </div>
                {isPreviewOverride && (
                  <button
                    type="button"
                    onClick={() => setPreviewSeason('auto')}
                    style={{ marginTop: '0.65rem', padding: '0.45rem 0.9rem', borderRadius: '8px', background: '#2A0E08', color: '#FDE68A', fontSize: '0.82rem', fontWeight: 700 }}
                  >
                    Reset to Auto-Detected Season ({autoSeasonId})
                  </button>
                )}
              </div>

              <div>
                <div style={{ fontWeight: '700', marginBottom: '0.6rem', color: 'var(--secondary)' }}>
                  Preview Any Festival Season Live:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '0.65rem' }}>
                  {allSeasons.map(s => {
                    const active = s.id === seasonId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPreviewSeason(s.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.75rem 0.9rem',
                          borderRadius: '10px',
                          border: active ? '2px solid #D97706' : '1px solid var(--border-color)',
                          background: active ? '#FEF3C7' : '#FFFFFF',
                          color: '#2A0E08',
                          fontWeight: active ? '800' : '600',
                          fontSize: '0.85rem'
                        }}
                      >
                        {s.emoji} {s.label.en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div style={{ padding: '1rem 1.5rem', background: '#FAF6F0', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button 
            onClick={() => {
              if (window.confirm('Clear all stored booking and chat data?')) {
                db.clearAllData();
                loadData();
              }
            }}
            style={{ color: '#C84B1F', fontSize: '0.85rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Trash2 size={16} /> Clear All Local Data
          </button>
          <button className="btn btn-secondary" onClick={onClose} style={{ padding: '0.6rem 1.25rem', fontSize: '0.88rem' }}>
            Close Console
          </button>
        </div>
      </div>
    </div>
  );
}
