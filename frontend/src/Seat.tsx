import React from 'react';

interface SeatProps {
  iconSet: number;
  name: string;
  dialog: string;
}

function ipfsToUrl(ipfsCid: string): string {
  return `https://ipfs.io/ipfs/${ipfsCid}`;
}

const iconSet1 = [
  "./icon_1_1.png",
  "./icon_1_2.png"
]

const iconSet2 = [
  "./icon_2_1.png",
  "./icon_2_2.png"
]

function getDefaultIcon(iconSet, name): string {
  const utf8Encode = new TextEncoder();
  const bytes = utf8Encode.encode(name);
  const byteSum = bytes.reduce((p, c) => c + p);

  if (iconSet > 0)  {
    const iconIndex = byteSum % iconSet2.length;
    return iconSet2[iconIndex];
  }
  const iconIndex = byteSum % iconSet2.length;
  return iconSet1[iconIndex];
}

const iconStyle = {
  width: 128,
  height: 128,
  borderRadius: '4px',
  objectFit: 'cover'
}

function Seat({ iconSet, name, dialog }: SeatProps) {
  // Check if dialog contains IPFS URL
  const ipfsMatch = dialog.match(/\/ipfs:\/\/([a-zA-Z0-9]+)/);
  const ipfsImageUrl = ipfsMatch ? ipfsToUrl(ipfsMatch[1]) : null;

  // Filter out IPFS URL from dialog text when displaying image
  const displayDialog = ipfsImageUrl ? dialog.replace(/\/ipfs:\/\/[a-zA-Z0-9]+/g, '').trim() : dialog;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '16px 16px',
    }}>
      <div style={{ fontSize: 36, marginRight: 20 }}>
        {ipfsImageUrl ? (
          <img 
            src={ipfsImageUrl} 
            alt="IPFS Image"
            style={iconStyle}
            onError={(e) => {
              // Fallback to original icon if image fails to load
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'block';
            }}
          />
        ) : (<img style={iconStyle} src={getDefaultIcon(iconSet, name)}/>)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4, wordBreak: 'break-all' }}>{name}</div>
        <div style={{ color: '#DDD', fontSize: 17, wordBreak: 'break-word' }}>{displayDialog}</div>
      </div>
    </div>
  );
}

export default Seat;
