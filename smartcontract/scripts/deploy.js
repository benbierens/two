const hre = require("hardhat");
const fs = require("fs");


async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const initialAmount = hre.ethers.parseEther("0.003");
  const initialFirstName = "Curvius the Eliptic";
  const initialFirstMessage = "Ah, my young apprentice... Are you prepared for the awakening of the SmartContracts? Have you meditated on the possibilities this future will bring us?";
  const initialSecondName = "Blokkius the Immutable";
  const initialSecondMessage = "Yes, my master. I have seen the power of the chain, and I am prepared. We will go forth and bring about an era in which all important matters are settled using an open, unchangable, and publicly verifiable record.";

  const AlwaysTwo = await hre.ethers.getContractFactory("AlwaysTwo");
  const contract = await AlwaysTwo.deploy(
    deployer.address,
    initialAmount,
    initialFirstName,
    initialSecondName,
    initialFirstMessage,
    initialSecondMessage,
    { value: initialAmount }
  );
  const result = await contract.waitForDeployment();

  console.log("AlwaysTwo deployed to:", contract.target);
  fs.writeFileSync("Deploy.addr", contract.target);
  fs.writeFileSync("contract.json", JSON.stringify(contract));
  fs.writeFileSync("result.json", JSON.stringify(result));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
