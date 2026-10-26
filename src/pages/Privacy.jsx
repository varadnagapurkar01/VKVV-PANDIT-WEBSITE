import React from 'react';
import { Shield, CheckCircle2 } from 'lucide-react';

export default function Privacy() {
  return (
    <main className="legal-page" style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* ── HERO ─────────────────────────────────────────── */}
      <section 
        className="bg-maroon-sanctuary" 
        style={{ 
          padding: '4.5rem 0 3rem', 
          textAlign: 'center',
          color: '#FFFDF5',
          borderBottom: '1px solid var(--accent-gold-border)'
        }}
      >
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(212,175,55,0.18)', 
              border: '1px solid rgba(212,175,55,0.4)', 
              color: '#F59E0B', 
              padding: '0.4rem 1.2rem', 
              borderRadius: '50px', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              marginBottom: '1rem' 
            }}
          >
            <Shield size={16} />
            <span>Data Protection &amp; Confidentiality</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem', color: '#FFFDF5' }}>
            Privacy Policy
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem' }}>
            Last Updated: October 2026 • Respecting Your Sacred Family Privacy
          </p>
        </div>
      </section>

      {/* ── CONTENT CONTAINER ────────────────────────────── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          
          {/* Executive Visual Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>🛡️</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Strict Confidentiality</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Gotra & names used solely for puja</div>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>🚫</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Zero Ads & Data Sales</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>We never sell or share family details</div>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>🔐</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Encrypted Video Sessions</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Private links via Zoom / Meet</div>
              </div>
            </div>
          </div>

          <div 
            style={{ 
              background: '#FFFFFF', 
              borderRadius: '20px', 
              border: '1px solid rgba(212,175,55,0.3)', 
              padding: '3rem 2.5rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              lineHeight: '1.75',
              color: '#374151'
            }}
          >
            
            <div style={{ padding: '1.25rem 1.5rem', background: 'rgba(5, 150, 105, 0.08)', borderRadius: '12px', borderLeft: '4px solid #059669', marginBottom: '2.5rem' }}>
              <strong style={{ color: '#065F46', display: 'block', marginBottom: '0.25rem' }}>
                Our Privacy Pledge:
              </strong>
              <span>
                We deeply revere the sanctity of your family rituals and personal details. We never sell, rent, or trade your personal or religious information to any third party. Your Gotra and personal prayers remain strictly between your family and the officiating Acharya.
              </span>
            </div>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              1. Information We Collect
            </h2>
            <p>
              When you schedule a consultation, book a puja, or contact us through WhatsApp, phone, or website forms, we may collect:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li><strong>Contact Information:</strong> Your name, email address, WhatsApp/telephone number, city, and timezone.</li>
              <li><strong>Ritual &amp; Sankalpa Details:</strong> Names of family members participating, ancestral Gotra, birth star (Nakshatra), or Kuladevi details required solely for invoking traditional Vedic Sankalpa prayers.</li>
              <li><strong>Service Preferences:</strong> Language preferences (English, Marathi, Hindi) and auspicious family dates for scheduling live video sessions.</li>
              <li><strong>Technical Logs:</strong> IP address, browser type, and basic analytics to ensure website performance and uptime.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              2. How We Use Your Information
            </h2>
            <p>
              The information collected is strictly utilized to:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>Conduct personalized live video sessions and address your family with correct Vedic Gotra pronunciation.</li>
              <li>Send preparation checklists, meeting video links (Zoom, Google Meet), and Muhurat details.</li>
              <li>Provide ongoing ritual scheduling and ceremonial guidance.</li>
              <li>Provide direct WhatsApp support before and during ceremonies.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              3. Secure Payment Processing
            </h2>
            <p>
              All online payments on VKVV Pandit are processed securely; payments are processed by a third-party PCI-DSS compliant payment processor; we do not store card details on our servers.
            </p>
            <p>
              <strong>We do not capture, process, or store your credit card, debit card, or net banking credentials on our servers.</strong> All transactional information is encrypted using secure SSL/TLS protocols directly between your browser and the payment provider.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              4. Data Retention &amp; Security
            </h2>
            <p>
              We maintain industry-standard physical, electronic, and managerial safeguards to secure your personal data against unauthorized access, loss, or disclosure. We retain your contact information only as long as necessary to fulfill your booked services or comply with statutory accounting requirements in India.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              5. Third-Party Sharing Policy
            </h2>
            <p>
              We do not share your personal data with third parties, except in the following limited and necessary operational contexts:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li><strong>Technical Infrastructure:</strong> Encrypted video conferencing providers (e.g. Zoom, Google Meet) solely for facilitating your booked live sessions.</li>
              <li><strong>Legal Compliance:</strong> When strictly required by law enforcement or regulatory authorities pursuant to valid legal process in India.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              6. Your Rights &amp; Access
            </h2>
            <p>
              You have the right to request a copy of the personal details we hold about you, request corrections to your contact information, or ask us to delete your personal data from our active databases by emailing us at <a href="mailto:vkvvpandit@gmail.com" style={{ color: 'var(--primary)' }}>vkvvpandit@gmail.com</a>.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              7. Privacy Contact
            </h2>
            <p>
              For any questions, concerns, or requests concerning this Privacy Policy, please reach out to our privacy officer:
            </p>
            <div style={{ background: '#FAF6F0', padding: '1.25rem', borderRadius: '10px', marginTop: '0.75rem' }}>
              <strong>Varad Nagapurkar (trading as VKVV Pandit) — Privacy &amp; Data Care</strong><br />
              Registered Office: 5/26/11 Ajab Nagar, Kranti Chowk, Chhatrapati Sambhaji Nagar, Maharashtra, India<br />
              Email (Primary): <a href="mailto:vkvvpandit@gmail.com" style={{ color: 'var(--primary)' }}>vkvvpandit@gmail.com</a><br />
              Email (Secondary): <a href="mailto:varadnagapurkar01@gmail.com" style={{ color: 'var(--primary)' }}>varadnagapurkar01@gmail.com</a><br />
              Phone (Primary): <a href="tel:+918600671512" style={{ color: 'var(--primary)' }}>+91 8600671512</a><br />
              Phone (Alternate): +91 94222 11645
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
