import React from 'react';

export const dialogStyle: React.CSSProperties = {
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

export const overlayStyle: React.CSSProperties = {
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
