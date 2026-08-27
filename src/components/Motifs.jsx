import React from 'react';

// Sacred Om Icon
export function OmIcon({ className = "w-6 h-6", color = "#D4AF37", style = {} }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill={color} xmlns="http://www.w3.org/2000/svg" style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}>
      <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm4.8 19.4c-1.2.6-2.5.9-3.8.9-3.2 0-5.8-2.2-6.5-5.2h2.4c.5 1.7 2.1 2.9 3.9 2.9.9 0 1.8-.3 2.5-.8 1-.8 1.4-2.1 1.1-3.3-.3-1.1-1.3-2-2.5-2.2l-1.3-.2c-1.9-.3-3.6-1.5-4.2-3.3-.6-1.8-.1-3.8 1.3-5.1 1.3-1.2 3.1-1.8 4.9-1.6 2.3.3 4.2 1.9 4.9 4.1h-2.4c-.5-1.1-1.5-1.9-2.7-2-.9-.1-1.8.2-2.5.8-.8.6-1.1 1.6-1 2.5.2.9 1 1.6 2 1.8l1.3.2c2.2.4 4.1 1.7 4.8 3.8.8 2.2.2 4.7-1.3 6.3l-.3.2zM21 7.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5S23.3 9 22.5 9 21 8.3 21 7.5z" />
    </svg>
  );
}

// Clean Sacred Hairline Divider with Subtle Diamond Accent (Zero 3-diya graphics)
export function MarigoldDivider({ className = "" }) {
  return (
    <div className={`sacred-hairline-divider ${className}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', margin: '2rem auto', maxWidth: '400px' }}>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(217, 119, 6, 0.4))' }} />
      <span style={{ color: '#D4AF37', fontSize: '0.9rem', opacity: 0.85 }}>✧</span>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(217, 119, 6, 0.4), transparent)' }} />
    </div>
  );
}
