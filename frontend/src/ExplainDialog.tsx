import React, { useState } from 'react';
import { AmountCalculator } from './calculator';
import { StateStruct } from './withLiveState';
import { EthFormat } from './eth.ts';

const modalStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  background: 'rgba(0,0,0,0.7)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const dialogStyle: React.CSSProperties = {
  background: '#222',
  borderRadius: 16,
  padding: 32,
  minWidth: 320,
  maxWidth: 800,
  color: '#fff',
  boxShadow: '0 4px 32px rgba(0,0,0,0.2)',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
};

const buttonStyle: React.CSSProperties = {
  padding: '12px 24px',
  borderRadius: 3,
  border: 'none',
  background: '#61dafb',
  color: '#222',
  fontWeight: 400,
  fontSize: 14,
  cursor: 'pointer',
  marginTop: 12,
  marginBottom: 24,
};

const infoLineStyle: React.CSSProperties = {
  color: '#AAA',
  fontSize: 15,
  padding: 0,
  margin: 0,
}

const ExplainDialog: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button style={buttonStyle} onClick={() => setOpen(true)}>
        How it works
      </button>
      {open && (
        <div style={modalStyle}>
          <div style={dialogStyle}>
            <h2 style={{ margin: 0 }}>Always Two</h2>
            
            <div style={infoLineStyle}>
              There are two seats: A master and an apprentice.<br/>
              You can buy a seat from its current owner by paying a fixed percentage more for it than the current owner did.<br/>
              For the master seat, it is +20%. For the apprentice seat, it is +10%.<br/>
              When you buy a seat, you can set a new name and message text for it.<br/>
              When you own a seat and someone else purchases it, you will receive most of the eth<br/>
              they used to buy it. This is guaranteed to be more than what you have paid for it<br/>
              previously. A small percentage is reserved for the project team to recoop the<br/>
              costs of hosting and development.
              <h2>Example</h2>
              <ul>
                <li>You have purchased the Master seat for 0.01 ETH.</li>
                <li>Someone else purchases it. They pay +20% more, which is 0.012 ETH.</li>
                <li>You receive 0.0118 ETH. The dev team receives the other 0.0002 ETH.</li>
              </ul>
              The same is true for the Apprentice seat, except it increases by +10% instead of +20%.
              <h2>Icons</h2>
              If you buy a seat and end your message with an IPFS CID that resolves to an image,<br/>
              then that image will be displayed as the icon for your seat. Example:<br/>
              "This is how you add an icon to your seat./ipfs://QmQqzMTavQgT4f4T5v6PWBp7XNKtoPmC9jvn12WPT3gkSE"<br/>
              The text "/ipfs://" and everything after it will be excluded from the displayed text.
            </div>
            <button style={buttonStyle} type="button" onClick={() => setOpen(false)}
              aria-label="Cancel">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ExplainDialog; 