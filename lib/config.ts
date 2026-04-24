/**
 * Centralized Application Configuration
 *
 * CHANGE API URL HERE - This is the single source of truth for all API endpoints
 */

// Environment detection
const isDevelopment = process.env.NODE_ENV === 'development';
const isProduction = process.env.NODE_ENV === 'production';

/**
 * API Configuration
 *
 * TO CHANGE API URL:
 * 1. For production: Update NEXT_PUBLIC_API_URL in .env.local or Vercel environment variables
 * 2. For development: It will automatically use localhost:5001
 */
export const API_CONFIG = {
  // Base URL for API - defaults to production URL if not set
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'https://server-mu-flax-76.vercel.app/api/v1',

  // API Version
  VERSION: 'v1',

  // Timeout settings
  TIMEOUT: 30000, // 30 seconds
} as const;

/**
 * App Configuration
 */
export const APP_CONFIG = {
  NAME: 'MVAD',
  DESCRIPTION: 'From Idea to Completion',
  URL: 'https://mvad.com',

  // Environment
  IS_DEVELOPMENT: isDevelopment,
  IS_PRODUCTION: isProduction,
} as const;

/**
 * Analytics Configuration
 */
export const ANALYTICS_CONFIG = {
  GOOGLE_ANALYTICS_ID: process.env.NEXT_PUBLIC_GA_ID,
} as const;

/**
 * Helper function to get full API endpoint
 */
export const getApiUrl = (endpoint: string = ''): string => {
  const baseUrl = API_CONFIG.BASE_URL;
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  return cleanEndpoint ? `${baseUrl}/${cleanEndpoint}` : baseUrl;
};

/**
 * Environment-specific logging
 */
export const log = {
  info: (...args: any[]) => {
    if (isDevelopment) {
      console.log('[INFO]', ...args);
    }
  },
  error: (...args: any[]) => {
    console.error('[ERROR]', ...args);
  },
  warn: (...args: any[]) => {
    if (isDevelopment) {
      console.warn('[WARN]', ...args);
    }
  },
  debug: (...args: any[]) => {
    if (isDevelopment) {
      console.debug('[DEBUG]', ...args);
    }
  },
};

// Log API configuration on startup (only in development)
if (isDevelopment) {
  log.info('API Configuration:', {
    BASE_URL: API_CONFIG.BASE_URL,
    VERSION: API_CONFIG.VERSION,
  });
}

export default {
  API_CONFIG,
  APP_CONFIG,
  ANALYTICS_CONFIG,
  getApiUrl,
  log,
};
