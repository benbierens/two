import React from 'react';
import Seat from './Seat.tsx';
import withLiveState, { StateStruct } from './withLiveState.tsx';
import TakeDialog from './TakeDialog.tsx';
import { AmountCalculator } from './calculator.ts';
import HistoryDialog from './HistoryDialog.tsx';

export interface LiveSeatProps {
  iconSet: number;
  eventName: string;
  viewFunction: string;
  titleName: string;
  onSubmit: (data: { name: string; dialog: string }) => void;
  calculator: AmountCalculator;
  blocks: number[];
}

const LiveSeatStyle: React.CSSProperties = {
  padding: '20px',
  background: '#111',
  color: '#fff',
  margin: '20px'
};

function LiveSeatBase(props: LiveSeatProps & { liveState?: StateStruct | null }) {
  const { iconSet, liveState, blocks } = props;
  return (
    <div style={LiveSeatStyle}>
      {!liveState && (<>Web3 connection not available...</>)}
      {liveState && (<>
        <Seat
          iconSet={iconSet}
          name={props.titleName + " " + (liveState?.name || '')}
          dialog={liveState?.message || ''}
          blocks={blocks}
        />
        <HistoryDialog
          iconSet={iconSet}
          eventName={props.eventName}
          viewFunction={props.viewFunction}
          titleName={props.titleName}
          onSubmit={props.onSubmit}
          calculator={props.calculator}
          blocks={blocks}
        />
        <TakeDialog
          titleName={props.titleName}
          onSubmit={props.onSubmit}
          currentState={liveState}
          calculator={props.calculator}
          iconSet={iconSet}
        />
      </>)}
    </div>
  );
}

const LiveSeat = (props: LiveSeatProps) => {
  const {eventName, viewFunction, ...rest } = props;
  const Enhanced = React.useMemo(
    () =>
      withLiveState(LiveSeatBase, {
        eventName,
        viewFunction,
        propName: 'liveState',
      }),
    [eventName, viewFunction]
  );
  return <Enhanced {...props} />;
};

export default LiveSeat; 