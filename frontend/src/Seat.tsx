import React from 'react';
import './Seat.css';

interface SeatProps {
  iconSet: number;
  name: string;
  dialog: string;
  blocks: number[];
}

function ipfsToUrl(ipfsCid: string): string {
  return `https://ipfs.io/ipfs/${ipfsCid}`;
}

function hashStr(string) {
  return Math.abs(string.split('').reduce((hash, char) => {
      return char.charCodeAt(0) + (hash << 6) + (hash << 16) - hash;
  }, 0));
}

const iconSet1 = [
  "./icon_1_1.jpg",
  "./icon_1_2.jpg",
  "./icon_1_3.jpg",
  "./icon_1_4.jpg",
  "./icon_1_5.jpg",
  "./icon_1_6.jpg",
  "./icon_1_7.jpg",
  "./icon_1_8.jpg",
  "./icon_1_9.jpg",
  "./icon_1_10.jpg",
  "./icon_1_11.jpg",
  "./icon_1_12.jpg"
]

const iconSet2 = [
  "./icon_2_1.jpg",
  "./icon_2_2.jpg",
  "./icon_2_3.jpg",
  "./icon_2_4.jpg",
  "./icon_2_5.jpg",
  "./icon_2_6.jpg",
  "./icon_2_7.jpg",
  "./icon_2_8.jpg"
]

function getDefaultIcon(iconSet, name): string {
  const byteSum = hashStr(name);

  if (iconSet > 0)  {
    const iconIndex = byteSum % iconSet2.length;
    return iconSet2[iconIndex];
  }
  const iconIndex = byteSum % iconSet1.length;
  return iconSet1[iconIndex];
}

const iconStyle = {
  width: 128,
  height: 128,
  borderRadius: '4px',
  objectFit: 'cover'
}

function isBlocked(blocks, fullHash) {
   return blocks.includes(fullHash);
}

function Seat({ iconSet, name, dialog, blocks }: SeatProps) {
  // Check if dialog contains IPFS URL
  const ipfsMatch = dialog.match(/\/ipfs:\/\/([a-zA-Z0-9]+)/);
  const ipfsImageUrl = ipfsMatch ? ipfsToUrl(ipfsMatch[1]) : null;

  // Filter out IPFS URL from dialog text when displaying image
  const displayDialog = ipfsImageUrl ? dialog.replace(/\/ipfs:\/\/[a-zA-Z0-9]+/g, '').trim() : dialog;
  const fullHash = hashStr(name + dialog);

  return (
    <div style={{
      background: '#223',
      display: 'flex',
      alignItems: 'center',
      padding: '16px 16px',
    }}>
      {isBlocked(blocks, fullHash) ? (<>
        <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 4, wordBreak: 'break-all' }}>
          This entry has been blocked by the frontend host.
        </div>
      </>) : (<>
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
        <div className="seatName">{name}
          <div className="tooltiptext">{fullHash}</div>
        </div>
        <div style={{ color: '#DDD', fontSize: 17, wordBreak: 'break-word' }}>{displayDialog}</div>
        {/* <div>{fullHash}</div> */}
      </div>
      </>)}
    </div>
  );
}

export default Seat;
