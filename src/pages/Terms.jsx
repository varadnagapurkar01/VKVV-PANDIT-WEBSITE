import React from 'react';
import { ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { MarigoldDivider } from '../components/Motifs';

export default function Terms() {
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
            <FileText size={16} />
            <span>Legal Agreement</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem', color: '#FFFDF5' }}>
            Terms &amp; Conditions
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem' }}>
            Last Updated: October 2026 • Effective Immediately
          </p>
        </div>
      </section>

      {/* ── CONTENT CONTAINER ────────────────────────────── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: '860px', margin: '0 auto' }}>
          
          {/* Executive Visual Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>📹</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Digital Service</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Delivered live over Google Meet</div>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>🔒</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Your Details Stay Private</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>PCI-DSS gateway, zero stored cards</div>
              </div>
            </div>
            <div style={{ background: '#FFFFFF', padding: '1.1rem', borderRadius: '14px', border: '1px solid rgba(212,175,55,0.3)', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span style={{ fontSize: '1.4rem' }}>💬</span>
              <div>
                <div style={{ fontWeight: '800', fontSize: '0.88rem', color: '#2A0E08' }}>Questions? WhatsApp Us</div>
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Message directly at +91 8600671512</div>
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
            
            <div style={{ padding: '1.25rem 1.5rem', background: 'rgba(212,175,55,0.08)', borderRadius: '12px', borderLeft: '4px solid #D4AF37', marginBottom: '2.5rem' }}>
              <strong style={{ color: '#2A0E08', display: 'block', marginBottom: '0.25rem' }}>
                Summary of Core Understanding:
              </strong>
              <span>
                Our sessions provide ritual guidance and religious education based on Hindu tradition. We do not guarantee any specific outcomes, health cures, or financial fortunes. All ceremonies are educational and devotional facilitations.
              </span>
            </div>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing the website of <strong>Varad Nagapurkar (trading as VKVV Pandit)</strong> (accessible at <a href="https://vkvvpandit.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>vkvvpandit.com</a>) or booking any live ritual session, consultation, or annual seva, you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with any part of these terms, please refrain from using our services.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              2. Description of Services
            </h2>
            <p>
              Varad Nagapurkar (trading as VKVV Pandit) provides live, one-on-one video-guided Hindu ritual sessions (including but not limited to Diwali Lakshmi Puja, Satyanarayan Puja, Vastu Shanti, Navratri Ghatasthapana, Birthday Ayushya Sukta, and Annual Family Seva) conducted by qualified Vedic Pandits over Google Meet. Services also include:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>Auspicious Muhurat calculations tailored to the client's local timezone.</li>
              <li>Pantry-friendly puja samagri substitute checklists.</li>
              <li>Live interactive step-by-step recitation and instruction.</li>
              <li>Step-by-step guidance on setting up your home altar using household items.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              3. Religious &amp; Devotional Nature — No Guaranteed Outcomes
            </h2>
            <p>
              All rituals, pujas, stotras, and mantras guided or performed by VKVV Pandit are religious, spiritual, and educational observances rooted in traditional Sanatana Dharma scriptures. 
            </p>
            <p>
              <strong>Important Statutory Clarification:</strong> VKVV Pandit does not practice black magic, tantric remedies, occult cures, or astrological determinism. We make no guarantees, warranties, or representations that performing any puja will produce specific material, health, legal, marital, or financial outcomes. Our services are spiritual and devotional in nature.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              4. Booking, Pricing &amp; Advance Payments
            </h2>
            <p>
              All fees and dakshina amounts are clearly communicated in the client's applicable currency prior to booking confirmation. Session bookings are secured upon full advance payment; payments are processed by a third-party PCI-DSS compliant payment processor; we do not store card details on our servers.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              5. Rescheduling, Cancellations &amp; Refunds
            </h2>
            <p>
              We understand that family plans and timezones can change. Full details of our cancellation and rescheduling policies are set out in our dedicated <a href="/refund-policy" style={{ color: 'var(--primary)', fontWeight: 600 }}>Refund &amp; Cancellation Policy</a>:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li><strong>Rescheduling:</strong> Sessions cannot be freely rescheduled. If an issue occurs, discuss directly with Pandit ji; if alternative slots are free, then and only then rescheduling is possible.</li>
              <li><strong>Cancellations:</strong> Full 100% refund for cancellations initiated 48+ hours prior to the scheduled Muhurat.</li>
              <li><strong>Pandit ji Unavailability:</strong> In the rare event Pandit ji is unavailable due to an emergency, you will receive an immediate 100% refund or alternative slot.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              6. Client Conduct &amp; Technical Requirements
            </h2>
            <p>
              To ensure a sacred and seamless session, clients agree to:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>Maintain a stable high-speed internet connection and functional camera/audio.</li>
              <li>Maintain a respectful, quiet devotional atmosphere during the video session.</li>
              <li>Provide accurate family names, Gotras, and contact details for the sacred Sankalpa.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              7. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, Varad Nagapurkar (trading as VKVV Pandit) and its Pandits shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with the use of our services or website. Our total aggregate liability for any claim shall not exceed the actual fee paid for the specific session in dispute.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              8. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising under or in connection with these terms shall be subject to the exclusive jurisdiction of the <strong>Courts of Chhatrapati Sambhaji Nagar, Maharashtra, India</strong>.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              9. Contact Information
            </h2>
            <p>
              If you have any questions regarding these Terms, please contact us at:
            </p>
            <div style={{ background: '#FAF6F0', padding: '1.25rem', borderRadius: '10px', marginTop: '0.75rem' }}>
              <strong>Varad Nagapurkar (trading as VKVV Pandit)</strong><br />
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
