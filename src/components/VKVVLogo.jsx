import React from 'react';

export default function VKVVLogo({ className = "h-12", showText = false, isLight = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}>
      <img 
        src="/vkvv-logo.png" 
        alt="VKVV Pandits Logo" 
        className={className} 
        style={{ 
          height: '52px',
          width: 'auto',
          objectFit: 'contain', 
          filter: 'drop-shadow(0 4px 12px rgba(212, 175, 55, 0.45))' 
        }} 
      />
    </div>
  );
}
