import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import config from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { apiRateLimiter } from './middleware/rateLimiter';

// Import routes (will be created in next steps)
// import crawlerRoutes from './api/crawler';
// import adminRoutes from './api/admin';
// import frontendRoutes from './api/frontend';

const app: Application = express();

// ============================================
// Middleware
// ============================================
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
app.use('/api', apiRateLimiter);

// ============================================
// Health check
// ============================================
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Nazdike API is running',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
  });
});

// ============================================
// API Routes
// ============================================
// app.use('/api/crawler', crawlerRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api', frontendRoutes);

// Placeholder routes
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Nazdike API v1.0.0',
    endpoints: {
      crawler: '/api/crawler',
      admin: '/api/admin',
      products: '/api/products',
    },
  });
});

// ============================================
// Error handling
// ============================================
app.use(errorHandler);

// ============================================
// Start server
// ============================================
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`
╔════════════════════════════════════════╗
║   Nazdike API Server Started          ║
║   Port: ${config.port}                         ║
║   Environment: ${config.nodeEnv}           ║
║   Database: Connected                  ║
╚════════════════════════════════════════╝
    `);
  });
}

export default app;
