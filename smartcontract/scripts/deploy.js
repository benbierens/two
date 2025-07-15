const Web3 = require('web3');
const SimpleContract = require('../build/contracts/SimpleContract.json');

async function deploy() {
    const web3 = new Web3('http://localhost:8545'); // Connect to local Ethereum node
    const accounts = await web3.eth.getAccounts(); // Get list of accounts

    const contract = new web3.eth.Contract(SimpleContract.abi);
    const deployedContract = await contract.deploy({
        data: SimpleContract.bytecode
    }).send({
        from: accounts[0],
        gas: 1500000,
        gasPrice: '30000000000'
    });

    console.log('Contract deployed at address:', deployedContract.options.address);
}

deploy().catch(console.error);