# 🔐 VeriTrust — Blockchain Certificate Verification System

VeriTrust is a blockchain-based application that ensures the authenticity of certificates by storing their cryptographic hash on the blockchain and enabling instant verification.

---

## 🚀 Features

* 📄 Upload certificate files
* 🔐 Generate SHA-256 hash of certificate
* ⛓️ Store certificate hash on blockchain
* ✅ Verify certificate authenticity
* ❌ Detect tampered or fake certificates

---

## 🛠️ Tech Stack

* **Blockchain:** Solidity, Hardhat
* **Backend:** Node.js, Express.js
* **Frontend:** HTML, CSS, JavaScript
* **Libraries:** Ethers.js, Multer, Crypto

---

## ⚙️ How It Works

```text
Certificate File
      ↓
Generate SHA-256 Hash
      ↓
Store Hash on Blockchain
      ↓
Verify Hash → Valid / Fake
```

---

## 📂 Project Structure

```text
veritrust/
│── contracts/          # Smart contracts
│── scripts/            # Deployment & testing scripts
│── ignition/           # Deployment modules
│── public/             # Frontend UI
│── server.js           # Backend server
│── package.json        # Dependencies
```

---

## ▶️ Run Locally

### 1. Start Blockchain

```bash
npx hardhat node
```

### 2. Deploy Contract

```bash
npx hardhat ignition deploy ignition/modules/VeriTrust.ts --network localhost
```

### 3. Start Server

```bash
node server.js
```

### 4. Open in Browser

```text
http://localhost:3000
```

---

## 🧪 Usage

1. Upload a certificate
2. Click **Register** to store it on blockchain
3. Click **Verify** to check authenticity

---

## 📌 Future Improvements

* 🌐 Deploy on Ethereum testnet (Sepolia)
* 📱 Improve UI with React
* 🔗 QR code-based verification
* 📦 IPFS storage for certificates

---

## 👩‍💻 Author

Sneha Panwar
B.Tech CSE

---

## ⭐ Project Status

✔ Functional full-stack blockchain application
✔ Ready for portfolio and internships

---
