const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Single", function () {
  it("Should yes", async function () {
    const unlockTime = (await ethers.provider.getBlock("latest")).timestamp + 60;
    const SingleFactory = await ethers.getContractFactory("Single");
    const lock = await SingleFactory.deploy(unlockTime, { value: ethers.parseEther("1") });
    await lock.waitForDeployment();

    expect(await lock.unlockTime()).to.equal(unlockTime);
  });
});
