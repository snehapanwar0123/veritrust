import express from "express";
import multer from "multer";
import { ethers } from "ethers";
import fs from "fs";
import crypto from "crypto";

const app = express();
const upload = multer({ dest: "uploads/" });

// connect blockchain
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const signer = await provider.getSigner();

// load ABI
const path = new URL('./artifacts/contracts/Counter.sol/VeriTrust.json', import.meta.url);
const abi = JSON.parse(fs.readFileSync(path)).abi;

// 🔴 replace with your contract address
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const contract = new ethers.Contract(contractAddress, abi, signer);

app.use(express.static("public"));
app.post("/register", upload.single("file"), async (req, res) => {
  const fileBuffer = fs.readFileSync(req.file.path);

  // generate hash
  const hash = "0x" + crypto.createHash("sha256").update(fileBuffer).digest("hex");

  // store on blockchain
  const tx = await contract.addCertificate(hash);
  await tx.wait();

  res.json({ message: "✅ Certificate registered successfully" });
});

app.post("/verify", upload.single("file"), async (req, res) => {
  const fileBuffer = fs.readFileSync(req.file.path);

  // generate hash
  const hash = "0x" + crypto.createHash("sha256").update(fileBuffer).digest("hex");

  const valid = await contract.verifyCertificate(hash);

  res.json({ valid });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});