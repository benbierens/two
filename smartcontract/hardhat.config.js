require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-ledger"); 

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    qqqq: {
      url: "http://192.168.178.38:8545",
      chainId: 789988,


      // url: `https://mainnet.infura.io/v3/e1c498198c6c4a1d89c99758312fc6e9`,
      // ledgerAccounts: [ 
      //   "0x9157b44F1D1Ba17eAf48f7bdb2973424F505E1fE", 
      // ], 
    }
    // ...other networks...
  }
};
