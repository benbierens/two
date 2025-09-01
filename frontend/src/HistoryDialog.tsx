import React, { useState } from 'react';
import { LiveSeatProps } from './LiveSeat';
import withEventHistory from './withEventHistory.tsx';
import Seat from './Seat.tsx';

const dialogStyle: React.CSSProperties = {
  background: '#222',
  borderRadius: 4,
  padding: 24,
  minWidth: 320,
  maxWidth: 1400,
  color: '#fff',
  boxShadow: '0 4px 32px rgba(0,0,0,0.2)',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
};

const overlayStyle: React.CSSProperties = {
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

function HistoryDialogBase(props: LiveSeatProps & { eventHistory?: any }) {
  const { eventHistory, titleName } = props;
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        style={{
          padding: '12px 24px',
          borderRadius: 3,
          border: 'none',
          background: '#61dafb',
          color: '#222',
          fontWeight: 400,
          fontSize: 14,
          cursor: 'pointer',
          marginBottom: 16,
          marginRight: 16
        }}
        onClick={() => setOpen(true)}
      >
        Show History
      </button>
      {open && (
        <div style={overlayStyle}>
          <div style={dialogStyle}>
            <h2 style={{ margin: 0 }}>History of the {titleName}</h2>
            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
              {eventHistory?.loading && <div>Loading...</div>}
              {eventHistory?.error && <div style={{ color: '#ff6b6b' }}>{eventHistory.error}</div>}
              {eventHistory?.events?.length === 0 && !eventHistory?.loading && <div>No history found.</div>}
              {eventHistory?.events?.length > 0 && (
                <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
                  {eventHistory.events.map((ev: any, idx: number) => (
                    <li key={ev.transactionHash + idx} style={{ marginBottom: 48, borderBottom: '1px solid #444', paddingBottom: 8 }}>
                      <div>
                        <Seat icon={<span role="img" aria-label="user">🧑‍💻</span>} name={ev.args?.name} dialog={ev.args?.msg} />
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
              style={{
                padding: '12px 24px',
                borderRadius: 6,
                border: 'none',
                background: '#61dafb',
                color: '#222',
                fontWeight: 500,
                fontSize: 14,
                cursor: 'pointer',
                alignSelf: 'flex-end',
              }}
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
