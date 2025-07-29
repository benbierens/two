import React, { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import withContractEvent from './withContractEvent.tsx';

export interface StateStruct {
  owner: string;
  amount: bigint;
  name: string;
  message: string;
}

interface WithLiveStateOptions {
  contractAddress: string;
  abi: any;
  eventName: string;
  viewFunction: string;
  propName?: string; // name of the prop to inject, default: 'liveState'
  rpcUrl?: string; // optional RPC endpoint
}

function withLiveState<P>(
  WrappedComponent: React.ComponentType<P>,
  options: WithLiveStateOptions
) {
  const { contractAddress, abi, eventName, viewFunction, propName = 'liveState', rpcUrl } = options;

  function WithLiveStateHOC(props: P) {
    const [state, setState] = useState<StateStruct | null>(null);

    const fetchState = useCallback(async () => {
      let provider;
      if (rpcUrl) {
        provider = new ethers.JsonRpcProvider(rpcUrl);
      } else if ((window as any).ethereum) {
        provider = new ethers.BrowserProvider((window as any).ethereum);
      } else {
        setState(null);
        return;
      }
      const contract = new ethers.Contract(contractAddress, abi, provider);
      try {
        const result = await contract[viewFunction]();
        setState({
          owner: result.owner,
          amount: result.amount,
          name: result.name,
          message: result.message,
        });
      } catch (err) {
        setState(null);
      }
    }, [rpcUrl]);

    // Subscribe to event and update state
    const Enhanced = withContractEvent(
      () => null,
      {
        rpcUrl,
        contractAddress,
        abi,
        eventName,
        onEvent: fetchState,
      }
    );

    React.useEffect(() => {
      fetchState(); // initial fetch
    }, [fetchState]);

    return (
      <>
        <Enhanced />
        <WrappedComponent {...props} {...{ [propName]: state }} />
      </>
    );
  }

  return WithLiveStateHOC;
}

export default withLiveState;
