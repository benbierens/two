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

  it("has correct initial first state", async function () {
    const [owner] = await ethers.getSigners();
    const result = await alwaysTwo.getFirstState();
    expect(result[0]).to.equal(owner.address); 
    expect(result[1]).to.equal(initialAmount); 
    expect(result[2]).to.equal(initialName);   
    expect(result[3]).to.equal(initialMessage);
  });

  it("has correct initial second state", async function () {
    const [owner] = await ethers.getSigners();
    const result = await alwaysTwo.getSecondState();
    expect(result[0]).to.equal(owner.address); 
    expect(result[1]).to.equal(initialAmount); 
    expect(result[2]).to.equal(initialName);   
    expect(result[3]).to.equal(initialMessage);
  });

  it("calls takeFirst and update state", async function () {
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

  it("emits FirstChanged event with correct values when takeFirst is called", async function () {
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

  it("transfers correct payout plus tip to initial owner when takeFirst is called", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const payout = (initialAmount * 120n) / 100n;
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

  describe("after first take", () => {
    var recoop = null;
    var currentOwner = null;
    var nextOwner = null;
    const nextAmount = (newAmount * 120n)/ 100n;
    const nextName = "nextName";
    const nextMessage = "nextMsg";

    beforeEach(async function () {
      const [owner, addr1, addr2] = await ethers.getSigners();
      recoop = owner;
      currentOwner = addr1;
      nextOwner = addr2;

      const tx = await alwaysTwo.connect(addr1).takeFirst(
        newName,
        newMessage,
        { value: newAmount }
      );
      await tx.wait();
    });

    it("transfers correct payout to new owner when takeFirst is called", async function () {
      const expectedPayout = (newAmount * 118n) / 100n;
      const initialBalance = await ethers.provider.getBalance(currentOwner);

      const tx = await alwaysTwo.connect(nextOwner).takeFirst(
        nextName,
        nextMessage,
        { value: nextAmount }
      );
      await tx.wait();
      const finalBalance = await ethers.provider.getBalance(currentOwner);

      expect(finalBalance - initialBalance).to.equal(expectedPayout);
    });
    
    it("transfers correct tip to the recoop address when takeFirst is called", async function () {
      const expectedTip = (newAmount * 2n) / 100n;
      const initialBalance = await ethers.provider.getBalance(recoop);

      const tx = await alwaysTwo.connect(nextOwner).takeFirst(
        nextName,
        nextMessage,
        { value: nextAmount }
      );
      await tx.wait();
      const finalBalance = await ethers.provider.getBalance(recoop);

      expect(finalBalance - initialBalance).to.equal(expectedTip);
    });
  });
});
