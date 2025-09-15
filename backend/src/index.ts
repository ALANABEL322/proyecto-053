import express from 'express';
import { ParseServer } from 'parse-server';
import ParseDashboard from 'parse-dashboard';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';

// Import routes and middleware
import authRoutes from './routes/auth';
import documentRoutes from './routes/documents';
import videoCallRoutes from './routes/videoCalls';
import aiRoutes from './routes/ai';
import blockchainRoutes from './routes/blockchain';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);

// Socket.IO setup for real-time features
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Basic middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
app.use(rateLimiter);

// Parse Server configuration
const parseServer = new ParseServer({
  databaseURI: process.env.DATABASE_URI || 'mongodb://localhost:27017/legalchain-pro',
  cloud: './src/cloud/main.js',
  appId: process.env.PARSE_APP_ID || 'legalchain-pro-app-id',
  masterKey: process.env.PARSE_MASTER_KEY || 'legalchain-pro-master-key',
  serverURL: process.env.PARSE_SERVER_URL || 'http://localhost:1337/parse',
  publicServerURL: process.env.PARSE_PUBLIC_SERVER_URL || 'http://localhost:1337/parse',
  
  // File uploads
  filesAdapter: {
    module: '@parse/fs-files-adapter',
    options: {
      filesSubDirectory: 'uploads'
    }
  },
  
  // Email configuration
  emailAdapter: {
    module: '@parse/simple-mailgun-adapter',
    options: {
      fromAddress: process.env.EMAIL_FROM || 'noreply@legalchain.pro',
      domain: process.env.MAILGUN_DOMAIN,
      apiKey: process.env.MAILGUN_API_KEY,
    }
  },
  
  // Security
  allowClientClassCreation: false,
  enableAnonymousUsers: false,
  
  // Push notifications (for mobile apps)
  push: {
    android: {
      senderId: process.env.FCM_SENDER_ID,
      apiKey: process.env.FCM_API_KEY
    },
    ios: {
      pfx: process.env.IOS_PUSH_CERT,
      passphrase: process.env.IOS_PUSH_PASSPHRASE,
      production: process.env.NODE_ENV === 'production'
    }
  }
});

// Parse Dashboard configuration (only in development)
if (process.env.NODE_ENV !== 'production') {
  const dashboard = new ParseDashboard({
    apps: [
      {
        serverURL: process.env.PARSE_SERVER_URL || 'http://localhost:1337/parse',
        appId: process.env.PARSE_APP_ID || 'legalchain-pro-app-id',
        masterKey: process.env.PARSE_MASTER_KEY || 'legalchain-pro-master-key',
        appName: 'Setlem'
      }
    ],
    users: [
      {
        user: process.env.DASHBOARD_USER || 'admin',
        pass: process.env.DASHBOARD_PASS || 'admin123'
      }
    ]
  }, { allowInsecureHTTP: true });
  
  app.use('/dashboard', dashboard);
}

// Parse Server endpoint
app.use('/parse', parseServer.app);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      database: 'connected',
      parse: 'running',
      socket: 'running'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/video-calls', videoCallRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/blockchain', blockchainRoutes);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);
  
  // Join user to their personal room
  socket.on('join-user-room', (userId) => {
    socket.join(`user-${userId}`);
    console.log(`Usuario ${userId} se unió a su sala personal`);
  });
  
  // Video call events
  socket.on('join-video-call', (callId) => {
    socket.join(`call-${callId}`);
    socket.to(`call-${callId}`).emit('user-joined', socket.id);
  });
  
  socket.on('leave-video-call', (callId) => {
    socket.to(`call-${callId}`).emit('user-left', socket.id);
    socket.leave(`call-${callId}`);
  });
  
  // Document collaboration
  socket.on('join-document', (documentId) => {
    socket.join(`doc-${documentId}`);
  });
  
  socket.on('document-change', (data) => {
    socket.to(`doc-${data.documentId}`).emit('document-updated', data);
  });
  
  // Notifications
  socket.on('send-notification', (data) => {
    io.to(`user-${data.userId}`).emit('notification', data);
  });
  
  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
  });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint no encontrado',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URI || 'mongodb://localhost:27017/legalchain-pro');
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    process.exit(1);
  }
};

// Start server
const PORT = process.env.PORT || 1337;

const startServer = async () => {
  try {
    await connectDB();
    await parseServer.start();
    
    httpServer.listen(PORT, () => {
      console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
      console.log(`📊 Parse Server: http://localhost:${PORT}/parse`);
      if (process.env.NODE_ENV !== 'production') {
        console.log(`🎛️  Parse Dashboard: http://localhost:${PORT}/dashboard`);
      }
      console.log(`🔗 Socket.IO: Habilitado para tiempo real`);
    });
  } catch (error) {
    console.error('❌ Error iniciando servidor:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🔄 Cerrando servidor...');
  await mongoose.connection.close();
  httpServer.close(() => {
    console.log('✅ Servidor cerrado correctamente');
    process.exit(0);
  });
});

startServer();
