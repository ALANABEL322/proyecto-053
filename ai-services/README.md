# AI Services - LegalChain Pro

Microservicio de IA para análisis de documentos legales, corrección de texto, traducción y generación de contratos.

## 🚀 Características

- **Análisis de Documentos**: Detección de riesgos y problemas en documentos legales
- **Corrección de Texto**: Gramática y ortografía automática
- **Traducción**: Multiidioma con terminología legal
- **Generación de Contratos**: Creación automática de documentos legales
- **Cache Redis**: Optimización de rendimiento
- **Rate Limiting**: Control de carga del servidor
- **TypeScript**: Tipado estático para mayor robustez

## 📋 Requisitos

- Node.js 18+
- Redis (opcional)
- Docker (opcional)

## 🛠️ Instalación

### Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

### Docker

```bash
# Construir imagen
docker build -t ai-services .

# Ejecutar contenedor
docker run -p 3001:3001 ai-services
```

## 📡 Endpoints

### Health Check
```
GET /health
```

### Análisis de Documentos
```
POST /analyze
Content-Type: application/json

{
  "content": "Contenido del documento a analizar..."
}
```

### Corrección de Texto
```
POST /correct
Content-Type: application/json

{
  "content": "Texto a corregir...",
  "language": "es"
}
```

### Traducción
```
POST /translate
Content-Type: application/json

{
  "content": "Texto a traducir...",
  "targetLanguage": "en",
  "sourceLanguage": "auto"
}
```

### Generación de Contratos
```
POST /generate-contract
Content-Type: application/json

{
  "type": "service",
  "parameters": {
    "description": "Servicios de consultoría",
    "duration": "12 meses",
    "compensation": "$5000/mes",
    "parties": {
      "party1": "Empresa ABC",
      "party2": "Cliente XYZ"
    }
  }
}
```

### Servicios Disponibles
```
GET /services
```

## 🔧 Configuración

Variables de entorno:

```env
PORT=3001
NODE_ENV=development
REDIS_URL=redis://localhost:6379
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 📊 Respuestas

Todas las respuestas siguen el formato:

```json
{
  "success": true,
  "data": {
    // Datos específicos del servicio
  }
}
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Linting
npm run lint

# Formateo
npm run format
```

## 🚀 Deployment

El servicio está optimizado para deployment en contenedores con:

- Multi-stage Docker build
- Usuario no-root para seguridad
- Health checks integrados
- Graceful shutdown
- Rate limiting
- Compresión de respuestas

## 📈 Monitoreo

- Health check endpoint: `/health`
- Logs estructurados con Morgan
- Métricas de Redis (si está disponible)
- Rate limiting con express-rate-limit
