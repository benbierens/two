import React from 'react';
import Seat from './Seat.tsx';
import withLiveState, { StateStruct } from './withLiveState.tsx';
import TakeDialog from './TakeDialog.tsx';
import { AmountCalculator } from './calculator.ts';

interface LiveSeatProps {
  icon: any;
  contractAddress: string;
  abi: any;
  eventName: string;
  viewFunction: string;
  titleName: string;
  rpcUrl: string;
  onSubmit: (data: { name: string; dialog: string }) => void;
  calculator: AmountCalculator;
}

function LiveSeatBase(props: LiveSeatProps & { liveState?: StateStruct | null }) {
  const { icon, liveState } = props;
  return (
    <>
    <Seat
      icon={icon}
      name={props.titleName + " " + (liveState?.name || '')}
      dialog={liveState?.message || ''}
    />
    <TakeDialog 
      titleName={props.titleName}
      onSubmit={props.onSubmit}
      currentState={liveState}
      calculator={props.calculator}
    />
    </>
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