import { ethers } from 'ethers';

const rpcUrl = null; //'http://localhost:3000/rpc';

export function getProvider() {
  if (rpcUrl) {
    return new ethers.JsonRpcProvider(rpcUrl);
  } else if ((window as any).ethereum) {
    return new ethers.BrowserProvider((window as any).ethereum);
  } else {
    throw new Error("No provider");
  }
}
