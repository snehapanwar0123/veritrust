import { ethers } from "ethers";
import fs from "fs";

async function main() {

  console.log("Starting script...");

  // connect to local blockchain
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  const signer = await provider.getSigner();

  console.log("Connected to blockchain");

  // load ABI (correct path handling)
  const path = new URL('../artifacts/contracts/Counter.sol/VeriTrust.json', import.meta.url);
  const abi = JSON.parse(fs.readFileSync(path)).abi;

  console.log("ABI loaded");

  // 🔴 IMPORTANT: replace with your latest deployed contract address
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const contract = new ethers.Contract(contractAddress, abi, signer);

  console.log("Contract connected");

  // create fake certificate hash
  const hash = ethers.keccak256(ethers.toUtf8Bytes("certificate1"));

  console.log("Hash:", hash);

  // add certificate
  const tx = await contract.addCertificate(hash);
  await tx.wait();

  console.log("Certificate added");

  // verify certificate
  const result = await contract.verifyCertificate(hash);

  console.log("Verification result:", result);
}

main().catch((error) => {
  console.error("ERROR:", error);
});