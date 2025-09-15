const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Iniciando despliegue de contratos Setlem...");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Desplegando contratos con la cuenta:", deployer.address);

  const balance = await deployer.provider.getBalance(deployer.address);
  console.log("💰 Balance de la cuenta:", ethers.formatEther(balance), "ETH");

  // Deploy LegalDocumentRegistry
  console.log("\n📄 Desplegando LegalDocumentRegistry...");
  const LegalDocumentRegistry = await ethers.getContractFactory(
    "LegalDocumentRegistry"
  );
  const documentRegistry = await LegalDocumentRegistry.deploy();
  await documentRegistry.waitForDeployment();

  const documentRegistryAddress = await documentRegistry.getAddress();
  console.log(
    "✅ LegalDocumentRegistry desplegado en:",
    documentRegistryAddress
  );

  // Deploy LegalNFT
  console.log("\n🎨 Desplegando LegalNFT...");
  const LegalNFT = await ethers.getContractFactory("LegalNFT");
  const legalNFT = await LegalNFT.deploy();
  await legalNFT.waitForDeployment();

  const legalNFTAddress = await legalNFT.getAddress();
  console.log("✅ LegalNFT desplegado en:", legalNFTAddress);

  // Grant roles
  console.log("\n🔐 Configurando roles y permisos...");

  // Grant MINTER_ROLE to document registry for automatic NFT minting
  const MINTER_ROLE = await legalNFT.MINTER_ROLE();
  await legalNFT.grantRole(MINTER_ROLE, documentRegistryAddress);
  console.log("✅ MINTER_ROLE otorgado al DocumentRegistry");

  // Grant VERIFIER_ROLE to deployer (in production, grant to specific verifier addresses)
  const VERIFIER_ROLE = await documentRegistry.VERIFIER_ROLE();
  await documentRegistry.grantRole(VERIFIER_ROLE, deployer.address);
  console.log("✅ VERIFIER_ROLE otorgado al deployer");

  // Test deployments
  console.log("\n🧪 Ejecutando pruebas básicas...");

  try {
    // Test document registry
    const testDocumentId = ethers.keccak256(
      ethers.toUtf8Bytes("test-document-1")
    );
    const testHash = ethers.keccak256(ethers.toUtf8Bytes("test content"));

    await documentRegistry.registerDocument(
      testDocumentId,
      testHash,
      "Documento de Prueba",
      "contract"
    );

    const document = await documentRegistry.getDocument(testDocumentId);
    console.log("✅ Documento de prueba registrado:", document.title);

    // Test NFT minting
    await legalNFT.mintLegalNFT(
      deployer.address,
      testDocumentId,
      "created",
      "Documento de Prueba",
      "contract",
      "https://example.com/metadata/1.json",
      true
    );

    const totalSupply = await legalNFT.totalSupply();
    console.log(
      "✅ NFT de prueba minteado. Total supply:",
      totalSupply.toString()
    );
  } catch (error) {
    console.error("❌ Error en las pruebas:", error.message);
  }

  // Print deployment summary
  console.log("\n📋 RESUMEN DEL DESPLIEGUE");
  console.log("========================");
  console.log(
    `🏢 Network: ${await deployer.provider.getNetwork().then((n) => n.name)}`
  );
  console.log(`📄 LegalDocumentRegistry: ${documentRegistryAddress}`);
  console.log(`🎨 LegalNFT: ${legalNFTAddress}`);
  console.log(`👤 Deployer: ${deployer.address}`);

  // Save deployment info
  const fs = require("fs");
  const deploymentInfo = {
    network: await deployer.provider.getNetwork().then((n) => n.name),
    chainId: await deployer.provider.getNetwork().then((n) => n.chainId),
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      LegalDocumentRegistry: {
        address: documentRegistryAddress,
        abi: "artifacts/contracts/LegalDocumentRegistry.sol/LegalDocumentRegistry.json",
      },
      LegalNFT: {
        address: legalNFTAddress,
        abi: "artifacts/contracts/LegalNFT.sol/LegalNFT.json",
      },
    },
  };

  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log(
    "\n💾 Información de despliegue guardada en deployment-info.json"
  );

  // Instructions for verification
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("\n🔍 Para verificar los contratos en Etherscan, ejecuta:");
    console.log(
      `npx hardhat verify --network ${await deployer.provider
        .getNetwork()
        .then((n) => n.name)} ${documentRegistryAddress}`
    );
    console.log(
      `npx hardhat verify --network ${await deployer.provider
        .getNetwork()
        .then((n) => n.name)} ${legalNFTAddress}`
    );
  }

  console.log("\n🎉 ¡Despliegue completado exitosamente!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error durante el despliegue:", error);
    process.exit(1);
  });
