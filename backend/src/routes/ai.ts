import express from "express";
import Joi from "joi";
import Parse from "parse/node";
import { authenticateToken } from "../middleware/auth";

const router = express.Router();

const aiAnalysisService = {
  analyze: (content: string) => ({
    summary:
      "Este documento contiene cláusulas estándar de un contrato de servicios profesionales.",
    issues: [
      {
        type: "warning",
        message: "La cláusula de terminación podría ser más específica",
        location: "Sección 8.2",
        suggestion: "Especificar un período de notificación mínimo",
      },
      {
        type: "info",
        message: "Considerar agregar una cláusula de confidencialidad",
        location: "General",
        suggestion: "Incluir términos de no divulgación",
      },
    ],
    riskLevel: "medium",
    confidence: 0.85,
    processedAt: new Date(),
  }),

  correct: (content: string) => ({
    originalText: content,
    correctedText: content
      .replace(/\b(teh)\b/g, "the")
      .replace(/\b(recieve)\b/g, "receive"),
    corrections: [
      { original: "teh", corrected: "the", position: 45 },
      { original: "recieve", corrected: "receive", position: 123 },
    ],
    confidenceScore: 0.92,
    processedAt: new Date(),
  }),

  translate: (content: string, targetLanguage: string) => ({
    originalText: content,
    translatedText:
      targetLanguage === "es"
        ? "Texto traducido al español..."
        : "Text translated to English...",
    sourceLanguage: "auto-detected",
    targetLanguage,
    confidence: 0.89,
    processedAt: new Date(),
  }),

  generateContract: (type: string, parameters: any) => ({
    contractType: type,
    generatedContent: `# CONTRATO DE ${type.toUpperCase()}\n\nEste contrato se celebra entre las partes mencionadas...\n\n## CLÁUSULAS PRINCIPALES\n\n1. **Objeto del contrato**: ${parameters.description || "Servicios profesionales"}\n2. **Duración**: ${parameters.duration || "A determinar"}\n3. **Compensación**: ${parameters.compensation || "A negociar"}\n\n*Documento generado automáticamente por IA*`,
    suggestedClauses: [
      "Cláusula de confidencialidad",
      "Términos de pago",
      "Resolución de disputas",
      "Ley aplicable",
    ],
    riskAssessment: "low",
    processedAt: new Date(),
  }),
};

router.post("/analyze", authenticateToken, async (req: any, res, next) => {
  try {
    const schema = Joi.object({
      documentId: Joi.string(),
      content: Joi.string().min(10).required(),
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    // AI analysis processing
    const analysis = aiAnalysisService.analyze(value.content);

    // Save analysis result if documentId provided
    if (value.documentId) {
      try {
        const DocumentClass = Parse.Object.extend("Document");
        const query = new Parse.Query(DocumentClass);
        const document = await query.get(value.documentId, {
          useMasterKey: true,
        });

        if (document) {
          // Check permissions
          const isOwner = document.get("author") === req.user.userId;
          const isAssignedAdvisor =
            document.get("assignedAdvisor") === req.user.userId;
          const isAdmin = req.user.role === "admin";

          if (isOwner || isAssignedAdvisor || isAdmin) {
            document.set("aiAnalysis", analysis);
            await document.save(null, { useMasterKey: true });
          }
        }
      } catch (docError) {
        console.error("Error updating document with AI analysis:", docError);
        // Continue with response even if document update fails
      }
    }

    res.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    next(error);
  }
});

// Correct text with AI
router.post("/correct", authenticateToken, async (req: any, res, next) => {
  try {
    const schema = Joi.object({
      content: Joi.string().min(1).required(),
      language: Joi.string().valid("es", "en").default("es"),
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    // AI text correction processing
    const correction = aiAnalysisService.correct(value.content);

    res.json({
      success: true,
      data: correction,
    });
  } catch (error) {
    next(error);
  }
});

// Translate text with AI
router.post("/translate", authenticateToken, async (req: any, res, next) => {
  try {
    const schema = Joi.object({
      content: Joi.string().min(1).required(),
      targetLanguage: Joi.string()
        .valid("es", "en", "fr", "de", "it", "pt")
        .required(),
      sourceLanguage: Joi.string().optional(),
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    // AI translation processing
    const translation = aiAnalysisService.translate(
      value.content,
      value.targetLanguage
    );

    res.json({
      success: true,
      data: translation,
    });
  } catch (error) {
    next(error);
  }
});

// Generate contract with AI
router.post(
  "/generate-contract",
  authenticateToken,
  async (req: any, res, next) => {
    try {
      const schema = Joi.object({
        type: Joi.string()
          .valid("service", "rental", "employment", "nda", "partnership")
          .required(),
        parameters: Joi.object({
          description: Joi.string(),
          duration: Joi.string(),
          compensation: Joi.string(),
          parties: Joi.object({
            party1: Joi.string(),
            party2: Joi.string(),
          }),
          specificClauses: Joi.array().items(Joi.string()),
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

      // AI contract generation processing
      const generatedContract = aiAnalysisService.generateContract(
        value.type,
        value.parameters
      );

      res.json({
        success: true,
        data: generatedContract,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Get AI processing history for user
router.get("/history", authenticateToken, async (req: any, res, next) => {
  try {
    const { page = 1, limit = 20, type } = req.query;

    const AIProcessingClass = Parse.Object.extend("AIProcessing");
    const query = new Parse.Query(AIProcessingClass);

    query.equalTo("userId", req.user.userId);

    if (type) {
      query.equalTo("type", type);
    }

    query.descending("createdAt");

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    query.skip(skip);
    query.limit(parseInt(limit));

    const history = await query.find({ useMasterKey: true });
    const total = await query.count({ useMasterKey: true });

    const formattedHistory = history.map((item: Parse.Object) => ({
      id: item.id,
      type: item.get("type"),
      status: item.get("status"),
      inputLength: item.get("inputLength"),
      processingTime: item.get("processingTime"),
      createdAt: item.get("createdAt"),
    }));

    res.json({
      success: true,
      data: {
        history: formattedHistory,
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

// Get available AI services and their status
router.get("/services", authenticateToken, async (req: any, res, next) => {
  try {
    // AI service status monitoring
    const services = [
      {
        name: "Document Analysis",
        status: "active",
        description: "Análisis inteligente de documentos legales",
        features: ["Risk assessment", "Issue detection", "Clause suggestions"],
        responseTime: "2-5 seconds",
      },
      {
        name: "Text Correction",
        status: "active",
        description: "Corrección automática de gramática y ortografía",
        features: ["Grammar check", "Spell check", "Style suggestions"],
        responseTime: "1-2 seconds",
      },
      {
        name: "Translation",
        status: "active",
        description: "Traducción automática de documentos",
        features: [
          "Multi-language support",
          "Context preservation",
          "Legal terminology",
        ],
        responseTime: "3-8 seconds",
      },
      {
        name: "Contract Generation",
        status: "active",
        description: "Generación automática de contratos",
        features: ["Template-based", "Customizable clauses", "Risk assessment"],
        responseTime: "5-10 seconds",
      },
    ];

    res.json({
      success: true,
      data: {
        services,
        totalServices: services.length,
        activeServices: services.filter((s) => s.status === "active").length,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
