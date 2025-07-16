// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract Single {
    address payable public owner;
    uint256 public amount;
    string public name;
    string public message;
    address payable public recoop;

    event Changed(uint256 amount, address newOwner, string name, string msg);

    constructor(address initialOwner, uint256 initialAmount, string memory initialName, string memory initialMessage) payable {
        owner = payable(initialOwner);
        recoop = payable(initialOwner);
        amount = initialAmount;
        name = initialName;
        message = initialMessage;
    }

    function requireExactAmount(string memory newName, string memory newMessage) external payable {
        uint256 newAmount = (amount * 12) / 10;
        require(msg.value == newAmount, "Incorrect ETH amount sent");

        name = newName;
        message = newMessage;
        amount = newAmount;

        uint256 payout = (amount * 118) / 100;
        uint256 tip = (amount * 2) / 100;
        
        owner.transfer(payout);
        recoop.transfer(tip);

        owner = payable(msg.sender);
    }
}
