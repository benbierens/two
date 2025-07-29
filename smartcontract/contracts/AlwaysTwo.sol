// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.20;

contract AlwaysTwo {
    struct State {
        address payable owner;
        uint256 amount;
        string name;
        string message;
    }

    State public first;
    State public second;
    address payable public recoop;

    event FirstChanged(uint256 amount, address newOwner, string name, string msg);
    event SecondChanged(uint256 amount, address newOwner, string name, string msg);

    constructor(address initialOwner, uint256 initialAmount, string memory initialName, string memory initialMessage) payable {
        first.owner = payable(initialOwner);
        second.owner = payable(initialOwner);
        recoop = payable(initialOwner);
        first.amount = initialAmount;
        second.amount = initialAmount;
        first.name = initialName;
        second.name = initialName;
        first.message = initialMessage;
        second.message = initialMessage;
    }

    function takeFirst(string calldata newName, string calldata newMessage) external payable {
        require(msg.sender != first.owner, "First owner cannot call takeFirst");
        require(msg.sender != second.owner, "Second owner cannot call takeFirst");
        require(bytes(newName).length <= 24, "newName too long");
        require(bytes(newMessage).length <= 256, "newMessage too long");
        uint256 newAmount = (first.amount * 120) / 100;
        uint256 payout = (first.amount * 118) / 100;
        uint256 tip = (first.amount * 2) / 100;
        require(msg.value == newAmount, "Incorrect ETH amount sent");

        first.name = newName;
        first.message = newMessage;
        first.amount = newAmount;

        first.owner.transfer(payout);
        recoop.transfer(tip);

        first.owner = payable(msg.sender);

        emit FirstChanged(first.amount, first.owner, first.name, first.message);
    }
    
    function takeSecond(string calldata newName, string calldata newMessage) external payable {
        require(msg.sender != first.owner, "First owner cannot call takeSecond");
        require(msg.sender != second.owner, "Second owner cannot call takeSecond");
        require(bytes(newName).length <= 24, "newName too long");
        require(bytes(newMessage).length <= 256, "newMessage too long");
        uint256 newAmount = (second.amount * 110) / 100;
        uint256 payout = (second.amount * 108) / 100;
        uint256 tip = (second.amount * 2) / 100;
        require(msg.value == newAmount, "Incorrect ETH amount sent");

        second.name = newName;
        second.message = newMessage;
        second.amount = newAmount;

        second.owner.transfer(payout);
        recoop.transfer(tip);

        second.owner = payable(msg.sender);

        emit SecondChanged(second.amount, second.owner, second.name, second.message);
    }
    
    function getFirstState() external view returns (
        address owner,
        uint256 amount,
        string memory name,
        string memory message
    ) {
        return (first.owner, first.amount, first.name, first.message);
    }

    function getSecondState() external view returns (
        address owner,
        uint256 amount,
        string memory name,
        string memory message
    ) {
        return (second.owner, second.amount, second.name, second.message);
    }
}
