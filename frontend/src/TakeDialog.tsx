import React, { useState } from 'react';
import { AmountCalculator } from './calculator';
import { StateStruct } from './withLiveState';
import { EthFormat } from './eth.ts';
import Seat from './Seat.tsx';
import { SeatButtonStyle } from './SeatButtonStyle.ts';
import { dialogStyle, overlayStyle } from './DialogStyle.ts';

const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  borderRadius: 6,
  border: '1px solid #444',
  background: '#111',
  color: '#fff',
  fontSize: 16,
  marginBottom: 8,
};

export const actionButtonStyle: React.CSSProperties = {
  padding: '5px 24px',
  border: 'none',
  background: '#61dafb',
  color: '#111',
  fontWeight: 600,
  fontSize: 14,
  cursor: 'pointer',
  margin: '4px 16px'
}

const subheaderStyle: React.CSSProperties = {
    fontSize: 16,
    fontWeight: 400,
    margin: 0,
    padding: 0,
}

const infoLineStyle: React.CSSProperties = {
    color: '#AAA',
    fontSize: 15,
    padding: 0,
    margin: 0,
}

interface TakeDialogProps {
  titleName?: string;
  onSubmit?: (data: { name: string; dialog: string, newAmount: bigint }) => void;
  currentState: StateStruct;
  calculator: AmountCalculator;
  iconSet: number;
}

const TakeDialog: React.FC<TakeDialogProps> = ({ titleName, onSubmit, currentState, calculator, iconSet }: TakeDialogProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [dialog, setDialog] = useState('');
  const [newAmount, setNewAmount] = useState(0n);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ name, dialog, newAmount });
    } else {
      console.log({ name, dialog });
    }
    setOpen(false);
    setName('');
    setDialog('');
  };

  const amounts = React.useMemo(
    () => {
      if (!currentState) return {
        cost: "[-]",
        payout: "[-]",
        recoop: "[-]",
        payoutPercent: 0.0,
        payoutTotal: "[-]",
        recoopPercent: 0.0
      };
      const a = calculator.getAmounts(currentState);
      setNewAmount(a.weiCost);
      const cost = Number(a.weiCost);
      const payout = Number(a.weiPayout);
      const recoop = Number(a.weiRecoop);
      return {
        cost: EthFormat(a.weiCost),
        payout: EthFormat(a.weiPayout),
        recoop: EthFormat(a.weiRecoop),
        payoutPercent: `${100.0 * (payout / cost)}`.slice(0, 5),
        payoutTotal: EthFormat(a.weiPayout - currentState.amount),
        recoopPercent: `${100.0 * (recoop / cost)}`.slice(0, 5),
      }
    },
    [calculator, currentState]
  );

  return (
    <>
      <button style={SeatButtonStyle} onClick={() => setOpen(true)}>
        Become the {titleName}
      </button>
      {open && (
        <div style={overlayStyle}>
          <form style={dialogStyle} onSubmit={handleSubmit}>
            <div style={{ maxHeight: '80vh', overflowY: 'auto' }}>
              <h2 style={{ margin: 0 }}>Become the {titleName}</h2>
              <h3 style={subheaderStyle}>Input</h3>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={36}
                  required
                />
                <textarea
                  style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
                  placeholder="Your message"
                  value={dialog}
                  onChange={e => setDialog(e.target.value)}
                  maxLength={256}
                  required
                />
              </div>
              <h3 style={subheaderStyle}>Preview</h3>
              <Seat iconSet={iconSet}
                name={titleName + " " + (name || '')}
                dialog={dialog || ''}
                blocks={[]} />
              <h3 style={subheaderStyle}>Transaction</h3>
              <div style={infoLineStyle}>You pay {amounts.cost}</div>
              <div style={infoLineStyle}>You become the new {titleName}</div>
              <div style={infoLineStyle}>The previous {titleName} receives {amounts.payout} ({amounts.payoutPercent}%)</div>
              <div style={infoLineStyle}>The dev team receives {amounts.recoop} ({amounts.recoopPercent}%)</div>
              <div style={infoLineStyle}>Transactions cannot be reversed. Read "How it works" before proceeding.</div>
            </div>
            <button type="button" onClick={() => setOpen(false)}
              aria-label="Cancel" style={SeatButtonStyle}>
              Cancel
            </button>
            <button type="submit" style={actionButtonStyle}>
              Proceed
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default TakeDialog; 