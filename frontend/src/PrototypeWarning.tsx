import React, { useEffect } from 'react';

interface PrototypeWarningProps {
  open: boolean;
  onClose: () => void;
}

const PrototypeWarning: React.FC<PrototypeWarningProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const accepted = localStorage.getItem('prototypeWarningAccepted');
    if (accepted === 'true') {
      onClose();
    }
  }, [open]);

  const handleAccept = () => {
    localStorage.setItem('prototypeWarningAccepted', 'true');
    onClose();
  };

  if (!open) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
    }}>
      <div style={{
        background: '#222',
        borderRadius: 8,
        padding: 32,
        minWidth: 340,
        maxWidth: 540,
        color: '#fff',
        boxShadow: '0 4px 32px rgba(0,0,0,0.3)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        alignItems: 'center'
      }}>
        <h2 style={{ margin: 0, color: '#ffb300', fontSize: 28 }}>Prototype Warning</h2>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, textAlign: 'center' }}>
          This is a prototype application for demonstration purposes only.<br/>
          Do not use with real funds. Features and security are incomplete.
        </p>
        <button
          onClick={handleAccept}
          style={{
            padding: '12px 32px',
            borderRadius: 6,
            border: 'none',
            background: '#61dafb',
            color: '#222',
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            marginTop: 10,
          }}
        >
          I Understand
        </button>
      </div>
    </div>
  );
};

export default PrototypeWarning;
