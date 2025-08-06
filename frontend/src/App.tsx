import React, { useState } from 'react';
import './App.css';
import LiveSeat from './LiveSeat.tsx';
import { firstCalculator, secondCalculator } from './calculator.ts';
import { ethers } from 'ethers';
import ExplainDialog from './ExplainDialog.tsx';
import PrototypeWarning from './PrototypeWarning.tsx';

const rpcUrl = 'http://localhost:3000/rpc';
const contractAddress = "0xF9EF674780e21B74DE3141f41d751bc6c1507FA5";
const abi = [{  "inputs": [{  "internalType": "address",  "name": "initialOwner",  "type": "address"},{  "internalType": "uint256",  "name": "initialAmount",  "type": "uint256"},{  "internalType": "string",  "name": "initialName",  "type": "string"},{  "internalType": "string",  "name": "initialMessage",  "type": "string"}  ],  "stateMutability": "payable",  "type": "constructor"},{  "anonymous": false,  "inputs": [{  "indexed": false,  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "indexed": false,  "internalType": "address",  "name": "newOwner",  "type": "address"},{  "indexed": false,  "internalType": "string",  "name": "name",  "type": "string"},{  "indexed": false,  "internalType": "string",  "name": "msg",  "type": "string"}  ],  "name": "FirstChanged",  "type": "event"},{  "anonymous": false,  "inputs": [{  "indexed": false,  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "indexed": false,  "internalType": "address",  "name": "newOwner",  "type": "address"},{  "indexed": false,  "internalType": "string",  "name": "name",  "type": "string"},{  "indexed": false,  "internalType": "string",  "name": "msg",  "type": "string"}  ],  "name": "SecondChanged",  "type": "event"},{  "inputs": [],  "name": "first",  "outputs": [{  "internalType": "address payable",  "name": "owner",  "type": "address"},{  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "internalType": "string",  "name": "name",  "type": "string"},{  "internalType": "string",  "name": "message",  "type": "string"}  ],  "stateMutability": "view",  "type": "function"},{  "inputs": [],  "name": "getFirstState",  "outputs": [{  "internalType": "address",  "name": "owner",  "type": "address"},{  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "internalType": "string",  "name": "name",  "type": "string"},{  "internalType": "string",  "name": "message",  "type": "string"}  ],  "stateMutability": "view",  "type": "function"},{  "inputs": [],  "name": "getSecondState",  "outputs": [{  "internalType": "address",  "name": "owner",  "type": "address"},{  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "internalType": "string",  "name": "name",  "type": "string"},{  "internalType": "string",  "name": "message",  "type": "string"}  ],  "stateMutability": "view",  "type": "function"},{  "inputs": [],  "name": "recoop",  "outputs": [{  "internalType": "address payable",  "name": "",  "type": "address"}  ],  "stateMutability": "view",  "type": "function"},{  "inputs": [],  "name": "second",  "outputs": [{  "internalType": "address payable",  "name": "owner",  "type": "address"},{  "internalType": "uint256",  "name": "amount",  "type": "uint256"},{  "internalType": "string",  "name": "name",  "type": "string"},{  "internalType": "string",  "name": "message",  "type": "string"}  ],  "stateMutability": "view",  "type": "function"},{  "inputs": [{  "internalType": "string",  "name": "newName",  "type": "string"},{  "internalType": "string",  "name": "newMessage",  "type": "string"}  ],  "name": "takeFirst",  "outputs": [],  "stateMutability": "payable",  "type": "function"},{  "inputs": [{  "internalType": "string",  "name": "newName",  "type": "string"},{  "internalType": "string",  "name": "newMessage",  "type": "string"}  ],  "name": "takeSecond",  "outputs": [],  "stateMutability": "payable",  "type": "function"}  ];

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

  const getProvider = () =>{
      if (rpcUrl) {
        return new ethers.JsonRpcProvider(rpcUrl);
      } else if ((window as any).ethereum) {
        return new ethers.BrowserProvider((window as any).ethereum);
      } else {
        setError("No provider");
        throw new Error("No provider");
      }
  }

  const takeFirst = async (data) => {
    try {
      const provider = getProvider();
      const signer = await provider.getSigner("0x10420A3dE36231E12eb601F45b4004311372dcEa");
      const contract = new ethers.Contract(contractAddress, abi, signer);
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
      const contract = new ethers.Contract(contractAddress, abi, signer);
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
            contractAddress={contractAddress}
            abi={abi}
            eventName="FirstChanged" // dummy value
            viewFunction="getFirstState" // dummy value
            rpcUrl={rpcUrl}
            titleName="Master"
            onSubmit={takeFirst}
            calculator={firstCalculator}
          />
          <LiveSeat
            icon={<span role="img" aria-label="robot">🤖</span>}
            contractAddress={contractAddress}
            abi={abi}
            eventName="SecondChanged" // dummy value
            viewFunction="getSecondState" // dummy value
            rpcUrl={rpcUrl}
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
