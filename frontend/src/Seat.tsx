import React from 'react';

interface SeatProps {
  icon: React.ReactNode;
  name: string;
  dialog: string;
}

const Seat: React.FC<SeatProps> = ({ icon, name, dialog }) => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      background: '#f5f6fa',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      padding: '16px 24px',
      minWidth: 320,
      maxWidth: 600,
      margin: '12px auto',
      gap: 20
    }}>
      <div style={{ fontSize: 36, marginRight: 20 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4 }}>{name}</div>
        <div style={{ color: '#555', fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{dialog}</div>
      </div>
    </div>
  );
};

export default Seat; 