
const weiPerEth = 1000000000000000000n;
const weiPerEthnum = 1000000000000000000.0;

function WeiBasedRepresentation(wei: bigint): string {
  const weiOnly = wei % weiPerEth;
  const eth = wei / weiPerEth;
  var tokens: string[] = [];
  tokens.push(`${eth} Eth`);
  if (weiOnly > 0) tokens.push(`${weiOnly} Wei`);
  if (tokens.length == 0) return "0 Eth 0 Wei";
  return tokens.join(" ");
}

export function EthFormat(wei: bigint): string {
  const a = Number(wei);
  const ethFactor = `${a / weiPerEthnum}`;

  if (ethFactor.includes("e-")) {
    return `[${WeiBasedRepresentation(wei)}]`;
  }

  return `[${ethFactor} Eth]`;
}
