import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { connectDB, isMongoConnected } from './config/db';
import { apiLimiter } from './middleware/rateLimiter';
import { errorHandler } from './middleware/errorHandler';

import authRoutes from './routes/authRoutes';
import gmailRoutes from './routes/gmailRoutes';
import aiRoutes from './routes/aiRoutes';
import activityRoutes from './routes/activityRoutes';

const app = express();

// Security & Parsing Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(
  cors({
    origin: [env.CLIENT_URL, 'http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(env.SESSION_SECRET));
app.use(apiLimiter);

// Root welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Welcome to IntelliMail AI Backend API Service',
    health: `${env.SERVER_URL}/api/health`,
    client: env.CLIENT_URL,
    documentation: 'https://github.com/yoghnar-27/IntelliMail-AI',
  });
});

// Health Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'IntelliMail AI Backend',
    timestamp: new Date().toISOString(),
    database: isMongoConnected ? 'connected' : 'fallback-mode',
    environment: env.NODE_ENV,
    features: {
      googleOAuth: Boolean(env.GOOGLE_CLIENT_ID),
      geminiAI: Boolean(env.GEMINI_API_KEY),
    },
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/gmail', gmailRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/activity', activityRoutes);

// Global Error Handler
app.use(errorHandler);

const PORT = parseInt(env.PORT, 10) || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 IntelliMail AI Backend running on port ${PORT}`);
    console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔐 Google OAuth Redirect: ${env.GOOGLE_REDIRECT_URI}`);
    console.log(`==================================================`);
  });
});
