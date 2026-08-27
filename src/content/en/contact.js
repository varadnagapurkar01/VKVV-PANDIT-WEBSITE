export default {
  meta: {
    title: "Speak with a Pandit | VKVV Pandits",
    description: "Get in touch with VKVV Pandits to discuss your family ritual needs, timezone availability, and live video puja guidance. WhatsApp: +91 8600671512."
  },
  title: "We're Here to Help Your Family",
  subtitle: "Have questions about samagri, auspicious timings, or live video setups? Speak with us directly.",
  whatsappCard: {
    title: "Direct Pandit Chat on WhatsApp",
    description: "For instant guidance, click below to chat with us on WhatsApp. We typically respond within minutes to discuss your ritual needs.",
    phoneDisplay: "+91 8600671512",
    buttonText: "Chat on WhatsApp Now",
    link: "https://wa.me/918600671512?text=Namaste%20VKVV%20Pandits%2C%20I%20would%20like%20to%20enquire%20about%20guiding%20our%20family%20ritual."
  },
  formCard: {
    title: "Request Ritual Guidance",
    description: "Fill out your details below and we will contact you via WhatsApp or email with auspicious dates and prep guidance.",
    fields: {
      name: {
        label: "Your Full Name",
        placeholder: "e.g. Ananya & Rahul Sharma"
      },
      email: {
        label: "Email Address",
        placeholder: "name@example.com"
      },
      phone: {
        label: "WhatsApp Phone Number",
        placeholder: "+1 (555) 000-0000 or +44 7000 000000"
      },
      ritual: {
        label: "Select Milestone or Ritual",
        options: {
          select: "Choose your milestone...",
          griha: "Griha Pravesh (Housewarming)",
          vastu: "Vastu Shanti Puja",
          satyanarayan: "Shri Satyanarayan Puja",
          ganpati: "Ganesh Sthapana & Festival Puja",
          shraddha: "Shraddha & Pitru Tarpan",
          saptashati: "Durga Saptashati & Navratri Path",
          other: "Other Sacred Occasion / Custom Vidhi"
        }
      },
      timezone: {
        label: "Your Location & Timezone",
        placeholder: "e.g., San Jose (PST) / New York (EST) / London (GMT)"
      },
      notes: {
        label: "Preferred Dates or Special Questions",
        placeholder: "Share your target dates, family Gotra, or any household questions..."
      }
    },
    buttonText: "Submit Request via WhatsApp"
  }
};
