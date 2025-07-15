# Wait for Ganache to start
Start-Sleep -Seconds 5

# Compile contracts
truffle compile

# Deploy contract using the deploy script
node .\scripts\deploy.js
