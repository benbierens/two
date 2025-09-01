import React, { useEffect } from 'react';
import { SeatButtonStyle } from './SeatButtonStyle.ts';
import { dialogStyle, overlayStyle } from './DialogStyle.ts';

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
    <div style={overlayStyle}>
      <div style={dialogStyle}>
        <h2 style={{ margin: 0, color: '#ffb300', fontSize: 28 }}>Prototype Warning</h2>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, textAlign: 'center' }}>
          This is a prototype application for demonstration purposes only.<br/>
          Do not use with real funds. Features and security are incomplete.
        </p>
        <button
          onClick={handleAccept}
          style={SeatButtonStyle}
        >
          I Understand
        </button>
      </div>
    </div>
  );
};

export default PrototypeWarning;
