import React, { useEffect, useState } from 'react';
import { ethers } from 'ethers';
import { getProvider } from './getProvider.ts';
import { getContract } from './getContract.ts';

export interface EventHistoryOptions {
  eventName: string;
  fromBlock?: number;
  toBlock?: number | 'latest';
  propName?: string; // default: 'eventHistory'
}

export function withEventHistory<P>(
  WrappedComponent: React.ComponentType<P>,
  options: EventHistoryOptions
) {
  const acontract = getContract();
  const {
    eventName,
    fromBlock = 0,
    toBlock = 'latest',
    propName = 'eventHistory',
  } = options;

  function WithEventHistoryHOC(props: P) {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      let cancelled = false;
      async function fetchEvents() {
        setLoading(true);
        setError(null);
        try {
          const provider = getProvider();
          const contract = new ethers.Contract(acontract.contractAddress, acontract.abi, provider);
          const filter = contract.filters[eventName]();
          const logs = await contract.queryFilter(filter, fromBlock, toBlock);

          // Fetch block timestamps and add to logs
          const logsWithTimestamps = await Promise.all(
            logs.map(async (log: any) => {
              try {
                const block = await provider.getBlock(log.blockNumber);
                return {
                  ...log,
                  utcTimestamp: block ? new Date(block.timestamp * 1000).toISOString() : undefined,
                };
              } catch {
                return { ...log, utcTimestamp: undefined };
              }
            })
          );

          if (!cancelled) {
            setHistory(logsWithTimestamps);
          }
        } catch (err: any) {
          if (!cancelled) setError(err.message || 'Failed to fetch events');
        } finally {
          if (!cancelled) setLoading(false);
        }
      }
      fetchEvents();
      return () => {
        cancelled = true;
      };
    }, [eventName, fromBlock, toBlock]);

    return (
      <WrappedComponent
        {...props}
        {...{
          [propName]: {
            events: history,
            loading,
            error,
            refetch: () => {
              setHistory([]);
              setLoading(true);
              setError(null);
              // re-run effect by changing a dummy state if needed
            },
          },
        }}
      />
    );
  }

  return WithEventHistoryHOC;
}

export default withEventHistory;
