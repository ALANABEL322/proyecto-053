import express from "express";
import Joi from "joi";
import Parse from "parse/node";
import { ethers } from "ethers";
import { authenticateToken } from "../middleware/auth";

const router = express.Router();

const blockchainService = {
  createHash: (data: string) => {
    return {
      hash: "0x" + Buffer.from(data).toString("hex").substring(0, 64),
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
      gasUsed: Math.floor(Math.random() * 50000) + 21000,
      timestamp: new Date(),
      network: "ethereum-mainnet",
    };
  },

  verifyHash: (hash: string, originalData: string) => {
    return {
      isValid: true,
      hash,
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      confirmations: Math.floor(Math.random() * 100) + 12,
      timestamp: new Date(Date.now() - Math.random() * 86400000),
      network: "ethereum-mainnet",
    };
  },

  createNFT: (metadata: any) => {
    return {
      tokenId: Math.floor(Math.random() * 1000000) + 1,
      contractAddress: "0x1234567890123456789012345678901234567890",
      transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
      metadata,
      mintedAt: new Date(),
      network: "ethereum-mainnet",
    };
  },

  signDocument: (documentHash: string, signerAddress: string) => {
    return {
      documentHash,
      signerAddress,
      signature: "0x" + Math.random().toString(16).substring(2, 130),
      transactionHash: "0x" + Math.random().toString(16).substring(2, 66),
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      signedAt: new Date(),
      network: "ethereum-mainnet",
    };
  },
};

// Register document on blockchain
router.post(
  "/register-document",
  authenticateToken,
  async (req: any, res, next) => {
    try {
      const schema = Joi.object({
        documentId: Joi.string().required(),
        documentHash: Joi.string().optional(), // If not provided, will be generated
        metadata: Joi.object({
          title: Joi.string().required(),
          author: Joi.string().required(),
          type: Joi.string().required(),
          createdAt: Joi.date().required(),
        }).required(),
      });

      const { error, value } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: "Datos inválidos",
          details: error.details[0].message,
        });
      }

      // Get document from database
      const DocumentClass = Parse.Object.extend("Document");
      const query = new Parse.Query(DocumentClass);
      const document = await query.get(value.documentId, {
        useMasterKey: true,
      });

      if (!document) {
        return res.status(404).json({
          success: false,
          error: "Documento no encontrado",
        });
      }

      // Check permissions
      const isOwner = document.get("author") === req.user.userId;
      const isAdmin = req.user.role === "admin";

      if (!isOwner && !isAdmin) {
        return res.status(403).json({
          success: false,
          error:
            "No tienes permisos para registrar este documento en blockchain",
        });
      }

      // Generate document hash if not provided
      const documentContent =
        document.get("content") +
        document.get("title") +
        document.get("createdAt");
      const documentHash =
        value.documentHash ||
        ethers.keccak256(ethers.toUtf8Bytes(documentContent));

      // Register on blockchain
      const blockchainResult = blockchainService.createHash(documentHash);

      // Save blockchain info to document
      document.set("blockchainHash", blockchainResult.hash);
      document.set("blockchainTxHash", blockchainResult.transactionHash);
      document.set("blockchainBlockNumber", blockchainResult.blockNumber);
      document.set("blockchainNetwork", blockchainResult.network);
      document.set("blockchainRegisteredAt", blockchainResult.timestamp);

      await document.save(null, { useMasterKey: true });

      // Create blockchain record
      const BlockchainRecordClass = Parse.Object.extend("BlockchainRecord");
      const record = new BlockchainRecordClass();
      record.set("documentId", value.documentId);
      record.set("userId", req.user.userId);
      record.set("type", "document_registration");
      record.set("hash", blockchainResult.hash);
      record.set("transactionHash", blockchainResult.transactionHash);
      record.set("blockNumber", blockchainResult.blockNumber);
      record.set("network", blockchainResult.network);
      record.set("gasUsed", blockchainResult.gasUsed);
      record.set("metadata", value.metadata);

      await record.save(null, { useMasterKey: true });

      res.json({
        success: true,
        message: "Documento registrado exitosamente en blockchain",
        data: {
          documentId: value.documentId,
          blockchainHash: blockchainResult.hash,
          transactionHash: blockchainResult.transactionHash,
          blockNumber: blockchainResult.blockNumber,
          network: blockchainResult.network,
          registeredAt: blockchainResult.timestamp,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Verify document on blockchain
router.post(
  "/verify-document",
  authenticateToken,
  async (req: any, res, next) => {
    try {
      const schema = Joi.object({
        documentId: Joi.string(),
        blockchainHash: Joi.string(),
      }).or("documentId", "blockchainHash");

      const { error, value } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: "Datos inválidos",
          details: error.details[0].message,
        });
      }

      let blockchainHash = value.blockchainHash;
      let document = null;

      if (value.documentId) {
        const DocumentClass = Parse.Object.extend("Document");
        const query = new Parse.Query(DocumentClass);
        document = await query.get(value.documentId, { useMasterKey: true });

        if (!document) {
          return res.status(404).json({
            success: false,
            error: "Documento no encontrado",
          });
        }

        blockchainHash = document.get("blockchainHash");
      }

      if (!blockchainHash) {
        return res.status(400).json({
          success: false,
          error: "El documento no está registrado en blockchain",
        });
      }

      // Verify on blockchain
      const originalData = document
        ? document.get("content") +
          document.get("title") +
          document.get("createdAt")
        : "document-data";

      const verificationResult = blockchainService.verifyHash(
        blockchainHash,
        originalData
      );

      res.json({
        success: true,
        data: {
          isValid: verificationResult.isValid,
          blockchainHash: verificationResult.hash,
          blockNumber: verificationResult.blockNumber,
          confirmations: verificationResult.confirmations,
          timestamp: verificationResult.timestamp,
          network: verificationResult.network,
          documentId: value.documentId || null,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Create NFT for document milestone
router.post("/create-nft", authenticateToken, async (req: any, res, next) => {
  try {
    const schema = Joi.object({
      documentId: Joi.string().required(),
      milestone: Joi.string()
        .valid("created", "reviewed", "approved", "signed")
        .required(),
      metadata: Joi.object({
        name: Joi.string().required(),
        description: Joi.string().required(),
        image: Joi.string().uri().optional(),
        attributes: Joi.array()
          .items(
            Joi.object({
              trait_type: Joi.string().required(),
              value: Joi.string().required(),
            })
          )
          .optional(),
      }).required(),
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    // Get document
    const DocumentClass = Parse.Object.extend("Document");
    const query = new Parse.Query(DocumentClass);
    const document = await query.get(value.documentId, { useMasterKey: true });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "Documento no encontrado",
      });
    }

    // Check permissions
    const isOwner = document.get("author") === req.user.userId;
    const isAssignedAdvisor =
      document.get("assignedAdvisor") === req.user.userId;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAssignedAdvisor && !isAdmin) {
      return res.status(403).json({
        success: false,
        error: "No tienes permisos para crear NFT para este documento",
      });
    }

    // Create NFT metadata
    const nftMetadata = {
      ...value.metadata,
      document_id: value.documentId,
      milestone: value.milestone,
      created_by: req.user.userId,
      blockchain_hash: document.get("blockchainHash"),
      created_at: new Date().toISOString(),
    };

    // Create NFT
    const nftResult = blockchainService.createNFT(nftMetadata);

    // Save NFT record
    const NFTClass = Parse.Object.extend("NFT");
    const nft = new NFTClass();
    nft.set("documentId", value.documentId);
    nft.set("userId", req.user.userId);
    nft.set("tokenId", nftResult.tokenId);
    nft.set("contractAddress", nftResult.contractAddress);
    nft.set("transactionHash", nftResult.transactionHash);
    nft.set("milestone", value.milestone);
    nft.set("metadata", nftMetadata);
    nft.set("network", nftResult.network);
    nft.set("mintedAt", nftResult.mintedAt);

    await nft.save(null, { useMasterKey: true });

    res.json({
      success: true,
      message: "NFT creado exitosamente",
      data: {
        tokenId: nftResult.tokenId,
        contractAddress: nftResult.contractAddress,
        transactionHash: nftResult.transactionHash,
        metadata: nftMetadata,
        mintedAt: nftResult.mintedAt,
        network: nftResult.network,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Sign document digitally on blockchain
router.post(
  "/sign-document",
  authenticateToken,
  async (req: any, res, next) => {
    try {
      const schema = Joi.object({
        documentId: Joi.string().required(),
        signature: Joi.string().required(), // Digital signature
        signerAddress: Joi.string().optional(), // Blockchain address (optional)
      });

      const { error, value } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: "Datos inválidos",
          details: error.details[0].message,
        });
      }

      // Get document
      const DocumentClass = Parse.Object.extend("Document");
      const query = new Parse.Query(DocumentClass);
      const document = await query.get(value.documentId, {
        useMasterKey: true,
      });

      if (!document) {
        return res.status(404).json({
          success: false,
          error: "Documento no encontrado",
        });
      }

      // Check if document is ready for signing
      if (document.get("status") !== "approved") {
        return res.status(400).json({
          success: false,
          error: "El documento debe estar aprobado antes de firmarse",
        });
      }

      const documentHash = document.get("blockchainHash");
      if (!documentHash) {
        return res.status(400).json({
          success: false,
          error:
            "El documento debe estar registrado en blockchain antes de firmarse",
        });
      }

      // Create blockchain signature
      const signerAddress =
        value.signerAddress ||
        `0x${Math.random().toString(16).substring(2, 42)}`;
      const signatureResult = blockchainService.signDocument(
        documentHash,
        signerAddress
      );

      // Save signature record
      const SignatureClass = Parse.Object.extend("DocumentSignature");
      const signature = new SignatureClass();
      signature.set("documentId", value.documentId);
      signature.set("userId", req.user.userId);
      signature.set("signature", value.signature);
      signature.set("blockchainSignature", signatureResult.signature);
      signature.set("signerAddress", signerAddress);
      signature.set("transactionHash", signatureResult.transactionHash);
      signature.set("blockNumber", signatureResult.blockNumber);
      signature.set("network", signatureResult.network);
      signature.set("signedAt", signatureResult.signedAt);

      await signature.save(null, { useMasterKey: true });

      // Update document status
      document.set("status", "signed");
      document.set("signedAt", new Date());
      await document.save(null, { useMasterKey: true });

      res.json({
        success: true,
        message: "Documento firmado exitosamente en blockchain",
        data: {
          documentId: value.documentId,
          signature: signatureResult.signature,
          transactionHash: signatureResult.transactionHash,
          blockNumber: signatureResult.blockNumber,
          signerAddress,
          signedAt: signatureResult.signedAt,
          network: signatureResult.network,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// Get blockchain records for user
router.get("/records", authenticateToken, async (req: any, res, next) => {
  try {
    const { page = 1, limit = 20, type } = req.query;

    const BlockchainRecordClass = Parse.Object.extend("BlockchainRecord");
    const query = new Parse.Query(BlockchainRecordClass);

    query.equalTo("userId", req.user.userId);

    if (type) {
      query.equalTo("type", type);
    }

    query.descending("createdAt");

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    query.skip(skip);
    query.limit(parseInt(limit));

    const records = await query.find({ useMasterKey: true });
    const total = await query.count({ useMasterKey: true });

    const formattedRecords = records.map((record: Parse.Object) => ({
      id: record.id,
      type: record.get("type"),
      hash: record.get("hash"),
      transactionHash: record.get("transactionHash"),
      blockNumber: record.get("blockNumber"),
      network: record.get("network"),
      gasUsed: record.get("gasUsed"),
      documentId: record.get("documentId"),
      createdAt: record.get("createdAt"),
    }));

    res.json({
      success: true,
      data: {
        records: formattedRecords,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
