import React from 'react';

export default function MaterialsModal({ isOpen, onClose, ritual }) {
  if (!isOpen || !ritual) return null;

  return (
    <div className="materials-modal-overlay" onClick={onClose}>
      <div className="materials-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Required Materials (Samagri)</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <h4 style={{ color: 'var(--primary, #D4AF37)', marginBottom: '1rem', fontSize: '1.2rem' }}>
            {ritual.title}
          </h4>
          
          <div className="materials-list">
            <p style={{ lineHeight: '1.6', fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
              {ritual.whatsRequired || "Detailed material list will be provided here."}
            </p>
          </div>

          <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--bg-secondary, #F9F6F0)', borderRadius: '8px', borderLeft: '4px solid var(--primary, #D4AF37)' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong>Note:</strong> This is a general list. Our pandit will provide a customized, detailed list according to your exact requirements upon booking.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .materials-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10000;
          backdrop-filter: blur(4px);
        }
        .materials-modal-content {
          background: #FFFDF9;
          width: 90%;
          max-width: 600px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          overflow: hidden;
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          border-bottom: 1px solid #E5E7EB;
          background: var(--primary-light, #FFF9EB);
        }
        .modal-header h3 {
          margin: 0;
          color: var(--secondary, #2A3B4C);
          font-size: 1.4rem;
        }
        .close-btn {
          background: none;
          border: none;
          font-size: 2rem;
          line-height: 1;
          color: #6B7280;
          cursor: pointer;
          transition: color 0.2s;
        }
        .close-btn:hover {
          color: #111827;
        }
        .modal-body {
          padding: 2rem;
        }
      `}</style>
    </div>
  );
}
