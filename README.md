# 🚀 Setlem - Plataforma de Acuerdos Legales con IA y Blockchain

## 📋 Descripción del Proyecto

**Setlem** es una plataforma innovadora que revoluciona la forma de crear, validar y firmar acuerdos legales mediante la integración de tecnologías de vanguardia:

- **🤖 Inteligencia Artificial**: Análisis, corrección, traducción y redacción automática de contratos
- **🔗 Blockchain**: Registro inmutable, firmas digitales y NFTs para fases críticas
- **📹 Videoconferencias**: Validación de acuerdos en tiempo real con grabación segura
- **📄 Automatización**: Plantillas legales dinámicas y personalizables

## 🏗️ Arquitectura del Sistema

```
proyecto-053/
├── frntend/              # React + TypeScript + TailwindCSS + Vite
├── backend/              # Parse Server + Express + MongoDB
├── blockchain/           # Contratos inteligentes + NFTs (Solidity)
├── ai-services/          # Microservicios de IA (Python)
├── infrastructure/       # Docker + Nginx + Monitoring
└── docs/                # Documentación técnica
```

## 🎯 Características Principales

### 👥 Roles de Usuario

#### 🔵 Usuario Regular

- ✅ Gestión de documentos legales con IA
- ✅ Videoconferencias para validar acuerdos
- ✅ Firmas digitales seguras con blockchain
- ✅ Solicitud de asesoría legal en tiempo real

#### 🟢 Asesor Legal

- ✅ Revisión y validación de documentos
- ✅ Asesoría vía chat o videollamada
- ✅ Participación en procesos de firma
- ✅ Gestión de perfil profesional

#### 🔴 Administrador

- ✅ Gestión completa de usuarios y permisos
- ✅ Supervisión de métricas y reportes
- ✅ Configuración de plantillas legales
- ✅ Control de seguridad del sistema

### 🛠️ Stack Tecnológico

#### Frontend

- **React 18** con TypeScript
- **TailwindCSS** para estilos
- **Vite** como bundler
- **Zustand** para manejo de estado
- **Framer Motion** para animaciones
- **React Router** para navegación

#### Backend

- **Parse Server** como BaaS
- **Express.js** para API REST
- **MongoDB** como base de datos
- **Redis** para caché y rate limiting
- **Socket.IO** para tiempo real
- **JWT** para autenticación

#### Blockchain

- **Solidity** para contratos inteligentes
- **Hardhat** como framework de desarrollo
- **OpenZeppelin** para seguridad
- **Ethers.js** para interacción con blockchain
- **NFTs** para hitos legales importantes

#### AI Services

- **Python Flask** como framework
- **OpenAI GPT** para análisis de texto
- **Azure Cognitive Services** para procesamiento
- **NLTK/spaCy** para análisis de lenguaje natural
- **Transformers** para modelos personalizados

#### Infraestructura

- **Docker** y **Docker Compose** para contenedores
- **Nginx** como reverse proxy y load balancer
- **Prometheus** para métricas
- **Grafana** para visualización
- **GitHub Actions** para CI/CD

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- Python 3.11+
- Docker y Docker Compose
- MongoDB 7.0+
- Redis 7.2+

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/legalchain-pro.git
cd legalchain-pro
```

### 2. Configuración con Docker (Recomendado)

```bash
# Copiar variables de entorno
cp backend/env.example backend/.env
cp blockchain/.env.example blockchain/.env

# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f
```

### 3. Configuración Manual

#### Frontend

```bash
cd frntend
npm install
npm run dev
```

#### Backend

```bash
cd backend
npm install
cp env.example .env
# Configurar variables en .env
npm run dev
```

#### AI Services

```bash
cd ai-services
pip install -r requirements.txt
python app.py
```

#### Blockchain

```bash
cd blockchain
npm install
cp .env.example .env
# Configurar variables en .env
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```

## 🔧 URLs de Acceso

Una vez iniciado el proyecto, puedes acceder a:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:1337
- **Parse Dashboard**: http://localhost:1337/dashboard
- **AI Services**: http://localhost:3001
- **Blockchain Service**: http://localhost:3002
- **Nginx (Producción)**: http://localhost:80
- **Grafana**: http://localhost:3000
- **Prometheus**: http://localhost:9090

## 📚 Documentación de API

### Autenticación

```bash
# Registro
POST /api/auth/register
{
  "email": "usuario@email.com",
  "password": "password123",
  "name": "Nombre Usuario",
  "role": "user" // user, advisor, admin
}

# Login
POST /api/auth/login
{
  "email": "usuario@email.com",
  "password": "password123"
}
```

### Documentos

```bash
# Crear documento
POST /api/documents
Authorization: Bearer <token>
{
  "title": "Contrato de Servicios",
  "content": "Contenido del documento...",
  "type": "contract"
}

# Obtener documentos
GET /api/documents
Authorization: Bearer <token>
```

### IA Services

```bash
# Analizar documento
POST /ai/analyze
{
  "content": "Texto del documento a analizar..."
}

# Corregir texto
POST /ai/correct
{
  "content": "Texto con errores...",
  "language": "es"
}

# Traducir texto
POST /ai/translate
{
  "content": "Texto a traducir...",
  "target_language": "en"
}
```

### Blockchain

```bash
# Registrar documento
POST /blockchain/register-document
{
  "documentId": "doc123",
  "metadata": {
    "title": "Contrato",
    "author": "Usuario",
    "type": "contract"
  }
}

# Crear NFT
POST /blockchain/create-nft
{
  "documentId": "doc123",
  "milestone": "signed",
  "metadata": {
    "name": "Contrato Firmado NFT",
    "description": "NFT del hito de firma"
  }
}
```

## 🧪 Testing

### Frontend

```bash
cd frntend
npm run test
```

### Backend

```bash
cd backend
npm run test
```

### Blockchain

```bash
cd blockchain
npx hardhat test
```

### AI Services

```bash
cd ai-services
python -m pytest tests/
```

## 📊 Monitoreo

El sistema incluye monitoreo completo con:

- **Métricas de aplicación**: Prometheus + Grafana
- **Logs centralizados**: Docker logs
- **Health checks**: Endpoints `/health` en todos los servicios
- **Alertas**: Configurables en Grafana

## 🔒 Seguridad

### Características de Seguridad

- ✅ Autenticación JWT con expiración
- ✅ Rate limiting por IP
- ✅ Validación de entrada con Joi
- ✅ Headers de seguridad con Helmet
- ✅ CORS configurado
- ✅ Sanitización de datos
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Registro inmutable en blockchain

### Variables de Entorno Críticas

```bash
# Cambiar en producción
JWT_SECRET=tu-clave-super-secreta
PARSE_MASTER_KEY=tu-clave-maestra-parse
MONGODB_PASSWORD=tu-password-mongodb
ETHEREUM_PRIVATE_KEY=tu-clave-privada-ethereum
```

## 🚢 Despliegue en Producción

### Docker Compose (Recomendado)

```bash
# Configurar variables de producción
cp docker-compose.prod.yml docker-compose.yml

# Desplegar
docker-compose up -d --build

# SSL con Let's Encrypt
docker-compose exec nginx certbot --nginx -d tu-dominio.com
```

### Servicios Cloud

- **Frontend**: Vercel, Netlify
- **Backend**: AWS ECS, Google Cloud Run
- **Base de datos**: MongoDB Atlas
- **Blockchain**: Infura, Alchemy
- **AI**: OpenAI API, Azure Cognitive Services

## 👥 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

- **Documentación**: [docs/](./docs/)
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/legalchain-pro/issues)
- **Discussions**: [GitHub Discussions](https://github.com/tu-usuario/legalchain-pro/discussions)
- **Email**: soporte@legalchain.pro

## 🎉 Agradecimientos

- OpenZeppelin por los contratos seguros
- Parse Platform por el backend escalable
- OpenAI por los servicios de IA
- Toda la comunidad open source

---

**Setlem** - Revolucionando el futuro de los acuerdos legales con tecnología de vanguardia.

© 2024 Setlem. Todos los derechos reservados.
