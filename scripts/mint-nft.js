const hre = require("hardhat");

// ✅ L'ADRESSE DE VOTRE CONTRAT NFT DÉPLOYÉ
const CONTRACT_ADDRESS = "0x0cF09686bf4678e2015F1398D25d35375EB9306C";

async function main() {
  console.log("\n" + "=".repeat(50));
  console.log("🖼️  MINT D'UN NFT DARVEST SHARE");
  console.log("=".repeat(50) + "\n");

  const [investor] = await hre.ethers.getSigners();
  console.log("👤 Investisseur :", investor.address);

  const contract = await hre.ethers.getContractAt("DarvestShare", CONTRACT_ADDRESS);
  
  // URI des métadonnées (exemple - à remplacer plus tard par IPFS)
  const tokenURI = "ipfs://QmExample/metadata.json";
  
  console.log("\n⏳ Mint en cours...");
  console.log(`   Prix: 0.01 POL`);
  
  const tx = await contract.connect(investor).mintShare(
    investor.address,
    tokenURI,
    { value: hre.ethers.parseEther("0.01") }
  );
  await tx.wait();

  const tokenId = await contract.getCurrentTokenId();
  
  console.log("\n✅ NFT minté avec succès !");
  console.log("   🆔 Token ID :", tokenId.toString());
  console.log("   👤 Propriétaire :", investor.address);
  console.log("   💰 Montant investi : 0.01 POL");
  console.log("   🔗 Transaction :", tx.hash);
  console.log("\n🔍 Polygonscan :", `https://amoy.polygonscan.com/tx/${tx.hash}`);
  console.log("   📍 NFT :", `https://amoy.polygonscan.com/token/${CONTRACT_ADDRESS}?a=${tokenId}`);
}

main().catch(console.error);