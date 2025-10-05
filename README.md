# TWO
## What:
My first smart-contract project.
## Why:
- Learn some:
  - Solidity
  - Deploying
  - Smart-contract frontend

## Where:
https://alwaystwo.xyz

# How it works:
There are always two seats. You can buy a seat from its current owner by paying a fixed percentage more for it than the current owner did. For the first seat, it is +20%. For the second seat, it is +10%. When you buy a seat, you set a new name and message text for it. When you own a seat and if someone else purchases it, you will receive most of the eth they used to buy it. This is guaranteed to be more than what you have paid for it previously. A small percentage is reserved for the project team to recoop the costs of hosting, development, and possibly future projects. Names and messages become part of the Ethereum blockchain forever. They cannot be edited or erased. Write something profound.
## Example
- Person A currently has the first seat, which they purchased for 0.01 ETH.
- Person A's name and message text are displayed for the first seat.
- Person B purchases the seat by paying +20% more, which is 0.012 ETH.
- Person B's name and message text are now displayed for the first seat.
- Person A receive 0.0118 ETH. The dev team receives the other 0.0002 ETH.
The same is true for the second seat, except it increases by +10% instead of +20%.
## Transactions
Purchasing a seat requires a SmartContract transaction. These transactions cannot be reversed. Name and message texts set as part of a transaction cannot be edited. Transactions become part of the Ethereum blockchain indefinitely.
## Icons
If you buy a seat and end your message with an IPFS CID that resolves to an image, then that image will be displayed as the icon for your seat. Example: `This is how you add an icon to your seat./ipfs://QmQqzMTavQgT4f4T5v6PWBp7XNKtoPmC9jvn12WPT3gkSE`. The text "/ipfs://" and everything after it will be excluded from the displayed text.
You can use the Preview in the transaction window to confirm that your icon is working before you commit to any transaction.

## Run the frontend
The frontend is very simple. If your version numbers don't match, it might not be a problem. Listed here for completeness.

### Node / NPM
- Node version: v22.14.0
- NPM version: v10.9.2
1. Clone this repository
1. Open terminal to /frontend
1. `npm install`
1. `npm start`
1. Frontend is running at http://localhost:3000

### Docker
- Docker version: v27.5.1
1. Clone this repository
1. Open terminal to /frontend/docker
1. `docker compose build`
1. `docker compose up -d`
1. Frontend is running at http://localhost:8080

