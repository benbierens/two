import React, { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import withContractEvent from './withContractEvent.tsx';
import { getProvider } from './getProvider.ts'; // <-- add this import
import { getContract } from './getContract.ts';

export interface StateStruct {
  owner: string;
  amount: bigint;
  name: string;
  message: string;
}

interface WithLiveStateOptions {
  eventName: string;
  viewFunction: string;
  propName?: string; // name of the prop to inject, default: 'liveState'
}

function withLiveState<P>(
  WrappedComponent: React.ComponentType<P>,
  options: WithLiveStateOptions
) {
  const { eventName, viewFunction, propName = 'liveState' } = options;

  function WithLiveStateHOC(props: P) {
    const [state, setState] = useState<StateStruct | null>(null);

    const fetchState = useCallback(async () => {
      let provider;
      try {
        provider = getProvider();
      } catch {
        setState(null);
        return;
      }
      const acontract = getContract();
      const contract = new ethers.Contract(acontract.contractAddress, acontract.abi, provider);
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
    }, []);

    // Subscribe to event and update state
    const Enhanced = withContractEvent(
      () => null,
      {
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
