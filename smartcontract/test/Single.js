const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Single", function () {
  let single;
  let owner;
  const initialAmount = ethers.parseEther("1");
  const initialName = "TestName";
  const initialMessage = "TestMessage";

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    const SingleFactory = await ethers.getContractFactory("Single");
    single = await SingleFactory.deploy(
      owner.address,
      initialAmount,
      initialName,
      initialMessage,
      { value: initialAmount }
    );
    await single.waitForDeployment();
  });

  it("Should return correct amount", async function () {
    expect(await single.getAmount()).to.equal(initialAmount);
  });

  it("Should return correct name", async function () {
    expect(await single.getName()).to.equal(initialName);
  });

  it("Should return correct message", async function () {
    expect(await single.getMessage()).to.equal(initialMessage);
  });

  it("Should return correct owner", async function () {
    expect(await single.getOwner()).to.equal(owner.address);
  });

  it("Should call requireExactAmount and update state", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const newName = "NewName";
    const newMessage = "NewMessage";
    const newAmount = (initialAmount * 12n) / 10n;

    await single.connect(addr1).requireExactAmount(
      newName,
      newMessage,
      { value: newAmount }
    );

    expect(await single.getAmount()).to.equal(newAmount);
    expect(await single.getName()).to.equal(newName);
    expect(await single.getMessage()).to.equal(newMessage);
    expect(await single.getOwner()).to.equal(addr1.address);
  });

  it("Should emit Changed event with correct values when requireExactAmount is called", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const newName = "NewName";
    const newMessage = "NewMessage";
    const newAmount = (initialAmount * 12n) / 10n;

    await expect(
      single.connect(addr1).requireExactAmount(
        newName,
        newMessage,
        { value: newAmount }
      )
    )
      .to.emit(single, "Changed")
      .withArgs(
        newAmount,
        addr1.address,
        newName,
        newMessage
      );
  });
});
