// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleContract {
    uint256 private storedValue;

    function storeValue(uint256 value) public {
        storedValue = value;
    }

    function retrieveValue() public view returns (uint256) {
        return storedValue;
    }
}