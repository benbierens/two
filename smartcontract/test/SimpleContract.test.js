const SimpleContract = artifacts.require("SimpleContract");

contract("SimpleContract", (accounts) => {
    let simpleContract;

    before(async () => {
        simpleContract = await SimpleContract.deployed();
    });

    it("should store a value", async () => {
        await simpleContract.store(42);
        const value = await simpleContract.retrieve();
        assert.equal(value.toString(), '42', "The stored value is not correct");
    });

    it("should retrieve the correct value", async () => {
        await simpleContract.store(100);
        const value = await simpleContract.retrieve();
        assert.equal(value.toString(), '100', "The retrieved value is not correct");
    });
});