require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    localhost: {
      url: "http://localhost:8545", // <-- RPC endpoint
      chainId: 789988,                            // <-- Chain ID
    }
    // ...other networks...
  }
};
