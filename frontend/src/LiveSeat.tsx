import React from 'react';
import Seat from './Seat.tsx';
import withLiveState, { StateStruct } from './withLiveState.tsx';

interface LiveSeatProps {
  icon: any;
  contractAddress: string;
  abi: any;
  eventName: string;
  viewFunction: string;
  rpcUrl?: string;
}

function LiveSeatBase(props: LiveSeatProps & { liveState?: StateStruct | null }) {
  const { icon, liveState } = props;
  return (
    <Seat
      icon={icon}
      name={liveState?.name || ''}
      dialog={liveState?.message || ''}
    />
  );
}

const LiveSeat = (props: LiveSeatProps) => {
  const { contractAddress, abi, eventName, viewFunction, rpcUrl, ...rest } = props;
  const Enhanced = React.useMemo(
    () =>
      withLiveState(LiveSeatBase, {
        contractAddress,
        abi,
        eventName,
        viewFunction,
        propName: 'liveState',
        rpcUrl,
      }),
    [contractAddress, abi, eventName, viewFunction, rpcUrl]
  );
  return <Enhanced {...props} />;
};

export default LiveSeat; 