import React, { useState } from 'react';
import { AmountCalculator } from './calculator';
import { StateStruct } from './withLiveState';
import { EthFormat } from './eth.ts';
import Seat from './Seat.tsx';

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
  minWidth: 620,
  maxWidth: 800,
  color: '#fff',
  boxShadow: '0 4px 32px rgba(0,0,0,0.2)',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
};

const inputStyle: React.CSSProperties = {
  padding: '10px 12px',
  borderRadius: 6,
  border: '1px solid #444',
  background: '#111',
  color: '#fff',
  fontSize: 16,
  marginBottom: 8,
};

const openButtonStyle: React.CSSProperties = {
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

const actionButtonStyle: React.CSSProperties = {
padding: '12px 24px',
borderRadius: 3,
border: 'none',
background: '#61dafb',
color: '#222',
fontWeight: 400,
fontSize: 14,
cursor: 'pointer',
marginTop: 0,
marginBottom: 0,
};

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
}

const TakeDialog: React.FC<TakeDialogProps> = ({ titleName, onSubmit, currentState, calculator }: TakeDialogProps) => {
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
        payoutPercent: 100.0 * (payout / cost),
        payoutTotal: EthFormat(a.weiPayout - currentState.amount),
        recoopPercent: 100.0 * (recoop / cost),
      }
    },
    [calculator, currentState]
  );

  return (
    <>
      <button style={openButtonStyle} onClick={() => setOpen(true)}>
        Become the {titleName}
      </button>
      {open && (
        <div style={modalStyle}>
          <form style={dialogStyle} onSubmit={handleSubmit}>
            <h2 style={{ margin: 0 }}>Become the {titleName}</h2>
            <h3 style={subheaderStyle}>Input</h3>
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
            <h3 style={subheaderStyle}>Preview</h3>
            <Seat icon={<span role="img" aria-label="user">🧑‍💻</span>}
              name={titleName + " " + (name || '')}
              dialog={dialog || ''} />
            <h3 style={subheaderStyle}>Transaction</h3>
            <div style={infoLineStyle}>You pay {amounts.cost}</div>
            <div style={infoLineStyle}>You become the new {titleName}</div>
            <div style={infoLineStyle}>The previous {titleName} receives {amounts.payout} ({amounts.payoutPercent} %)</div>
            <div style={infoLineStyle}>That is {amounts.payoutTotal} more than what they paid to become the {titleName}</div>
            <div style={infoLineStyle}>The dev team receives {amounts.recoop} ({amounts.recoopPercent} %)</div>

            <button type="button" onClick={() => setOpen(false)}
              aria-label="Cancel" style={actionButtonStyle}>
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