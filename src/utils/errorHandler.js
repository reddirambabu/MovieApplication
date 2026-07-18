/**
 * =====================================================
 * ERROR HANDLING UTILITY
 * =====================================================
 * Standardizes error handling across the application
 * Provides error classification, formatting, and recovery strategies
 *
 * USAGE: import { errorHandler } from '@/utils/errorHandler'
 *        errorHandler.handle(error)
 *        errorHandler.getErrorMessage(error)
 *
 * WHY: Consistent error response, user-friendly messages, debugging
 * =====================================================
 */

import logger from './logger';

// Error types
export const ERROR_TYPES = {
  NETWORK: 'NETWORK_ERROR',
  API: 'API_ERROR',
  VALIDATION: 'VALIDATION_ERROR',
  AUTH: 'AUTH_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  SERVER: 'SERVER_ERROR',
  TIMEOUT: 'TIMEOUT_ERROR',
  UNKNOWN: 'UNKNOWN_ERROR',
};

/**
 * Classify error type based on error object
 * @param {Error} error - Error object
 * @returns {string} Error type
 */
export const classifyError = (error) => {
  // Network errors
  if (!error.response) {
    if (error.code === 'ECONNABORTED') return ERROR_TYPES.TIMEOUT;
    return ERROR_TYPES.NETWORK;
  }

  const status = error.response?.status;

  // Status-based classification
  if (status === 401 || status === 403) return ERROR_TYPES.AUTH;
  if (status === 404) return ERROR_TYPES.NOT_FOUND;
  if (status === 400) return ERROR_TYPES.VALIDATION;
  if (status >= 500) return ERROR_TYPES.SERVER;

  return ERROR_TYPES.API;
};

/**
 * Get user-friendly error message
 * @param {Error} error - Error object
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  const type = classifyError(error);

  const messages = {
    [ERROR_TYPES.NETWORK]: 'Network connection failed. Please check your internet connection.',
    [ERROR_TYPES.API]:
      error.response?.data?.status_message || 'Failed to fetch data. Please try again.',
    [ERROR_TYPES.VALIDATION]: 'Invalid request. Please check your input.',
    [ERROR_TYPES.AUTH]: 'Authentication failed. Please log in again.',
    [ERROR_TYPES.NOT_FOUND]: 'The requested content was not found.',
    [ERROR_TYPES.SERVER]: 'Server error. Please try again later.',
    [ERROR_TYPES.TIMEOUT]: 'Request timed out. Please check your connection and try again.',
    [ERROR_TYPES.UNKNOWN]: 'An unexpected error occurred. Please try again.',
  };

  return messages[type] || messages[ERROR_TYPES.UNKNOWN];
};

/**
 * Get detailed error information for debugging
 * @param {Error} error - Error object
 * @returns {object} Detailed error information
 */
export const getErrorDetails = (error) => ({
  type: classifyError(error),
  message: getErrorMessage(error),
  status: error.response?.status,
  statusText: error.response?.statusText,
  data: error.response?.data,
  url: error.config?.url,
  method: error.config?.method,
  timestamp: new Date().toISOString(),
  originalError: error,
});

/**
 * Handle error with logging and user notification
 * @param {Error} error - Error object
 * @param {string} context - Where error occurred
 * @param {function} notifier - Function to notify user
 */
export const errorHandler = {
  /**
   * Handle error completely
   * @param {Error} error - Error object
   * @param {string} context - Error context
   * @param {function} notifier - Notification callback
   * @returns {object} Error details
   */
  handle: (error, context = 'Unknown', notifier = null) => {
    const errorDetails = getErrorDetails(error);

    // Log error
    logger.error(`Error in ${context}:`, errorDetails);

    // Notify user if callback provided
    if (notifier) {
      notifier({
        type: 'error',
        message: getErrorMessage(error),
        context,
      });
    }

    return errorDetails;
  },

  /**
   * Create structured error response
   * @param {Error} error - Error object
   * @returns {object} Error response
   */
  createErrorResponse: (error) => ({
    success: false,
    error: {
      type: classifyError(error),
      message: getErrorMessage(error),
      details: getErrorDetails(error),
    },
    data: null,
  }),

  /**
   * Check if error is retryable
   * @param {Error} error - Error object
   * @returns {boolean} True if error is retryable
   */
  isRetryable: (error) => {
    const type = classifyError(error);
    const retryableTypes = [ERROR_TYPES.NETWORK, ERROR_TYPES.TIMEOUT, ERROR_TYPES.SERVER];
    return retryableTypes.includes(type);
  },

  /**
   * Get error message
   * @param {Error} error - Error object
   * @returns {string} Error message
   */
  getErrorMessage,

  /**
   * Get error type
   * @param {Error} error - Error object
   * @returns {string} Error type
   */
  getErrorType: (error) => classifyError(error),
};

export default errorHandler;
