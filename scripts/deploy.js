const hre = require("hardhat");

async function main() {
  console.log("\n" + "=".repeat(50));
  console.log("🚀 DÉPLOIEMENT DU CONTRAT INVESTMENTTRACKER");
  console.log("=".repeat(50) + "\n");

  // 1️⃣ Récupérer le compte de déploiement
  const [deployer] = await hre.ethers.getSigners();
  
  if (!deployer) {
    throw new Error("❌ Impossible de récupérer le signer. Vérifiez votre configuration réseau.");
  }
  
  console.log("📌 Compte de déploiement :", deployer.address);

  // 2️⃣ Vérifier la balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Balance :", hre.ethers.formatEther(balance), "POL");

  if (balance === 0n) {
    console.error("❌ Erreur : Balance nulle !");
    console.error("   Obtenez des POL de test sur :");
    console.error("   → https://www.alchemy.com/faucets/polygon-amoy");
    process.exit(1);
  }

  // 3️⃣ Vérifier le réseau
  const network = await hre.ethers.provider.getNetwork();
  console.log("\n🔗 Réseau :", {
    name: hre.network.name,
    chainId: network.chainId.toString()
  });

  // 4️⃣ Déployer le contrat
  console.log("\n⏳ Déploiement en cours...");
  
  const InvestmentTracker = await hre.ethers.getContractFactory("InvestmentTracker");
  const contract = await InvestmentTracker.deploy();
  
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();

  console.log("✅ Contrat déployé avec succès !");
  console.log("   📍 Adresse :", contractAddress);
  
  // 5️⃣ Afficher les informations du contrat
  const owner = await contract.owner();
  console.log("   👑 Propriétaire :", owner);
  
  // 6️⃣ Explorer URL
  console.log("\n🔍 Liens :");
  console.log(`   • Polygonscan : https://amoy.polygonscan.com/address/${contractAddress}`);
  console.log(`   • Déployeur : https://amoy.polygonscan.com/address/${deployer.address}`);
  
  console.log("\n" + "=".repeat(50));
  console.log("✅ DÉPLOIEMENT TERMINÉ");
  console.log("=".repeat(50) + "\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ ERREUR DE DÉPLOIEMENT :");
    console.error(error);
    process.exit(1);
  });