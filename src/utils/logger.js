/**
 * =====================================================
 * STRUCTURED LOGGING UTILITY
 * =====================================================
 * Provides centralized logging for debugging and monitoring
 * Logs are formatted consistently across the application
 *
 * USAGE: import logger from '@/utils/logger'
 *        logger.info('Message', data)
 *        logger.error('Error', error)
 *
 * WHY: Easy debugging, production monitoring, error tracking
 * =====================================================
 */

import { APP_CONFIG } from '../config/appConfig';

// Log levels

// Color coding for browser console
const COLORS = {
  DEBUG: 'color: #888; font-weight: bold;',
  INFO: 'color: #0070f3; font-weight: bold;',
  WARN: 'color: #f5a623; font-weight: bold;',
  ERROR: 'color: #d0021b; font-weight: bold;',
};

/**
 * Format timestamp for logs
 * @returns {string} Formatted timestamp
 */
const getTimestamp = () => {
  const now = new Date();
  return now.toISOString();
};

/**
 * Format log message with metadata
 * @param {string} level - Log level
 * @param {string} message - Log message
 * @param {*} data - Additional data
 * @returns {object} Formatted log object
 */
const formatLog = (level, message, data = null) => ({
  timestamp: getTimestamp(),
  level,
  message,
  data,
  userAgent: navigator.userAgent,
});

/**
 * Log to console in development
 * @param {string} level - Log level
 * @param {string} message - Log message
 * @param {*} data - Additional data
 */
const logToConsole = (level, message, data) => {
  if (!APP_CONFIG.LOGGING.ENABLED) return;

  const logEntry = formatLog(level, message, data);
  const style = COLORS[level] || '';

  // Main message
  console.log(`%c[${level}]`, style, logEntry.timestamp, message);

  // Data if provided
  if (data !== null && data !== undefined) {
    console.log('  Data:', data);
  }
};

/**
 * Logger object with methods for each log level
 */
export const logger = {
  /**
   * Debug level log
   * @param {string} message - Log message
   * @param {*} data - Additional data
   */
  debug: (message, data) => {
    logToConsole('DEBUG', message, data);
  },

  /**
   * Info level log
   * @param {string} message - Log message
   * @param {*} data - Additional data
   */
  info: (message, data) => {
    logToConsole('INFO', message, data);
  },

  /**
   * Warning level log
   * @param {string} message - Log message
   * @param {*} data - Additional data
   */
  warn: (message, data) => {
    logToConsole('WARN', message, data);
  },

  /**
   * Error level log
   * @param {string} message - Log message
   * @param {Error|*} error - Error object or data
   */
  error: (message, error) => {
    logToConsole('ERROR', message, error);

    // Log stack trace in development
    if (APP_CONFIG.LOGGING.ENABLED && error?.stack) {
      console.error('Stack Trace:', error.stack);
    }
  },

  /**
   * Log API request
   * @param {string} method - HTTP method
   * @param {string} url - Request URL
   * @param {*} data - Request data
   */
  logRequest: (method, url, data = null) => {
    if (!APP_CONFIG.LOGGING.ENABLED) return;
    logger.debug(`API Request: ${method} ${url}`, data);
  },

  /**
   * Log API response
   * @param {string} method - HTTP method
   * @param {string} url - Request URL
   * @param {number} status - Response status
   * @param {*} data - Response data
   */
  logResponse: (method, url, status, data = null) => {
    if (!APP_CONFIG.LOGGING.ENABLED) return;
    logger.debug(`API Response: ${method} ${url} [${status}]`, data);
  },

  /**
   * Log performance metric
   * @param {string} name - Metric name
   * @param {number} duration - Duration in milliseconds
   */
  logPerformance: (name, duration) => {
    if (!APP_CONFIG.LOGGING.ENABLED) return;
    logger.debug(`Performance: ${name} - ${duration}ms`);
  },

  /**
   * Log component lifecycle
   * @param {string} componentName - Component name
   * @param {string} action - Action (mount, unmount, update)
   * @param {*} data - Additional data
   */
  logComponent: (componentName, action, data = null) => {
    if (!APP_CONFIG.LOGGING.ENABLED) return;
    logger.debug(`Component: ${componentName} [${action}]`, data);
  },
};

export default logger;
