import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, MessageSquare } from 'lucide-react';
import contactContent from '../content/en/contact';
import { useLanguage } from '../context/LanguageContext';
import { leadService, sendLeadNotification, openWhatsApp } from '../services/leadService';
import { trackWhatsAppClick, trackGenerateLead } from '../services/analytics';

export default function ContactForm({ initialTimezone = '' }) {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    ritual: '',
    timezone: initialTimezone || '',
    notes: ''
  });

  useEffect(() => {
    if (initialTimezone) {
      setFormData(prev => ({
        ...prev,
        timezone: initialTimezone
      }));
    }
  }, [initialTimezone]);

  const { fields } = contactContent.formCard;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    trackGenerateLead({
      lead_type: 'booking_form_submission',
      form_name: 'contact_booking_form',
      ritual_name: formData.ritual || 'Contact Form Inquiry',
      customer_name: formData.name,
      customer_phone: formData.phone,
      customer_location: formData.timezone,
      transport_type: 'beacon'
    });

    // Save lead to local database & trigger admin notification
    leadService.addBooking({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      ritual: formData.ritual,
      location: formData.timezone,
      notes: formData.notes
    });

    const message = `Namaste VKVV Pandit!\n\n` +
      `My Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `WhatsApp Phone: ${formData.phone}\n` +
      `Selected Milestone/Ritual: ${formData.ritual}\n` +
      `Location & Timezone: ${formData.timezone}\n` +
      `Preferred Dates & Notes: ${formData.notes || 'N/A'}\n\n` +
      `I would like to enquire about guiding our family ritual live over video.`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/918600671512?text=${encodedMessage}`;

    trackWhatsAppClick({
      link_url: waUrl,
      link_text: 'Submit & Consult on WhatsApp',
      button_location: 'contact_booking_form',
      transport_type: 'beacon'
    });

    // Send Web3Forms email notification (max 4 sec timeout)
    await sendLeadNotification({
      name: formData.name,
      phone: formData.phone,
      country: formData.timezone || 'Not Specified',
      ritual: formData.ritual || 'Contact Form Inquiry',
      preferredLanguage: language || 'en',
      dateTime: new Date().toLocaleString(),
      message: `Email: ${formData.email} | Notes/Dates: ${formData.notes || 'N/A'}`,
      pageUrl: typeof window !== 'undefined' ? window.location.href : ''
    });

    openWhatsApp(waUrl);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        {/* Name */}
        <div className="form-group" style={{ margin: 0, minWidth: 0 }}>
          <label className="form-label" htmlFor="form-name" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.name.label}</label>
          <input
            id="form-name"
            type="text"
            name="name"
            className="form-control"
            placeholder={fields.name.placeholder}
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', boxSizing: 'border-box', minWidth: 0, padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem' }}
          />
        </div>

        {/* Email */}
        <div className="form-group" style={{ margin: 0, minWidth: 0 }}>
          <label className="form-label" htmlFor="form-email" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.email.label}</label>
          <input
            id="form-email"
            type="email"
            name="email"
            className="form-control"
            placeholder={fields.email.placeholder}
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', boxSizing: 'border-box', minWidth: 0, padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        {/* Phone */}
        <div className="form-group" style={{ margin: 0, minWidth: 0 }}>
          <label className="form-label" htmlFor="form-phone" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.phone.label}</label>
          <input
            id="form-phone"
            type="tel"
            name="phone"
            className="form-control"
            placeholder={fields.phone.placeholder}
            value={formData.phone}
            onChange={handleChange}
            required
            style={{ width: '100%', boxSizing: 'border-box', minWidth: 0, padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem' }}
          />
        </div>

        {/* Timezone */}
        <div className="form-group" style={{ margin: 0, minWidth: 0 }}>
          <label className="form-label" htmlFor="form-timezone" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.timezone.label}</label>
          <input
            id="form-timezone"
            type="text"
            name="timezone"
            className="form-control"
            placeholder={fields.timezone.placeholder}
            value={formData.timezone}
            onChange={handleChange}
            required
            style={{ width: '100%', boxSizing: 'border-box', minWidth: 0, padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem' }}
          />
        </div>
      </div>

      {/* Ritual Selector */}
      <div className="form-group" style={{ margin: 0 }}>
        <label className="form-label" htmlFor="form-ritual" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.ritual.label}</label>
        <select
          id="form-ritual"
          name="ritual"
          className="form-control"
          value={formData.ritual}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem', background: '#FFF' }}
        >
          <option value="">{fields.ritual.options.select}</option>
          <option value="Griha Pravesh (Housewarming)">{fields.ritual.options.griha}</option>
          <option value="Vastu Shanti Puja">{fields.ritual.options.vastu}</option>
          <option value="Shri Satyanarayan Puja">{fields.ritual.options.satyanarayan}</option>
          <option value="Ganesh Sthapana & Festival Puja">{fields.ritual.options.ganpati}</option>
          <option value="Shraddha & Pitru Tarpan">{fields.ritual.options.shraddha}</option>
          <option value="Durga Saptashati & Navratri Path">{fields.ritual.options.saptashati}</option>
          <option value="Other Custom Ritual">{fields.ritual.options.other}</option>
        </select>
      </div>

      {/* Notes / Message */}
      <div className="form-group" style={{ margin: 0 }}>
        <label className="form-label" htmlFor="form-notes" style={{ fontWeight: '600', color: 'var(--secondary)' }}>{fields.notes.label}</label>
        <textarea
          id="form-notes"
          name="notes"
          className="form-control"
          placeholder={fields.notes.placeholder}
          value={formData.notes}
          onChange={handleChange}
          rows="4"
          style={{ width: '100%', padding: '0.8rem', border: '1px solid #D1D5DB', borderRadius: '8px', fontSize: '0.95rem', resize: 'vertical' }}
        />
      </div>

      {/* Submit Button */}
      <button 
        type="submit" 
        className="btn btn-whatsapp"
        style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', marginTop: '0.5rem' }}
      >
        <MessageSquare size={20} />
        <span>Submit Booking & Open WhatsApp</span>
      </button>
    </form>
  );
}
