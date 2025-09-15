#!/usr/bin/env node
/**
 * Blockchain Service para LegalChain Pro
 * Microservicio para interacciones con blockchain
 */

const express = require("express");
const cors = require("cors");
const { ethers } = require("ethers");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Configuración de blockchain (mock para desarrollo)
const mockBlockchainService = {
  createHash: (data) => ({
    hash: "0x" + Buffer.from(data).toString("hex").substring(0, 64),
    blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
    transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
    gasUsed: Math.floor(Math.random() * 50000) + 21000,
    timestamp: new Date(),
    network: "ethereum-testnet",
  }),

  verifyHash: (hash, originalData) => ({
    isValid: true,
    hash,
    blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
    confirmations: Math.floor(Math.random() * 100) + 12,
    timestamp: new Date(Date.now() - Math.random() * 86400000),
    network: "ethereum-testnet",
  }),

  createNFT: (metadata) => ({
    tokenId: Math.floor(Math.random() * 1000000) + 1,
    contractAddress: "0x1234567890123456789012345678901234567890",
    transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
    metadata,
    mintedAt: new Date(),
    network: "ethereum-testnet",
  }),

  signDocument: (documentHash, signerAddress) => ({
    documentHash,
    signerAddress,
    signature: "0x" + Math.random().toString(16).substring(2, 130),
    transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
    blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
    signedAt: new Date(),
    network: "ethereum-testnet",
  }),
};

// Rutas de la API
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Blockchain Service",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
    network: "ethereum-testnet",
  });
});

// Registrar documento en blockchain
app.post("/register-document", (req, res) => {
  try {
    const { documentId, documentHash, metadata } = req.body;

    if (!documentId || !metadata) {
      return res.status(400).json({
        success: false,
        error: "documentId and metadata are required",
      });
    }

    // Crear hash del documento si no se proporciona
    const hash =
      documentHash ||
      ethers.keccak256(
        ethers.toUtf8Bytes(documentId + JSON.stringify(metadata))
      );

    // Registrar en blockchain (mock)
    const result = mockBlockchainService.createHash(hash);

    res.json({
      success: true,
      message: "Document registered successfully on blockchain",
      data: {
        documentId,
        blockchainHash: result.hash,
        transactionHash: result.transactionHash,
        blockNumber: result.blockNumber,
        network: result.network,
        registeredAt: result.timestamp,
      },
    });
  } catch (error) {
    console.error("Error registering document:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

// Verificar documento en blockchain
app.post("/verify-document", (req, res) => {
  try {
    const { documentId, blockchainHash } = req.body;

    if (!documentId && !blockchainHash) {
      return res.status(400).json({
        success: false,
        error: "documentId or blockchainHash is required",
      });
    }

    const hash =
      blockchainHash || ethers.keccak256(ethers.toUtf8Bytes(documentId));

    // Verificar en blockchain (mock)
    const result = mockBlockchainService.verifyHash(hash, "mock-data");

    res.json({
      success: true,
      data: {
        isValid: result.isValid,
        blockchainHash: result.hash,
        blockNumber: result.blockNumber,
        confirmations: result.confirmations,
        timestamp: result.timestamp,
        network: result.network,
        documentId: documentId || null,
      },
    });
  } catch (error) {
    console.error("Error verifying document:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

// Crear NFT para hito de documento
app.post("/create-nft", (req, res) => {
  try {
    const { documentId, milestone, metadata } = req.body;

    if (!documentId || !milestone || !metadata) {
      return res.status(400).json({
        success: false,
        error: "documentId, milestone, and metadata are required",
      });
    }

    // Crear NFT metadata
    const nftMetadata = {
      ...metadata,
      document_id: documentId,
      milestone: milestone,
      created_at: new Date().toISOString(),
    };

    // Crear NFT (mock)
    const result = mockBlockchainService.createNFT(nftMetadata);

    res.json({
      success: true,
      message: "NFT created successfully",
      data: {
        tokenId: result.tokenId,
        contractAddress: result.contractAddress,
        transactionHash: result.transactionHash,
        metadata: nftMetadata,
        mintedAt: result.mintedAt,
        network: result.network,
      },
    });
  } catch (error) {
    console.error("Error creating NFT:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

// Firmar documento digitalmente
app.post("/sign-document", (req, res) => {
  try {
    const { documentId, signature, signerAddress } = req.body;

    if (!documentId || !signature) {
      return res.status(400).json({
        success: false,
        error: "documentId and signature are required",
      });
    }

    const documentHash = ethers.keccak256(ethers.toUtf8Bytes(documentId));
    const signer =
      signerAddress || `0x${Math.random().toString(16).substring(2, 42)}`;

    // Firmar documento (mock)
    const result = mockBlockchainService.signDocument(documentHash, signer);

    res.json({
      success: true,
      message: "Document signed successfully on blockchain",
      data: {
        documentId,
        signature: result.signature,
        transactionHash: result.transactionHash,
        blockNumber: result.blockNumber,
        signerAddress: signer,
        signedAt: result.signedAt,
        network: result.network,
      },
    });
  } catch (error) {
    console.error("Error signing document:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

// Obtener información de la red blockchain
app.get("/network-info", (req, res) => {
  res.json({
    success: true,
    data: {
      network: "ethereum-testnet",
      chainId: 11155111,
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      gasPrice: "20000000000", // 20 gwei
      contracts: {
        documentRegistry: "0x1234567890123456789012345678901234567890",
        legalNFT: "0x0987654321098765432109876543210987654321",
      },
      status: "connected",
    },
  });
});

// Obtener estadísticas de uso
app.get("/stats", (req, res) => {
  res.json({
    success: true,
    data: {
      totalDocuments: Math.floor(Math.random() * 10000) + 1000,
      totalSignatures: Math.floor(Math.random() * 5000) + 500,
      totalNFTs: Math.floor(Math.random() * 2000) + 200,
      averageGasUsed: 45000,
      successRate: 99.8,
      lastUpdate: new Date().toISOString(),
    },
  });
});

// Middleware de manejo de errores
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

// Manejo de rutas no encontradas
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
  });
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🔗 Blockchain Service ejecutándose en puerto ${PORT}`);
  console.log(`📊 Network: ethereum-testnet`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});
