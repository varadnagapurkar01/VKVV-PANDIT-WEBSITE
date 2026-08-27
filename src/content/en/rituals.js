export default {
  meta: {
    title: "Sacred Milestones & Ritual Offerings | VKVV Pandits",
    description: "Explore traditional Vedic rituals guided live via video call by authentic pandits. From Griha Pravesh to Satyanarayan, Vastu Shanti, Rudrabhishek, and Nav Chandi Pooja."
  },
  title: "Sacred Milestones",
  subtitle: "Authentic Vedic Vidhi tailored for your home, schedule, and life occasion",
  whatsappEnquiryMessage: "Namaste VKVV Pandits! I would like to inquire about guiding our family through the {PujaName} ceremony.",
  lifeEvents: [
    {
      id: "new-home",
      icon: "🏠",
      title: "Moving to a new home",
      subtitle: "Housewarming & Energy Cleansing",
      description: "Establish peace, divine protection, and cosmic harmony before stepping into your new residence.",
      recommendedIds: ["vastu-shanti", "satyanarayan", "shanti-paat"]
    },
    {
      id: "family-baby",
      icon: "🙏",
      title: "Welcoming a child or a family milestone",
      subtitle: "Gratitude & Child Blessings",
      description: "Express heart-felt gratitude, seek health for mother and child, and invoke divine grace.",
      recommendedIds: ["janmotsav", "shanti-paat", "ram-raksha", "hanuman-paat"]
    },
    {
      id: "new-job",
      icon: "💼",
      title: "Got a new job",
      subtitle: "Removing Obstacles & Invoking Growth",
      description: "Ensure your new career journey begins with auspicious blessings and success.",
      recommendedIds: ["shanti-paat", "prdnya-vivardhan"]
    },
    {
      id: "ancestral-remembrance",
      icon: "🕊",
      title: "Honoring an Ancestor and Peace",
      subtitle: "Pitru Tarpan & Shraddha Rituals",
      description: "Perform sacred ancestral offerings with exact Gotra Vidhi to seek peace for departed souls.",
      recommendedIds: ["shraddha", "pitru-tarpan"]
    }
  ],
  items: {
    // ---- MOVING TO A NEW HOME ----
    "vastu-shanti": {
      id: "vastu-shanti",
      title: "Vastu Shanti Puja",
      imageUrl: "/ritule-photo/Vastushanti.png",
      tagline: "Purifying your new home with cosmic energy.",
      description: "Aligning your living space with universal energies.",
      hook: "Cleansing stagnant energy to bring peace into your household.",
      whatsRequired: "Copper plate/bowl, coconut, akshata (rice), kumkum, flowers, ghee diya, and Vastu yantra image.",
    },
    "satyanarayan": {
      id: "satyanarayan",
      title: "Satyanarayan Puja",
      imageUrl: "/ritule-photo/Satynarayan.png",
      tagline: "Expressing family gratitude and harmony.",
      description: "Shared prayer to Lord Vishnu for family milestones.",
      hook: "Expressing deep gratitude and uniting the family in divine vibrations.",
      whatsRequired: "Lord Vishnu photo, panchamrut items, flowers, fruits, and homemade Prasad.",
    },
    "shanti-paat": {
      id: "shanti-paat",
      title: "Shanti Paat",
      imageUrl: "/ritule-photo/Shanti Path.png",
      tagline: "Invoking deep peace and harmony.",
      description: "Sacred chanting for universal peace.",
      hook: "Chanting mantras with multiple brahmans to bring ultimate peace.",
      whatsRequired: "Asana, water pot, flowers, incense.",
    },

    // ---- WELCOMING A CHILD / FAMILY MILESTONE ----
    "janmotsav": {
      id: "janmotsav",
      title: "Janmotsav Celebration",
      imageUrl: "/ritule-photo/Janmotsav  or BirthDay.png",
      tagline: "Celebrating new life with divine grace.",
      description: "Auspicious rituals to welcome and bless a new child.",
      hook: "Celebrating the birth of a child with joyous prayers.",
      whatsRequired: "New clothes, sweets, flowers, diya.",
    },
    "ram-raksha": {
      id: "ram-raksha",
      title: "Ram Raksha Paat",
      imageUrl: "/ritule-photo/Ram Raksha Path.png",
      tagline: "Seeking the divine protection of Lord Rama.",
      description: "Chanting the protective shield of Rama.",
      hook: "Reciting the Ram Raksha stotra for ultimate protection.",
      whatsRequired: "Lord Rama photo, diya, incense, flowers.",
    },
    "hanuman-paat": {
      id: "hanuman-paat",
      title: "Hanuman Paat",
      imageUrl: "/ritule-photo/Hanuman Chalisa Path.png",
      tagline: "Invoking strength and courage.",
      description: "Devotional recitation dedicated to Lord Hanuman.",
      hook: "Chanting Hanuman Chalisa for courage and devotion.",
      whatsRequired: "Hanuman photo, red flowers, sindoor, diya.",
    },

    // ---- GOT A NEW JOB ----
    "prdnya-vivardhan": {
      id: "prdnya-vivardhan",
      title: "Prdnya Vivardhan Stotram Paat",
      imageUrl: "/ritule-photo/Pradnyvivardhan stotra .png",
      tagline: "Enhancing wisdom and intellect.",
      description: "Sacred chanting for intellectual growth and career success.",
      hook: "Chanting for intellect and career advancement.",
      whatsRequired: "Saraswati photo, diya, yellow flowers.",
    },

    // ---- HONORING AN ANCESTOR AND PEACE ----
    "shraddha": {
      id: "shraddha",
      title: "Shraddha",
      imageUrl: "/ritule-photo/Shraddha.png",
      tagline: "Honoring departed souls.",
      description: "Solemn ritual to pay homage to ancestors.",
      hook: "Offering prayers and respect to our forefathers.",
      whatsRequired: "Black sesame seeds, water pot, cooked rice, darbha grass.",
    },
    "pitru-tarpan": {
      id: "pitru-tarpan",
      title: "Pitru Tarpan on 14th day",
      imageUrl: "/ritule-photo/Pitru Tarpan.png",
      tagline: "Fulfilling ancestral duties.",
      description: "Specific offerings made on the 14th day.",
      hook: "Providing offerings to our ancestors to grant them peace.",
      whatsRequired: "Black sesame, water, copper vessel.",
    }
  }
};
