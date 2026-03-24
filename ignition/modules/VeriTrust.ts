import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const VeriTrustModule = buildModule("VeriTrustModule", (m) => {

  const veritrust = m.contract("VeriTrust");

  return { veritrust };

});

export default VeriTrustModule;