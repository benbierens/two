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
  maxWidth: 400,
  color: '#fff',
  boxShadow: '0 4px 32px rgba(0,0,0,0.2)',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
};

const closeopenButtonStyle: React.CSSProperties = {
  position: 'absolute',
  top: 16,
  right: 16,
  background: 'transparent',
  border: 'none',
  color: '#fff',
  fontSize: 24,
  cursor: 'pointer',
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
  onSubmit?: (data: { name: string; dialog: string }) => void;
  currentState: StateStruct;
  calculator: AmountCalculator;
}

const TakeDialog: React.FC<TakeDialogProps> = ({ titleName, onSubmit, currentState, calculator }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [dialog, setDialog] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ name, dialog });
    } else {
      console.log({ name, dialog });
    }
    setOpen(false);
    setName('');
    setDialog('');
  };

  const amounts = React.useMemo(
    () => {
      const a = calculator.getAmounts(currentState);
      return {
        cost: EthFormat(a.weiCost),
        payout: EthFormat(a.weiPayout),
        recoop: EthFormat(a.weiRecoop),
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
            <input
              style={inputStyle}
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
            <textarea
              style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
              placeholder="Your message"
              value={dialog}
              onChange={e => setDialog(e.target.value)}
              required
            />
            <h3 style={subheaderStyle}>Transaction</h3>
            <div style={infoLineStyle}>You pay {amounts.cost}</div>
            <div style={infoLineStyle}>You become the new {titleName}</div>
            <div style={infoLineStyle}>The previous {titleName} receives {amounts.payout}</div>
            <div style={infoLineStyle}>The dev team receives {amounts.recoop}</div>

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