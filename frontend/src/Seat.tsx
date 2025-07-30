import React from 'react';

interface SeatProps {
  icon: any;
  name: string;
  dialog: string;
}

function ipfsToUrl(ipfsCid: string): string {
  return `https://ipfs.io/ipfs/${ipfsCid}`;
}

function Seat({ icon, name, dialog }: SeatProps) {
  // Check if dialog contains IPFS URL
  const ipfsMatch = dialog.match(/\/ipfs:\/\/([a-zA-Z0-9]+)/);
  const ipfsImageUrl = ipfsMatch ? ipfsToUrl(ipfsMatch[1]) : null;

  // Filter out IPFS URL from dialog text when displaying image
  const displayDialog = ipfsImageUrl ? dialog.replace(/\/ipfs:\/\/[a-zA-Z0-9]+/g, '').trim() : dialog;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      background: '#15161a',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      padding: '16px 24px',
      minWidth: 320,
      maxWidth: 600,
      margin: '12px auto',
      gap: 20
    }}>
      <div style={{ fontSize: 36, marginRight: 20 }}>
        {ipfsImageUrl ? (
          <img 
            src={ipfsImageUrl} 
            alt="IPFS Image"
            style={{
              width: 128,
              height: 128,
              borderRadius: '4px',
              objectFit: 'cover'
            }}
            onError={(e) => {
              // Fallback to original icon if image fails to load
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'block';
            }}
          />
        ) : null}
        <span style={{ display: ipfsImageUrl ? 'none' : 'block' }}>{icon}</span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4 }}>{name}</div>
        <div style={{ color: '#AAA', fontSize: 15, wordBreak: 'break-word' }}>{displayDialog}</div>
      </div>
    </div>
  );
}

export default Seat; 