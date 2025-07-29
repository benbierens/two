import React, { useEffect } from 'react';
import { ethers } from 'ethers';

interface WithContractEventOptions {
  rpcUrl?: string;
  contractAddress: string;
  abi: any;
  eventName: string;
  onEvent: (...args: any[]) => void;
}

function withContractEvent<P>(
  WrappedComponent: React.ComponentType<P>,
  options: WithContractEventOptions
) {
  return (props: P) => {
    useEffect(() => {
      if (!(window as any).ethereum) return;
      let provider;
      if (options.rpcUrl) {
        provider = new ethers.JsonRpcProvider(options.rpcUrl);
      } else if ((window as any).ethereum) {
        provider = new ethers.BrowserProvider((window as any).ethereum);
      } else {
        return;
      }
      const contract = new ethers.Contract(options.contractAddress, options.abi, provider);
      contract.on(options.eventName, options.onEvent);
      return () => {
        contract.off(options.eventName, options.onEvent);
      };
    }, []);
    return <WrappedComponent {...props} />;
  };
}

export default withContractEvent; 