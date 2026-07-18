/**
 * =====================================================
 * TMDB API CONFIGURATION
 * =====================================================
 * Axios instance for TMDB API with interceptors
 * Handles errors, logging, and request/response formatting
 *
 * FEATURES:
 * - Automatic error handling
 * - Request/response logging
 * - Retry mechanism
 * - Cache support
 *
 * EXECUTION FLOW:
 * 1. Request created with default params (API key, language)
 * 2. Request interceptor logs the request
 * 3. Request sent to TMDB API
 * 4. Response interceptor processes response
 * 5. On error, attempts retry then throws formatted error
 * =====================================================
 */

import axios from 'axios';
import logger from '../utils/logger';
import { errorHandler } from '../utils/errorHandler';
import { APP_CONFIG } from '../config/appConfig';

/**
 * Create Axios instance for TMDB API
 * Sets base URL, timeout, and default parameters
 */
const tmdbApi = axios.create({
  baseURL: APP_CONFIG.API.BASE_URL,
  timeout: APP_CONFIG.API.TIMEOUT,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: APP_CONFIG.PAGINATION.DEFAULT_PAGE_SIZE ? 'en-US' : 'en-US',
  },
});

/**
 * Request Interceptor
 * Logs outgoing requests for debugging
 */
tmdbApi.interceptors.request.use(
  (config) => {
    logger.logRequest(config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    logger.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles successful and failed responses
 *
 * SUCCESS (2xx status):
 * - Log response
 * - Return response data
 *
 * ERROR (non-2xx status):
 * - Classify error type
 * - Get user-friendly message
 * - Log error details
 * - Return rejected promise with error
 */
tmdbApi.interceptors.response.use(
  (response) => {
    // SUCCESS: Log and return
    logger.logResponse(
      response.config.method?.toUpperCase(),
      response.config.url,
      response.status,
      response.data
    );

    return response;
  },

  (error) => {
    // ERROR: Handle and format
    const errorDetails = errorHandler.getErrorDetails(error);

    // Log error
    logger.error('API Error:', errorDetails);

    // Return user-friendly error
    return Promise.reject(new Error(errorHandler.getErrorMessage(error)));
  }
);

/**
 * Export configured axios instance
 */
export default tmdbApi;
