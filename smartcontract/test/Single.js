const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AlwaysTwo", function () {
  let alwaysTwo;
  let owner;
  const initialAmount = ethers.parseEther("1");
  const initialName = "TestName";
  const initialMessage = "TestMessage";
  const newName = "NewName";
  const newMessage = "NewMessage";
  const newAmount = (initialAmount * 12n) / 10n;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    const AlwaysTwoFactory = await ethers.getContractFactory("AlwaysTwo");
    alwaysTwo = await AlwaysTwoFactory.deploy(
      owner.address,
      initialAmount,
      initialName,
      initialMessage,
      { value: initialAmount }
    );
    await alwaysTwo.waitForDeployment();
  });

  it("Should have correct initial first state", async function () {
    const [owner] = await ethers.getSigners();
    const result = await alwaysTwo.getFirstState();
    expect(result[0]).to.equal(owner.address); 
    expect(result[1]).to.equal(initialAmount); 
    expect(result[2]).to.equal(initialName);   
    expect(result[3]).to.equal(initialMessage);
  });

  it("Should have correct initial second state", async function () {
    const [owner] = await ethers.getSigners();
    const result = await alwaysTwo.getSecondState();
    expect(result[0]).to.equal(owner.address); 
    expect(result[1]).to.equal(initialAmount); 
    expect(result[2]).to.equal(initialName);   
    expect(result[3]).to.equal(initialMessage);
  });

  it("Should call takeFirst and update state", async function () {
    const [owner, addr1] = await ethers.getSigners();

    await alwaysTwo.connect(addr1).takeFirst(
      newName,
      newMessage,
      { value: newAmount }
    );

    const result = await alwaysTwo.getFirstState();
    expect(result[0]).to.equal(addr1); 
    expect(result[1]).to.equal(newAmount); 
    expect(result[2]).to.equal(newName);   
    expect(result[3]).to.equal(newMessage);
  });

  it("Should emit FirstChanged event with correct values when takeFirst is called", async function () {
    const [owner, addr1] = await ethers.getSigners();

    await expect(
      alwaysTwo.connect(addr1).takeFirst(
        newName,
        newMessage,
        { value: newAmount }
      )
    )
      .to.emit(alwaysTwo, "FirstChanged")
      .withArgs(
        newAmount,
        addr1.address,
        newName,
        newMessage
      );
  });

  it("Should transfer correct payout to old owner when takeFirst is called", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const payout = (newAmount * 118n) / 100n;

    const initialBalance = await ethers.provider.getBalance(owner.address);

    const tx = await alwaysTwo.connect(addr1).takeFirst(
      newName,
      newMessage,
      { value: newAmount }
    );
    const receipt = await tx.wait();

    const finalBalance = await ethers.provider.getBalance(owner.address);

    expect(finalBalance - initialBalance).to.equal(payout);
  });

  it("Should transfer correct tip to recoop when takeFirst is called", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const tip = (newAmount * 2n) / 100n;

    const initialRecoopBalance = await ethers.provider.getBalance(owner.address);

    await alwaysTwo.connect(addr1).takeFirst(
      newName,
      newMessage,
      { value: newAmount }
    );

    const finalRecoopBalance = await ethers.provider.getBalance(owner.address);

    expect(finalRecoopBalance - initialRecoopBalance).to.equal(tip);
  });
});
