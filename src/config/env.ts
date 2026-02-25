import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  
  primarySiteId: parseInt(process.env.PRIMARY_SITE_ID || '1', 10),
  
  apiKeyCrawler: process.env.API_KEY_CRAWLER || '',
  
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  },
  
  scheduledJobs: {
    enabled: process.env.ENABLE_SCHEDULED_JOBS === 'true',
    priceHistoryRetentionDays: parseInt(process.env.PRICE_HISTORY_RETENTION_DAYS || '7', 10),
  },
};

export default config;
