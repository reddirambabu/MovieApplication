/**
 * =====================================================
 * REQUEST MANAGER UTILITY
 * =====================================================
 * Manages HTTP request lifecycle with caching, retry, and deduplication
 * Prevents duplicate requests and provides response caching
 *
 * USAGE: import requestManager from '@/utils/requestManager'
 *        const response = await requestManager.fetch(url, options)
 *
 * WHY: Reduce API calls, improve performance, handle failures gracefully
 * =====================================================
 */

import { APP_CONFIG } from '../config/appConfig';
import logger from './logger';

// In-memory cache for requests
class RequestCache {
  constructor(ttl = APP_CONFIG.CACHE.TTL) {
    this.cache = new Map();
    this.ttl = ttl;
  }

  /**
   * Get cached value
   * @param {string} key - Cache key
   * @returns {*} Cached value or null
   */
  get(key) {
    const entry = this.cache.get(key);

    if (!entry) return null;

    // Check if expired
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    logger.debug(`Cache HIT: ${key}`);
    return entry.value;
  }

  /**
   * Set cache value
   * @param {string} key - Cache key
   * @param {*} value - Value to cache
   */
  set(key, value) {
    logger.debug(`Cache SET: ${key}`);
    this.cache.set(key, {
      value,
      expiresAt: Date.now() + this.ttl,
    });
  }

  /**
   * Clear all cache
   */
  clear() {
    this.cache.clear();
    logger.info('Cache cleared');
  }

  /**
   * Clear specific cache entry
   * @param {string} key - Cache key
   */
  delete(key) {
    this.cache.delete(key);
    logger.debug(`Cache DELETE: ${key}`);
  }

  /**
   * Get cache size
   * @returns {number} Number of cached items
   */
  size() {
    return this.cache.size;
  }
}

// Request deduplication
class RequestDeduplicator {
  constructor() {
    this.pendingRequests = new Map();
  }

  /**
   * Execute request with deduplication
   * @param {string} key - Request key
   * @param {function} executor - Async function that executes request
   * @returns {Promise} Request response
   */
  async execute(key, executor) {
    // Return existing request if pending
    if (this.pendingRequests.has(key)) {
      logger.debug(`Request DEDUPLICATED: ${key}`);
      return this.pendingRequests.get(key);
    }

    // Create new request
    const request = executor()
      .then((response) => {
        this.pendingRequests.delete(key);
        return response;
      })
      .catch((error) => {
        this.pendingRequests.delete(key);
        throw error;
      });

    this.pendingRequests.set(key, request);
    return request;
  }

  /**
   * Clear pending requests
   */
  clear() {
    this.pendingRequests.clear();
  }
}

// Request retry logic
class RequestRetry {
  constructor(maxAttempts = APP_CONFIG.API.RETRY_ATTEMPTS, delay = APP_CONFIG.API.RETRY_DELAY) {
    this.maxAttempts = maxAttempts;
    this.delay = delay;
  }

  /**
   * Execute request with retry
   * @param {function} executor - Async function that executes request
   * @param {boolean} isRetryable - Function to check if error is retryable
   * @returns {Promise} Request response
   */
  async execute(executor, isRetryable) {
    let lastError;

    for (let attempt = 1; attempt <= this.maxAttempts; attempt += 1) {
      try {
        logger.debug(`Request attempt ${attempt}/${this.maxAttempts}`);
        return await executor();
      } catch (error) {
        lastError = error;

        // Check if retryable
        if (!isRetryable(error)) {
          throw error;
        }

        // Don't wait after last attempt
        if (attempt < this.maxAttempts) {
          const waitTime = this.delay * 2 ** (attempt - 1); // Exponential backoff
          logger.warn(`Request failed, retrying in ${waitTime}ms...`);
          await new Promise((resolve) => setTimeout(resolve, waitTime));
        }
      }
    }

    throw lastError;
  }
}

/**
 * Main request manager
 */
class RequestManager {
  constructor() {
    this.cache = new RequestCache();
    this.deduplicator = new RequestDeduplicator();
    this.retry = new RequestRetry();
    this.controllers = new Map(); // AbortControllers
  }

  /**
   * Generate cache/dedup key from URL and options
   * @param {string} url - Request URL
   * @param {object} options - Request options
   * @returns {string} Generated key
   */
  generateKey(url, options = {}) {
    const method = options.method || 'GET';
    const params = options.params ? JSON.stringify(options.params) : '';
    return `${method}:${url}:${params}`;
  }

  /**
   * Fetch with all optimizations
   * @param {string} url - Request URL
   * @param {object} options - Fetch options
   * @returns {Promise} Response data
   */
  async fetch(url, options = {}) {
    const key = this.generateKey(url, options);
    const { skipCache = false, skipDedup = false, skipRetry = false, signal = null } = options;

    // Check cache
    if (APP_CONFIG.CACHE.ENABLED && !skipCache) {
      const cached = this.cache.get(key);
      if (cached) return cached;
    }

    // Create abort signal
    const controller = new AbortController();
    const finalSignal = signal || controller.signal;

    try {
      // Execute with deduplication and retry
      const executor = async () => {
        const response = await fetch(url, {
          ...options,
          signal: finalSignal,
        });

        if (!response.ok) {
          const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
          error.response = response;
          throw error;
        }

        return response.json();
      };

      // Apply deduplication
      const deduplicatedExecutor = skipDedup
        ? executor
        : () => this.deduplicator.execute(key, executor);

      // Apply retry logic
      const isRetryable = (error) =>
        !skipRetry && (error.code === 'ECONNABORTED' || !error.response);

      const data = skipRetry
        ? await deduplicatedExecutor()
        : await this.retry.execute(deduplicatedExecutor, isRetryable);

      // Cache response
      if (APP_CONFIG.CACHE.ENABLED && !skipCache) {
        this.cache.set(key, data);
      }

      logger.logResponse(options.method || 'GET', url, 200, data);
      return data;
    } finally {
      // Clean up
      this.controllers.delete(key);
    }
  }

  /**
   * Abort all pending requests
   */
  abortAll() {
    this.controllers.forEach((controller) => controller.abort());
    this.controllers.clear();
    this.deduplicator.clear();
    logger.info('All pending requests aborted');
  }

  /**
   * Abort specific request
   * @param {string} url - Request URL
   */
  abort(url) {
    const controller = this.controllers.get(url);
    if (controller) {
      controller.abort();
      this.controllers.delete(url);
      logger.info(`Request aborted: ${url}`);
    }
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Get cache stats
   * @returns {object} Cache statistics
   */
  getCacheStats() {
    return {
      itemsCount: this.cache.size(),
      pendingRequests: this.deduplicator.pendingRequests.size,
    };
  }
}

// Export singleton instance
export const requestManager = new RequestManager();
export default requestManager;
