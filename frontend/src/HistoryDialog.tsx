import React, { useState } from 'react';
import { LiveSeatProps } from './LiveSeat';
import withEventHistory from './withEventHistory.tsx';
import Seat from './Seat.tsx';
import { SeatButtonStyle } from './SeatButtonStyle.ts';
import { dialogStyle, overlayStyle } from './DialogStyle.ts';

function HistoryDialogBase(props: LiveSeatProps & { eventHistory?: any }) {
  // const { eventHistory, titleName } = props;
  const { iconSet, titleName, blocks } = props;
  const [open, setOpen] = useState(false);

  const eventHistory = {
    loading: null,
    error: null,
    events: [
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutabl",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutae",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutble",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Imtable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius thImmutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkiuhe Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Bloius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius taahe Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immuatable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blaaaokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius tasashe Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkiqwes the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius zzzthe Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      {
        transactionHash: "hash",
        args: {
          name: "Blokkius the Immutable",
          msg: "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record."
        },
        blockNumber: 123,
        utcTimestamp: 1756719860
      },
      
    ]
  }

  return (
    <>
      <button
        style={SeatButtonStyle}
        onClick={() => setOpen(true)}
      >
        Show History
      </button>
      {open && (
        <div style={overlayStyle}>
          <div style={dialogStyle}>
            <h2 style={{ margin: 0 }}>History of the {titleName}</h2>
            <div style={{ maxHeight: '80vh', overflowY: 'auto' }}>
              {eventHistory?.loading && <div>Loading...</div>}
              {eventHistory?.error && <div style={{ color: '#ff6b6b' }}>{eventHistory.error}</div>}
              {eventHistory?.events?.length === 0 && !eventHistory?.loading && <div>No history found.</div>}
              {eventHistory?.events?.length > 0 && (
                <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
                  {eventHistory.events.map((ev: any, idx: number) => (
                    <li key={ev.transactionHash + idx} style={{ marginBottom: 48, borderBottom: '1px solid #444', paddingBottom: 8 }}>
                      <div>
                        <Seat iconSet={iconSet} name={ev.args?.name} dialog={ev.args?.msg} blocks={blocks} />
                      </div>
                      <div style={{ fontSize: 12, color: '#aaa', marginRight: 12 }}>
                        Block: {ev.blockNumber} | UTC: {ev.utcTimestamp} | Tx: {ev.transactionHash}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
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
}

// Wrap withEventHistory HOC
const HistoryDialog = (props: LiveSeatProps) =>
  withEventHistory(HistoryDialogBase, {
    eventName: props.eventName,
    fromBlock: 0,
    toBlock: "latest",
    propName: "eventHistory"
  })(props);

export default HistoryDialog;
