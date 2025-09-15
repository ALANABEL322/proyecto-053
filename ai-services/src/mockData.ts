/**
 * Mock Data para AI Services
 * Datos realistas para simular análisis de documentos legales
 */

export interface LegalIssue {
  type: 'error' | 'warning' | 'info' | 'suggestion';
  message: string;
  location: string;
  suggestion: string;
  severity: number;
  category: string;
}

export interface DocumentAnalysis {
  summary: string;
  issues: LegalIssue[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  wordCount: number;
  processedAt: string;
  legalCategories: string[];
  complianceScore: number;
  estimatedReviewTime: string;
}

// Base de datos de problemas legales comunes
const legalIssuesDatabase: LegalIssue[] = [
  {
    type: 'error',
    message: 'Falta cláusula de resolución de disputas',
    location: 'Sección 12',
    suggestion: 'Agregar cláusula de arbitraje o mediación',
    severity: 8,
    category: 'Dispute Resolution'
  },
  {
    type: 'warning',
    message: 'Cláusula de terminación muy vaga',
    location: 'Sección 8.2',
    suggestion: 'Especificar períodos de notificación y causas específicas',
    severity: 6,
    category: 'Termination'
  },
  {
    type: 'info',
    message: 'Considerar agregar cláusula de confidencialidad',
    location: 'General',
    suggestion: 'Incluir términos de no divulgación y protección de datos',
    severity: 4,
    category: 'Confidentiality'
  },
  {
    type: 'error',
    message: 'Falta especificación de ley aplicable',
    location: 'Sección 15',
    suggestion: 'Definir jurisdicción y ley que regirá el contrato',
    severity: 7,
    category: 'Governing Law'
  },
  {
    type: 'warning',
    message: 'Términos de pago ambiguos',
    location: 'Sección 5.1',
    suggestion: 'Especificar fechas exactas, métodos de pago y penalizaciones',
    severity: 5,
    category: 'Payment Terms'
  },
  {
    type: 'suggestion',
    message: 'Agregar cláusula de fuerza mayor',
    location: 'Sección 10',
    suggestion: 'Incluir eventos que eximan el cumplimiento del contrato',
    severity: 3,
    category: 'Force Majeure'
  },
  {
    type: 'error',
    message: 'Falta cláusula de propiedad intelectual',
    location: 'Sección 7',
    suggestion: 'Definir derechos sobre creaciones y trabajos derivados',
    severity: 6,
    category: 'Intellectual Property'
  },
  {
    type: 'warning',
    message: 'Cláusula de indemnización muy amplia',
    location: 'Sección 11.3',
    suggestion: 'Limitar responsabilidades a daños directos y previsibles',
    severity: 5,
    category: 'Liability'
  },
  {
    type: 'info',
    message: 'Considerar agregar cláusula de modificación',
    location: 'Sección 16',
    suggestion: 'Establecer procedimiento para cambios al contrato',
    severity: 2,
    category: 'Modifications'
  },
  {
    type: 'error',
    message: 'Falta cláusula de cumplimiento de regulaciones',
    location: 'Sección 6',
    suggestion: 'Incluir obligaciones de cumplimiento normativo',
    severity: 7,
    category: 'Compliance'
  }
];

// Categorías legales comunes
const legalCategories = [
  'Contract Law',
  'Commercial Law',
  'Employment Law',
  'Intellectual Property',
  'Data Protection',
  'Corporate Law',
  'Tax Law',
  'Regulatory Compliance'
];

// Resúmenes de análisis por tipo de documento
const analysisSummaries = {
  service: 'Este contrato de servicios profesionales presenta una estructura básica adecuada, pero requiere mejoras en áreas críticas como resolución de disputas y términos de pago.',
  employment: 'El contrato laboral cumple con los requisitos mínimos legales, sin embargo, se recomienda reforzar las cláusulas de confidencialidad y propiedad intelectual.',
  rental: 'El contrato de arrendamiento contiene las cláusulas esenciales, pero necesita especificaciones más detalladas en términos de mantenimiento y responsabilidades.',
  partnership: 'El acuerdo de sociedad establece las bases de la colaboración, aunque sería beneficioso incluir mecanismos de resolución de conflictos más robustos.',
  nda: 'El acuerdo de confidencialidad cubre los aspectos básicos de protección de información, pero podría beneficiarse de definiciones más específicas de información confidencial.',
  default: 'El documento presenta una estructura contractual estándar con oportunidades de mejora en áreas específicas de cumplimiento y claridad legal.'
};

// Función para detectar tipo de documento basado en contenido
export function detectDocumentType(content: string): string {
  const lowerContent = content.toLowerCase();
  
  if (lowerContent.includes('servicio') || lowerContent.includes('consultoría') || lowerContent.includes('prestación')) {
    return 'service';
  }
  if (lowerContent.includes('empleado') || lowerContent.includes('trabajador') || lowerContent.includes('salario')) {
    return 'employment';
  }
  if (lowerContent.includes('arrendamiento') || lowerContent.includes('renta') || lowerContent.includes('inmueble')) {
    return 'rental';
  }
  if (lowerContent.includes('sociedad') || lowerContent.includes('socio') || lowerContent.includes('partnership')) {
    return 'partnership';
  }
  if (lowerContent.includes('confidencial') || lowerContent.includes('secreto') || lowerContent.includes('nda')) {
    return 'nda';
  }
  
  return 'default';
}

// Función para generar análisis realista
export function generateRealisticAnalysis(content: string): DocumentAnalysis {
  const documentType = detectDocumentType(content);
  const wordCount = content.split(/\s+/).length;
  
  // Seleccionar problemas relevantes basados en el contenido
  const relevantIssues = selectRelevantIssues(content, legalIssuesDatabase);
  
  // Calcular nivel de riesgo basado en problemas encontrados
  const riskLevel = calculateRiskLevel(relevantIssues);
  
  // Calcular puntuación de cumplimiento
  const complianceScore = calculateComplianceScore(relevantIssues, wordCount);
  
  // Generar categorías legales relevantes
  const documentCategories = selectRelevantCategories(content, legalCategories);
  
  // Calcular tiempo estimado de revisión
  const estimatedReviewTime = calculateReviewTime(wordCount, relevantIssues.length);
  
  return {
    summary: analysisSummaries[documentType as keyof typeof analysisSummaries] || analysisSummaries.default,
    issues: relevantIssues,
    riskLevel,
    confidence: Math.min(0.95, 0.75 + (relevantIssues.length * 0.02)),
    wordCount,
    processedAt: new Date().toISOString(),
    legalCategories: documentCategories,
    complianceScore,
    estimatedReviewTime
  };
}

// Función para seleccionar problemas relevantes
function selectRelevantIssues(content: string, issues: LegalIssue[]): LegalIssue[] {
  const lowerContent = content.toLowerCase();
  const selectedIssues: LegalIssue[] = [];
  
  // Seleccionar 3-6 problemas relevantes
  const numIssues = Math.floor(Math.random() * 4) + 3;
  
  // Filtrar problemas relevantes basados en contenido
  const relevantIssues = issues.filter(issue => {
    const issueKeywords = issue.category.toLowerCase().split(' ');
    return issueKeywords.some(keyword => lowerContent.includes(keyword)) || 
           Math.random() < 0.3; // 30% de probabilidad de incluir cualquier problema
  });
  
  // Seleccionar problemas aleatorios
  const shuffled = relevantIssues.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(numIssues, shuffled.length));
}

// Función para calcular nivel de riesgo
function calculateRiskLevel(issues: LegalIssue[]): 'low' | 'medium' | 'high' | 'critical' {
  const totalSeverity = issues.reduce((sum, issue) => sum + issue.severity, 0);
  const avgSeverity = totalSeverity / issues.length;
  
  if (avgSeverity >= 8) return 'critical';
  if (avgSeverity >= 6) return 'high';
  if (avgSeverity >= 4) return 'medium';
  return 'low';
}

// Función para calcular puntuación de cumplimiento
function calculateComplianceScore(issues: LegalIssue[], wordCount: number): number {
  const baseScore = 100;
  const severityPenalty = issues.reduce((penalty, issue) => {
    return penalty + (issue.severity * 2);
  }, 0);
  
  const wordCountBonus = Math.min(20, wordCount / 100); // Bonus por longitud del documento
  
  return Math.max(0, Math.min(100, baseScore - severityPenalty + wordCountBonus));
}

// Función para seleccionar categorías relevantes
function selectRelevantCategories(content: string, categories: string[]): string[] {
  const lowerContent = content.toLowerCase();
  const relevantCategories = categories.filter(category => {
    const categoryKeywords = category.toLowerCase().split(' ');
    return categoryKeywords.some(keyword => lowerContent.includes(keyword));
  });
  
  // Agregar algunas categorías aleatorias si no hay suficientes
  const numCategories = Math.min(4, Math.max(2, relevantCategories.length + Math.floor(Math.random() * 2)));
  const shuffled = categories.sort(() => 0.5 - Math.random());
  
  return [...new Set([...relevantCategories, ...shuffled.slice(0, numCategories - relevantCategories.length)])];
}

// Función para calcular tiempo de revisión
function calculateReviewTime(wordCount: number, numIssues: number): string {
  const baseTime = Math.ceil(wordCount / 500); // 500 palabras por minuto
  const issueTime = numIssues * 2; // 2 minutos por problema
  const totalMinutes = baseTime + issueTime;
  
  if (totalMinutes < 60) {
    return `${totalMinutes} minutos`;
  } else {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours} horas`;
  }
}
