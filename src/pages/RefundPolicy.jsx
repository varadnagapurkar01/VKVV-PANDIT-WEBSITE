import React from 'react';
import { RefreshCw, Clock, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function RefundPolicy() {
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
            <RefreshCw size={16} />
            <span>Policy &amp; Terms</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontFamily: 'var(--font-heading)', marginBottom: '0.75rem', color: '#FFFDF5' }}>
            Refund &amp; Cancellation Policy
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.98rem' }}>
            Policies &amp; guidelines for live video ritual sessions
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
                <div style={{ fontSize: '0.74rem', color: '#6B4C2A' }}>Confidential booking &amp; Gotra</div>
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
            
            <p>
              At <strong>Varad Nagapurkar (trading as VKVV Pandit)</strong>, we value our sacred connection with your family. We understand that emergencies, travel delays, and international timezone adjustments happen. Our cancellation and refund policy is designed to be completely fair, compassionate, and transparent.
            </p>

            {/* Quick Rules Table */}
            <div style={{ margin: '2rem 0', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ background: '#2A0E08', color: '#FFFDF5' }}>
                    <th style={{ padding: '0.85rem 1rem', borderRadius: '8px 0 0 0' }}>Cancellation Timeline</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Eligible Refund</th>
                    <th style={{ padding: '0.85rem 1rem', borderRadius: '0 8px 0 0' }}>Rescheduling Policy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #E5E7EB', background: '#F9FAFB' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>48+ Hours before scheduled Muhurat</td>
                    <td style={{ padding: '1rem', color: '#059669', fontWeight: '700' }}>100% Full Refund</td>
                    <td style={{ padding: '1rem' }}>Discuss with Pandit ji (subject to slot availability)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>24 to 48 Hours before scheduled Muhurat</td>
                    <td style={{ padding: '1rem', color: '#B45309', fontWeight: '700' }}>50% Refund</td>
                    <td style={{ padding: '1rem' }}>Discuss with Pandit ji (subject to slot availability)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #E5E7EB', background: '#F9FAFB' }}>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Less than 24 Hours before session</td>
                    <td style={{ padding: '1rem', color: '#DC2626', fontWeight: '600' }}>Non-refundable (Pandit ji slot reserved)</td>
                    <td style={{ padding: '1rem' }}>No rescheduling (slot reserved)</td>
                  </tr>
                  <tr style={{ background: '#FEF3C7' }}>
                    <td style={{ padding: '1rem', fontWeight: '700', color: '#92400E' }}>Pandit ji Unavailability / Tech Failure on our end</td>
                    <td style={{ padding: '1rem', color: '#059669', fontWeight: '800' }}>100% Immediate Refund</td>
                    <td style={{ padding: '1rem', fontWeight: '600' }}>Or alternative slot with Pandit ji at your convenience</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              1. Rescheduling Guidelines
            </h2>
            <p>
              Ritual sessions are booked for specific sacred Muhurats and Pandit ji's time is reserved exclusively for your family. Automatic or free rescheduling is not permitted. If you face an unavoidable issue or emergency on the decided date/time, please message us immediately on WhatsApp (<strong>+91 8600671512</strong>) to discuss with Pandit ji. If alternative slots are available in Pandit ji's schedule, then and only then can a session be rescheduled.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              2. Cancellation &amp; Refund Request Process
            </h2>
            <p>
              To initiate a cancellation and refund:
            </p>
            <ol style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>Send a brief message to <strong>vkvvpandit@gmail.com</strong> or WhatsApp <strong>+91 8600671512</strong> with your booking reference, registered family name, and reason for cancellation.</li>
              <li>Our support team will acknowledge and confirm eligibility within 4 to 8 hours.</li>
              <li>Once approved, the refund will be initiated directly through the third-party payment processor to your original payment method (Credit Card, Debit Card, Net Banking, or UPI).</li>
            </ol>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              3. Refund Turnaround Time
            </h2>
            <p>
              Once initiated by our finance team, refunds typically reflect in your bank account or card statement within <strong>5 to 7 business days</strong>, depending on your issuing bank and international banking networks.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              4. Unforeseen Pandit ji Unavailability
            </h2>
            <p>
              In the extremely rare event that Pandit ji cannot attend due to an emergency, illness, or technical outage on our end, our coordinator will immediately offer you:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
              <li>An immediate substitute senior Pandit ji if you prefer to proceed at the exact same Muhurat; OR</li>
              <li>An alternative slot with Pandit ji at your convenience; OR</li>
              <li>A full <strong>100% unconditional refund</strong> processed immediately.</li>
            </ul>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              5. Service Delivery Policy (No Physical Goods)
            </h2>
            <p>
              Varad Nagapurkar (trading as VKVV Pandit) provides purely live video-guided ritual facilitation, consulting, and educational Vedic chanting. We sell no physical goods, merchandise, or shipped items. All services are fulfilled digitally in real-time over interactive video links.
            </p>

            <h2 style={{ fontSize: '1.35rem', color: '#2A0E08', fontFamily: 'var(--font-heading)', marginTop: '2rem', marginBottom: '0.75rem' }}>
              6. Need Assistance?
            </h2>
            <p>
              Our sanctum team is here to help you resolve any questions with warmth and care:
            </p>
            <div style={{ background: '#FAF6F0', padding: '1.25rem', borderRadius: '10px', marginTop: '0.75rem' }}>
              <strong>Varad Nagapurkar (trading as VKVV Pandit) — Billing &amp; Booking Support</strong><br />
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
