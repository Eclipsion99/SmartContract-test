const Temp = artifacts.require("temp");

module.exports = function (deployer) {
  deployer.deploy(Temp);
};
