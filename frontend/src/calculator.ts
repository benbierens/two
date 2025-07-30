import { StateStruct } from './withLiveState.tsx';

export interface Amounts {
  weiCost: bigint;
  weiPayout: bigint;
  weiRecoop: bigint;
}

export interface AmountCalculator {
    getAmounts: (state: StateStruct) => Amounts;
}

const zeroAmounts = {
    weiCost: 0n,
    weiPayout: 0n,
    weiRecoop: 0n,
};

export const firstCalculator: AmountCalculator = {
    getAmounts(state: StateStruct): Amounts {
        if (!state) return zeroAmounts;
        return {
            weiCost: (state.amount * 120n) / 100n,
            weiPayout: (state.amount * 118n) / 100n,
            weiRecoop: (state.amount * 2n) / 100n
        }
    }
}

export const secondCalculator: AmountCalculator = {
    getAmounts(state: StateStruct): Amounts {
        if (!state) return zeroAmounts;
        return {
            weiCost: (state.amount * 120n) / 100n,
            weiPayout: (state.amount * 118n) / 100n,
            weiRecoop: (state.amount * 2n) / 100n
        }
    }
}
