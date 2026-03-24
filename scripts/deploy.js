import hre from "hardhat";

async function main() {

  const veritrust = await hre.viem.deployContract("VeriTrust");

  console.log("VeriTrust deployed to:", veritrust.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});