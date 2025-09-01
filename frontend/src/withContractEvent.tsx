import React, { useEffect } from 'react';
import { ethers } from 'ethers';
import { getProvider } from './getProvider.ts';
import { getContract } from './getContract.ts';

interface WithContractEventOptions {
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
      let provider = getProvider();
      const acontract = getContract();
      const contract = new ethers.Contract(acontract.contractAddress, acontract.abi, provider);
      contract.on(options.eventName, options.onEvent);
      return () => {
        contract.off(options.eventName, options.onEvent);
      };
    }, []);
    return <WrappedComponent {...props} />;
  };
}

export default withContractEvent; 