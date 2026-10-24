import React from 'react';

// 🏠 Griha Pravesh — House & Kalash Entryway Icon
export function GrihaPraveshIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Traditional Door Arch */}
      <path d="M12 54V28C12 18 20 10 32 10C44 10 52 18 52 28V54" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M8 54H56" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {/* Door Garland Decor */}
      <path d="M16 26C22 30 28 30 32 26C36 30 42 30 48 26" stroke="#E05A2B" strokeWidth="2" />
      {/* Kalash in Entrance */}
      <path d="M26 38H38L40 42C41 46 39 50 32 50C25 50 23 46 24 42L26 38Z" fill="#D4AF37" />
      <circle cx="32" cy="34" r="4" fill="#8B4513" />
      {/* Sacred Footprints */}
      <circle cx="28" cy="52" r="1.5" fill="#E05A2B" />
      <circle cx="36" cy="52" r="1.5" fill="#E05A2B" />
    </svg>
  );
}

// 🙏 Satyanarayan Puja — Lord Vishnu Paduka & Prasad Icon
export function SatyanarayanIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lotus Platform Base */}
      <path d="M16 46C24 52 40 52 48 46C56 40 48 34 32 34C16 34 8 40 16 46Z" fill="#E05A2B" opacity="0.2" />
      {/* Vishnu Paduka / Crown Symbol */}
      <path d="M32 12L37 24L48 26L40 34L42 45L32 39L22 45L24 34L16 26L27 24L32 12Z" fill="url(#satyaGold)" />
      {/* Tulsi Leaf Accent */}
      <path d="M32 20C28 16 24 18 24 22C24 26 32 30 32 30C32 30 40 26 40 22C40 18 36 16 32 20Z" fill="#2E8B57" opacity="0.9" />
      <defs>
        <linearGradient id="satyaGold" x1="16" y1="12" x2="48" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3C048" />
          <stop offset="1" stopColor="#B8860B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// 🔱 Rudrabhishek — Shivling & Trishul Icon
export function RudrabhishekIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shivling Base (Pindi) */}
      <ellipse cx="32" cy="46" rx="20" ry="8" fill="#2A0E08" stroke={color} strokeWidth="2" />
      <rect x="24" y="24" width="16" height="22" rx="8" fill="#1A0B07" stroke={color} strokeWidth="2" />
      {/* Tripundra Line */}
      <path d="M26 32H38" stroke="#FAF6F0" strokeWidth="1.5" />
      <path d="M26 35H38" stroke="#FAF6F0" strokeWidth="1.5" />
      <circle cx="32" cy="33.5" r="1.5" fill="#E05A2B" />
      {/* Water Drops (Abhishek) */}
      <circle cx="32" cy="14" r="2" fill="#00BFFF" />
      <circle cx="32" cy="19" r="1.5" fill="#00BFFF" />
      {/* Trishul Outline Accent */}
      <path d="M50 16V44M44 22C44 28 50 28 50 28C50 28 56 28 56 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// 🐘 Ganesh Festival — Artistic Ganesha & Modak Icon
export function GaneshIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crown / Mukut */}
      <path d="M24 16L32 6L40 16H24Z" fill="url(#ganeshGold)" />
      {/* Ganesha Face / Trunk Curve */}
      <path d="M20 22C20 18 44 18 44 22C44 32 36 34 36 40C36 44 40 44 40 44" stroke="#E05A2B" strokeWidth="4" strokeLinecap="round" />
      {/* Ears */}
      <path d="M18 24C10 24 12 34 20 32" stroke="url(#ganeshGold)" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 24C54 24 52 34 44 32" stroke="url(#ganeshGold)" strokeWidth="3" strokeLinecap="round" />
      {/* Modak in hand */}
      <path d="M44 46C44 42 48 40 50 40C52 40 56 42 56 46C56 50 44 50 44 46Z" fill="#F3C048" stroke="#B8860B" />
      {/* Tilak */}
      <path d="M32 18V24" stroke="#E05A2B" strokeWidth="2" />
      <circle cx="32" cy="21" r="1.5" fill="#FFE600" />
      <defs>
        <linearGradient id="ganeshGold" x1="12" y1="6" x2="54" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3C048" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// 🌺 Nav Chandi Pooja — Maa Durga Flame & Trishul Icon
export function NavChandiIcon({ className = "w-8 h-8", color = "#E05A2B" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Lotus Base */}
      <path d="M32 40C20 40 12 48 12 48C20 54 44 54 52 48C52 48 44 40 32 40Z" fill={color} opacity="0.25" />
      {/* Sacred Trishul */}
      <path d="M32 10V52" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 20C20 32 32 32 32 32C32 32 44 32 44 20" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 16L20 20M44 16L44 20M32 10L32 6" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
      {/* Sacred Red Kumkum Flame Glow */}
      <circle cx="32" cy="24" r="5" fill="#E05A2B" />
      <circle cx="32" cy="24" r="2.5" fill="#FFE600" />
    </svg>
  );
}

// 🏡 Vastu Shanti — Sacred Havan Kund & Mandala Icon
export function VastuShantiIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Havan Kund Layers */}
      <path d="M12 46H52L46 56H18L12 46Z" fill="#2A0E08" stroke={color} strokeWidth="2" />
      <path d="M16 40H48L44 46H20L16 40Z" fill="#3A160E" stroke={color} strokeWidth="1.5" />
      {/* Sacred Fire Flames */}
      <path d="M32 16C32 16 26 26 26 32C26 36 29 40 32 40C35 40 38 36 38 32C38 26 32 16 32 16Z" fill="#FF4500" />
      <path d="M32 22C32 22 28 29 28 33C28 36 30 38 32 38C34 38 36 36 36 33C36 29 32 22 32 22Z" fill="#FFE600" />
    </svg>
  );
}

// 🕊 Shraddha — Ancestral Tarpan & Sacred Grass Icon
export function ShraddhaIcon({ className = "w-8 h-8", color = "#D4AF37" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Copper Water Pot (Lota) */}
      <path d="M22 32H42L45 37C46 43 43 51 32 51C21 51 18 43 19 37L22 32Z" fill="#B8860B" stroke={color} strokeWidth="1.5" />
      {/* Darbha Grass Blades */}
      <path d="M28 32C24 22 20 12 20 12" stroke="#2E8B57" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 32C32 20 32 10 32 10" stroke="#2E8B57" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M36 32C40 22 44 12 44 12" stroke="#2E8B57" strokeWidth="2.5" strokeLinecap="round" />
      {/* Water Stream Pouring */}
      <path d="M32 38C32 38 36 44 36 48" stroke="#00BFFF" strokeWidth="2" strokeDasharray="2 2" />
    </svg>
  );
}
