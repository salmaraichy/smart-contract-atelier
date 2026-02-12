const hre = require("hardhat");

async function main() {
  console.log("\n" + "=".repeat(50));
  console.log("🚀 DÉPLOIEMENT - DARVEST SHARE NFT");
  console.log("=".repeat(50) + "\n");

  const [deployer] = await hre.ethers.getSigners();
  console.log("📌 Déployeur :", deployer.address);

  const balance = await deployer.provider.getBalance(deployer.address);
  console.log("💰 Balance :", hre.ethers.formatEther(balance), "POL");

  const DarvestShare = await hre.ethers.getContractFactory("DarvestShare");
  const contract = await DarvestShare.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("\n✅ Contrat DarvestShare déployé !");
  console.log("   📍 Adresse :", address);
  console.log("   👑 Owner :", await contract.owner());
  console.log("   💰 Prix mint :", hre.ethers.formatEther(await contract.mintPrice()), "POL");
  console.log("\n🔗 Polygonscan :", `https://amoy.polygonscan.com/address/${address}`);
}

main().catch(console.error);