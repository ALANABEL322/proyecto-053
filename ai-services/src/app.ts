//@ts-nocheck
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { createClient } from 'redis';
import Joi from 'joi';
import { generateRealisticAnalysis } from './mockData';

// Load environment variables
dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '3001');
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

// Redis client (optional)
let redisClient: any = null;

// Initialize Redis connection
const initRedis = async () => {
  try {
    redisClient = createClient({ url: REDIS_URL });
    await redisClient.connect();
    console.log('✅ Conectado a Redis');
  } catch (error) {
    console.warn('⚠️  Redis no disponible, usando memoria local');
    redisClient = null;
  }
};

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: 'Demasiadas solicitudes desde esta IP, intenta de nuevo más tarde.'
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(limiter);


class AIServices {
  static analyzeDocument(content: string) {
    return generateRealisticAnalysis(content);
  }

  static correctText(content: string, language: string = 'es') {
    const corrections: any[] = [];
    let correctedText = content;

    if (content.includes('teh')) {
      correctedText = correctedText.replace(/teh/g, 'the');
      const position = content.indexOf('teh');
      corrections.push({
        original: 'teh',
        corrected: 'the',
        position: position
      });
    }

    if (content.includes('recieve')) {
      correctedText = correctedText.replace(/recieve/g, 'receive');
      const position = content.indexOf('recieve');
      corrections.push({
        original: 'recieve',
        corrected: 'receive',
        position: position
      });
    }

    return {
      originalText: content,
      correctedText: correctedText,
      corrections: corrections,
      confidenceScore: 0.92,
      language: language,
      processedAt: new Date().toISOString()
    };
  }

  static translateText(content: string, targetLanguage: string, sourceLanguage: string = 'auto') {
    const translations: { [key: string]: string } = {
      'es': 'Texto traducido al español...',
      'en': 'Text translated to English...',
      'fr': 'Texte traduit en français...',
      'de': 'Text ins Deutsche übersetzt...',
      'it': 'Testo tradotto in italiano...',
      'pt': 'Texto traduzido para português...'
    };

    return {
      originalText: content,
      translatedText: translations[targetLanguage] || 'Translation not available',
      sourceLanguage: sourceLanguage,
      targetLanguage: targetLanguage,
      confidence: 0.89,
      wordCount: content.split(' ').length,
      processedAt: new Date().toISOString()
    };
  }

  static generateContract(contractType: string, parameters: any) {
    const templates: { [key: string]: string } = {
      'service': `# CONTRATO DE SERVICIOS PROFESIONALES

Este contrato se celebra entre las partes mencionadas para la prestación de servicios profesionales.

## PARTES
- **Prestador**: {party1}
- **Cliente**: {party2}

## OBJETO DEL CONTRATO
{description}

## DURACIÓN
{duration}

## COMPENSACIÓN
{compensation}

## CLÁUSULAS ADICIONALES
- Confidencialidad y no divulgación
- Propiedad intelectual
- Resolución de disputas
- Ley aplicable

*Documento generado automáticamente por IA*`,

      'rental': `# CONTRATO DE ARRENDAMIENTO

Contrato de arrendamiento celebrado entre las partes para el uso de inmueble.

## PARTES
- **Arrendador**: {party1}
- **Arrendatario**: {party2}

## OBJETO
{description}

## PLAZO
{duration}

## RENTA
{compensation}

*Documento generado automáticamente por IA*`,

      'nda': `# ACUERDO DE CONFIDENCIALIDAD (NDA)

Acuerdo de no divulgación entre las partes para proteger información confidencial.

## PARTES
- **Parte Reveladora**: {party1}
- **Parte Receptora**: {party2}

## PROPÓSITO
{description}

## VIGENCIA
{duration}

*Documento generado automáticamente por IA*`,

      'employment': `# CONTRATO DE TRABAJO

Contrato laboral celebrado entre empleador y empleado.

## PARTES
- **Empleador**: {party1}
- **Empleado**: {party2}

## CARGO
{description}

## DURACIÓN
{duration}

## SALARIO
{compensation}

*Documento generado automáticamente por IA*`,

      'partnership': `# CONTRATO DE SOCIEDAD

Contrato de sociedad entre las partes para el desarrollo conjunto de actividades.

## PARTES
- **Socio 1**: {party1}
- **Socio 2**: {party2}

## OBJETO SOCIAL
{description}

## DURACIÓN
{duration}

## APORTACIONES
{compensation}

*Documento generado automáticamente por IA*`
    };

    const template = templates[contractType] || templates['service'];

    // Reemplazar parámetros en la plantilla
    const party1 = parameters.parties?.party1 || '[PARTE 1]';
    const party2 = parameters.parties?.party2 || '[PARTE 2]';
    const description = parameters.description || '[DESCRIPCIÓN]';
    const duration = parameters.duration || '[DURACIÓN]';
    const compensation = parameters.compensation || '[COMPENSACIÓN]';

    const generatedContent = template
      .replace(/{party1}/g, party1)
      .replace(/{party2}/g, party2)
      .replace(/{description}/g, description)
      .replace(/{duration}/g, duration)
      .replace(/{compensation}/g, compensation);

    return {
      contractType: contractType,
      generatedContent: generatedContent,
      suggestedClauses: [
        'Cláusula de confidencialidad',
        'Términos de pago',
        'Resolución de disputas',
        'Ley aplicable'
      ],
      riskAssessment: 'low',
      wordCount: generatedContent.split(' ').length,
      processedAt: new Date().toISOString()
    };
  }
}

// Validation schemas
const analyzeSchema = Joi.object({
  content: Joi.string().min(10).required()
});

const correctSchema = Joi.object({
  content: Joi.string().min(1).required(),
  language: Joi.string().valid('es', 'en').default('es')
});

const translateSchema = Joi.object({
  content: Joi.string().min(1).required(),
  targetLanguage: Joi.string().valid('es', 'en', 'fr', 'de', 'it', 'pt').required(),
  sourceLanguage: Joi.string().optional()
});

const generateContractSchema = Joi.object({
  type: Joi.string().valid('service', 'rental', 'employment', 'nda', 'partnership').required(),
  parameters: Joi.object({
    description: Joi.string().optional(),
    duration: Joi.string().optional(),
    compensation: Joi.string().optional(),
    parties: Joi.object({
      party1: Joi.string().optional(),
      party2: Joi.string().optional()
    }).optional()
  }).required()
});

// Routes
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    service: 'AI Services',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

app.post('/analyze', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = analyzeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.details[0].message
      });
    }

    const { content } = value;

    // Procesar con IA
    const result = AIServices.analyzeDocument(content);

    // Cache result if Redis is available
    if (redisClient) {
      try {
        const cacheKey = `analysis:${Buffer.from(content).toString('base64').slice(0, 20)}`;
        await redisClient.setEx(cacheKey, 3600, JSON.stringify(result)); // 1 hour cache
      } catch (cacheError) {
        console.warn('Error caching result:', cacheError);
      }
    }

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error in analyze_document:', error);
    next(error);
  }
});

app.post('/correct', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = correctSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.details[0].message
      });
    }

    const { content, language } = value;

    // Procesar con IA
    const result = AIServices.correctText(content, language);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error in correct_text:', error);
    next(error);
  }
});

app.post('/translate', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = translateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.details[0].message
      });
    }

    const { content, targetLanguage, sourceLanguage } = value;

    // Procesar con IA
    const result = AIServices.translateText(content, targetLanguage, sourceLanguage);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error in translate_text:', error);
    next(error);
  }
});

app.post('/generate-contract', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error, value } = generateContractSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.details[0].message
      });
    }

    const { type, parameters } = value;

    // Procesar con IA
    const result = AIServices.generateContract(type, parameters);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('Error in generate_contract:', error);
    next(error);
  }
});

app.get('/services', (req: Request, res: Response) => {
  const services = [
    {
      name: 'Document Analysis',
      endpoint: '/analyze',
      description: 'Análisis inteligente de documentos legales',
      status: 'active',
      features: ['Risk assessment', 'Issue detection', 'Clause suggestions'],
      responseTime: '2-5 seconds'
    },
    {
      name: 'Text Correction',
      endpoint: '/correct',
      description: 'Corrección automática de gramática y ortografía',
      status: 'active',
      features: ['Grammar check', 'Spell check', 'Style suggestions'],
      responseTime: '1-2 seconds'
    },
    {
      name: 'Translation',
      endpoint: '/translate',
      description: 'Traducción automática de documentos',
      status: 'active',
      features: ['Multi-language support', 'Context preservation', 'Legal terminology'],
      responseTime: '3-8 seconds'
    },
    {
      name: 'Contract Generation',
      endpoint: '/generate-contract',
      description: 'Generación automática de contratos',
      status: 'active',
      features: ['Template-based', 'Customizable clauses', 'Risk assessment'],
      responseTime: '5-10 seconds'
    }
  ];

  res.json({
    success: true,
    data: {
      services: services,
      totalServices: services.length,
      activeServices: services.filter(s => s.status === 'active').length
    }
  });
});

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor'
  });
});

// 404 handler
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint no encontrado',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

const startServer = async () => {
  try {
    await initRedis();
    
    app.listen(PORT, () => {
      console.log(`🤖 AI Services ejecutándose en puerto ${PORT}`);
      console.log(`📊 Health Check: http://localhost:${PORT}/health`);
      console.log(`🔗 Services: http://localhost:${PORT}/services`);
    });
  } catch (error) {
    console.error('❌ Error iniciando servidor:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🔄 Cerrando AI Services...');
  if (redisClient) {
    await redisClient.quit();
  }
  process.exit(0);
});

startServer();
