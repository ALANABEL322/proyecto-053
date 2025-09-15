import express from "express";
import Joi from "joi";
import Parse from "parse/node";
import multer from "multer";
import { authenticateToken, requireRole } from "../middleware/auth";

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow only specific file types
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Tipo de archivo no permitido"));
    }
  },
});

// Validation schemas
const documentSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  content: Joi.string().required(),
  type: Joi.string()
    .valid("contract", "agreement", "legal-brief", "other")
    .default("contract"),
  tags: Joi.array().items(Joi.string()),
  isPrivate: Joi.boolean().default(true),
});

const updateDocumentSchema = Joi.object({
  title: Joi.string().min(1).max(255),
  content: Joi.string(),
  status: Joi.string().valid("draft", "review", "approved", "signed"),
  tags: Joi.array().items(Joi.string()),
  isPrivate: Joi.boolean(),
});

// Get all documents for user
router.get("/", authenticateToken, async (req: any, res, next) => {
  try {
    const { page = 1, limit = 10, status, type, search } = req.query;

    const DocumentClass = Parse.Object.extend("Document");
    let query = new Parse.Query(DocumentClass);

    // Filter by user (users can only see their own documents unless they're admin/advisor)
    if (req.user.role === "user") {
      query.equalTo("author", req.user.userId);
    } else if (req.user.role === "advisor") {
      // Advisors can see documents assigned to them or public documents
      const userQuery = new Parse.Query(DocumentClass);
      userQuery.equalTo("author", req.user.userId);

      const assignedQuery = new Parse.Query(DocumentClass);
      assignedQuery.equalTo("assignedAdvisor", req.user.userId);

      const publicQuery = new Parse.Query(DocumentClass);
      publicQuery.equalTo("isPrivate", false);

      query = Parse.Query.or(userQuery, assignedQuery, publicQuery);
    }
    // Admins can see all documents (no additional filter)

    // Apply filters
    if (status) query.equalTo("status", status);
    if (type) query.equalTo("type", type);
    if (search) {
      query.matches("title", search, "i");
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    query.skip(skip);
    query.limit(parseInt(limit));
    query.descending("createdAt");

    // Include related data
    query.include("author");
    query.include("assignedAdvisor");

    const documents = await query.find({ useMasterKey: true });
    const total = await query.count({ useMasterKey: true });

    const formattedDocuments = documents.map((doc: any) => ({
      id: doc.id,
      title: doc.get("title"),
      content: doc.get("content"),
      type: doc.get("type"),
      status: doc.get("status"),
      tags: doc.get("tags") || [],
      isPrivate: doc.get("isPrivate"),
      author: {
        id: doc.get("author")?.id,
        name: doc.get("author")?.get("name"),
        email: doc.get("author")?.get("email"),
      },
      assignedAdvisor: doc.get("assignedAdvisor")
        ? {
            id: doc.get("assignedAdvisor").id,
            name: doc.get("assignedAdvisor").get("name"),
            email: doc.get("assignedAdvisor").get("email"),
          }
        : null,
      blockchainHash: doc.get("blockchainHash"),
      createdAt: doc.get("createdAt"),
      updatedAt: doc.get("updatedAt"),
    }));

    res.json({
      success: true,
      data: {
        documents: formattedDocuments,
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

// Get single document
router.get("/:id", authenticateToken, async (req: any, res, next) => {
  try {
    const DocumentClass = Parse.Object.extend("Document");
    const query = new Parse.Query(DocumentClass);
    query.include("author");
    query.include("assignedAdvisor");

    const document = await query.get(req.params.id, { useMasterKey: true });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "Documento no encontrado",
      });
    }

    // Check permissions
    const isOwner = document.get("author")?.id === req.user.userId;
    const isAssignedAdvisor =
      document.get("assignedAdvisor")?.id === req.user.userId;
    const isAdmin = req.user.role === "admin";
    const isPublic = !document.get("isPrivate");

    if (!isOwner && !isAssignedAdvisor && !isAdmin && !isPublic) {
      return res.status(403).json({
        success: false,
        error: "No tienes permisos para ver este documento",
      });
    }

    res.json({
      success: true,
      data: {
        id: document.id,
        title: document.get("title"),
        content: document.get("content"),
        type: document.get("type"),
        status: document.get("status"),
        tags: document.get("tags") || [],
        isPrivate: document.get("isPrivate"),
        author: {
          id: document.get("author")?.id,
          name: document.get("author")?.get("name"),
          email: document.get("author")?.get("email"),
        },
        assignedAdvisor: document.get("assignedAdvisor")
          ? {
              id: document.get("assignedAdvisor").id,
              name: document.get("assignedAdvisor").get("name"),
              email: document.get("assignedAdvisor").get("email"),
            }
          : null,
        blockchainHash: document.get("blockchainHash"),
        aiAnalysis: document.get("aiAnalysis"),
        createdAt: document.get("createdAt"),
        updatedAt: document.get("updatedAt"),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Create new document
router.post("/", authenticateToken, async (req: any, res, next) => {
  try {
    const { error, value } = documentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    const DocumentClass = Parse.Object.extend("Document");
    const document = new DocumentClass();

    // Set document properties
    document.set("title", value.title);
    document.set("content", value.content);
    document.set("type", value.type);
    document.set("status", "draft");
    document.set("tags", value.tags || []);
    document.set("isPrivate", value.isPrivate);
    document.set("author", req.user.userId);

    const savedDocument = await document.save(null, { useMasterKey: true });

    res.status(201).json({
      success: true,
      message: "Documento creado exitosamente",
      data: {
        id: savedDocument.id,
        title: savedDocument.get("title"),
        content: savedDocument.get("content"),
        type: savedDocument.get("type"),
        status: savedDocument.get("status"),
        tags: savedDocument.get("tags"),
        isPrivate: savedDocument.get("isPrivate"),
        createdAt: savedDocument.get("createdAt"),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Update document
router.put("/:id", authenticateToken, async (req: any, res, next) => {
  try {
    const { error, value } = updateDocumentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    const DocumentClass = Parse.Object.extend("Document");
    const query = new Parse.Query(DocumentClass);
    const document = await query.get(req.params.id, { useMasterKey: true });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "Documento no encontrado",
      });
    }

    // Check permissions (only owner, assigned advisor, or admin can update)
    const isOwner = document.get("author") === req.user.userId;
    const isAssignedAdvisor =
      document.get("assignedAdvisor") === req.user.userId;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAssignedAdvisor && !isAdmin) {
      return res.status(403).json({
        success: false,
        error: "No tienes permisos para modificar este documento",
      });
    }

    // Update document properties
    Object.keys(value).forEach((key) => {
      document.set(key, value[key]);
    });

    const updatedDocument = await document.save(null, { useMasterKey: true });

    res.json({
      success: true,
      message: "Documento actualizado exitosamente",
      data: {
        id: updatedDocument.id,
        title: updatedDocument.get("title"),
        content: updatedDocument.get("content"),
        type: updatedDocument.get("type"),
        status: updatedDocument.get("status"),
        tags: updatedDocument.get("tags"),
        isPrivate: updatedDocument.get("isPrivate"),
        updatedAt: updatedDocument.get("updatedAt"),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Delete document
router.delete("/:id", authenticateToken, async (req: any, res, next) => {
  try {
    const DocumentClass = Parse.Object.extend("Document");
    const query = new Parse.Query(DocumentClass);
    const document = await query.get(req.params.id, { useMasterKey: true });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: "Documento no encontrado",
      });
    }

    // Check permissions (only owner or admin can delete)
    const isOwner = document.get("author") === req.user.userId;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        error: "No tienes permisos para eliminar este documento",
      });
    }

    await document.destroy({ useMasterKey: true });

    res.json({
      success: true,
      message: "Documento eliminado exitosamente",
    });
  } catch (error) {
    next(error);
  }
});

// Upload document file
router.post(
  "/:id/upload",
  authenticateToken,
  upload.single("file"),
  async (req: any, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: "No se proporcionó ningún archivo",
        });
      }

      const DocumentClass = Parse.Object.extend("Document");
      const query = new Parse.Query(DocumentClass);
      const document = await query.get(req.params.id, { useMasterKey: true });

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
          error: "No tienes permisos para subir archivos a este documento",
        });
      }

      // Create Parse File
      const parseFile = new Parse.File(req.file.originalname, {
        base64: req.file.buffer.toString("base64"),
      });

      const savedFile = await parseFile.save();

      // Update document with file reference
      document.set("attachedFile", savedFile);
      document.set("fileName", req.file.originalname);
      document.set("fileSize", req.file.size);
      document.set("mimeType", req.file.mimetype);

      const updatedDocument = await document.save(null, { useMasterKey: true });

      res.json({
        success: true,
        message: "Archivo subido exitosamente",
        data: {
          fileName: req.file.originalname,
          fileSize: req.file.size,
          mimeType: req.file.mimetype,
          fileUrl: savedFile.url(),
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
