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
        <h2 style={{ margin: 0, color: '#ffb300', fontSize: 28 }}>Content Warning</h2>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, textAlign: 'center' }}>
          This application displays text and images provided by external parties, companies, or individuals. It sources this data from the Ethereum network. This application has no means to detect harmful content. Please proceed with caution. Proceed at your own risk.<br/>
        </p>
        <h2 style={{ margin: 0, color: '#ffb300', fontSize: 28 }}>Transaction Warning</h2>
        <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, textAlign: 'center' }}>
          This application can provide Ethereum transactions that the user may sign. These transactions cannot be reversed. Always use caution when signing a transaction. Proceed at your own risk.<br/>
        </p>
        <button
          onClick={handleAccept}
          style={SeatButtonStyle}
        >
          I Understand. Proceed.
        </button>
      </div>
    </div>
  );
};

export default PrototypeWarning;
