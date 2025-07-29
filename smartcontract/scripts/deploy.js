const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const initialAmount = hre.ethers.parseEther("0.00000000000000001");
  const initialName = "DeployedName";
  const initialMessage = "DeployedMessage";

  const AlwaysTwo = await hre.ethers.getContractFactory("AlwaysTwo");
  const contract = await AlwaysTwo.deploy(
    deployer.address,
    initialAmount,
    initialName,
    initialMessage,
    { value: initialAmount }
  );
  await contract.waitForDeployment();

  console.log("AlwaysTwo deployed to:", contract.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
