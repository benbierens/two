import React, { useState } from 'react';
import './App.css';
import LiveSeat from './LiveSeat.tsx';
import { firstCalculator, secondCalculator } from './calculator.ts';
import { ethers } from 'ethers';
import ExplainDialog from './ExplainDialog.tsx';
import PrototypeWarning from './PrototypeWarning.tsx';
import { getProvider } from './getProvider.ts';
import { getContract } from './getContract.ts';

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

function App() {
  const [error, setError] = useState<string | null>(null);
  const [showPrototypeWarning, setShowPrototypeWarning] = useState(true);
  
  const handlePrototypeClick = () => {
    localStorage.removeItem('prototypeWarningAccepted');
    setShowPrototypeWarning(true);
  };

  const takeFirst = async (data) => {
    try {
      const provider = getProvider();
      const signer = await provider.getSigner("0x10420A3dE36231E12eb601F45b4004311372dcEa");
      const acontract = getContract();
      const contract = new ethers.Contract(acontract.contractAddress, acontract.abi, signer);
      const tx = await contract.takeFirst(data.name, data.dialog, {
        value: data.newAmount
      });
      await tx.wait();
      console.log('Transaction successful:', tx.hash);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
      console.error(err);
    }
  }

  const takeSecond = async (data) => {
    try {
      const provider = getProvider();
      const signer = await provider.getSigner("0x10420A3dE36231E12eb601F45b4004311372dcEa");
      const acontract = getContract();
      const contract = new ethers.Contract(acontract.contractAddress, acontract.abi, signer);
      const tx = await contract.takeSecond(data.name, data.dialog, {
        value: data.newAmount
      });
      await tx.wait();
      console.log('Transaction successful:', tx.hash);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
      console.error(err);
    }
  }

  const clearError = () => {
    setError(null);
  }

  return (
    <div className="App">
      <PrototypeWarning open={showPrototypeWarning} onClose={() => setShowPrototypeWarning(false)} />
      <header className="App-header" style={{ position: 'relative', minHeight: '100vh' }}>
        <div style={{ marginTop: 80 }}>
          {!showPrototypeWarning && (<>
          <LiveSeat
            icon={<span role="img" aria-label="user">🧑‍💻</span>}
            eventName="FirstChanged"
            viewFunction="getFirstState"
            titleName="Master"
            onSubmit={takeFirst}
            calculator={firstCalculator}
          />
          <LiveSeat
            icon={<span role="img" aria-label="robot">🤖</span>}
            eventName="SecondChanged"
            viewFunction="getSecondState"
            titleName="Apprentice"
            onSubmit={takeSecond}
            calculator={secondCalculator}
          />
          <br/>
          <br/>
          <ExplainDialog />
          <br/>
          <button style={buttonStyle} onClick={handlePrototypeClick}>
            Content Warning
          </button>
          </>)}
        </div>
      </header>
      
      {/* Error Modal */}
      {error && (
        <div style={{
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
        }}>
          <div style={{
            background: '#222',
            borderRadius: 4,
            padding: 16,
            minWidth: 320,
            maxWidth: 600,
            color: '#fff',
            boxShadow: '0 4px 32px rgba(0,0,0,0.2)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}>
            <h2 style={{ margin: 0, color: '#ff6b6b' }}>Error</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, wordBreak: 'break-word' }}>{error}</p>
            <button
              onClick={clearError}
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
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
