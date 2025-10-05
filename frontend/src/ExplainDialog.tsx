import React, { useState } from 'react';
import { SeatButtonStyle } from './SeatButtonStyle.ts';
import { dialogStyle, overlayStyle } from './DialogStyle.ts';

const infoLineStyle: React.CSSProperties = {
  color: '#AAA',
  fontSize: 15,
  padding: 0,
  margin: 0,
  maxHeight: '80vh'
}

const ExplainDialog: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button style={SeatButtonStyle} onClick={() => setOpen(true)}>
        How it works
      </button>
      {open && (
        <div style={overlayStyle}>
          <div style={dialogStyle}>
            <h2 style={{ margin: 0 }}>Always Two</h2>
            <div style={{ maxHeight: '80vh', overflowY: 'auto', wordBreak: 'break-word' }}>
                There are always two seats.<br/>
                You can buy a seat from its current owner by paying a fixed percentage more for it than the current owner did. For the first seat, it is +20%. For the second seat, it is +10%.<br/>
                When you buy a seat, you set a new name and message text for it. When you own a seat and if someone else purchases it, you will receive most of the eth they used to buy it. This is guaranteed to be more than what you have paid for it previously. A small percentage is reserved for the project team to recoop the costs of hosting, development, and possibly future projects.<br/>
                Names and messages become part of the Ethereum blockchain forever. They cannot be edited or erased. Write something profound.<br/>
                <h2>Example</h2>
                <ul>
                  <li>Person A currently has the first seat, which they purchased for 0.01 ETH.</li>
                  <li>Person A's name and message text are displayed for the first seat.</li>
                  <li>Person B purchases the seat by paying +20% more, which is 0.012 ETH.</li>
                  <li>Person B's name and message text are now displayed for the first seat.</li>
                  <li>Person A receive 0.0118 ETH. The dev team receives the other 0.0002 ETH.</li>
                </ul>
                The same is true for the second seat, except it increases by +10% instead of +20%.
                <h2>Transactions</h2>
                Purchasing a seat requires a SmartContract transaction. These transactions cannot be reversed. Name and message texts set as part of a transaction cannot be edited. Transactions become part of the Ethereum blockchain indefinitely.
                <h2>Icons</h2>
                If you buy a seat and end your message with an IPFS CID that resolves to an image, then that image will be displayed as the icon for your seat. Example: "This is how you add an icon to your seat./ipfs://QmQqzMTavQgT4f4T5v6PWBp7XNKtoPmC9jvn12WPT3gkSE". The text "/ipfs://" and everything after it will be excluded from the displayed text.<br/>
                You can use the Preview in the transaction window to confirm that your icon is working before you commit to any transaction.
                <h2>Sources</h2>
                Source code for SmartContract and frontend: <a href="https://github.com/benbierens/two">Github</a>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={SeatButtonStyle}
            >
              Close
            </button>
          </div>
      </div>
      )}
    </>
  );
};

export default ExplainDialog; 