import React, { useState } from 'react';
import { LiveSeatProps } from './LiveSeat';
import withEventHistory from './withEventHistory.tsx';
import Seat from './Seat.tsx';
import { SeatButtonStyle } from './SeatButtonStyle.ts';
import { dialogStyle, overlayStyle } from './DialogStyle.ts';

function HistoryDialogBase(props: LiveSeatProps & { eventHistory?: any }) {
  const { eventHistory, titleName } = props;
  const [open, setOpen] = useState(false);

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
