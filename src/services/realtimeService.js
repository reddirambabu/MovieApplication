/**
 * =====================================================
 * REAL-TIME SERVICE
 * =====================================================
 * Manages real-time updates via WebSocket
 * Infrastructure for live movie updates, notifications, etc.
 *
 * FEATURES:
 * - WebSocket connection management
 * - Event listeners
 * - Auto-reconnect on disconnect
 * - Message queuing during offline
 *
 * FUTURE CAPABILITIES:
 * - Live trending movies updates
 * - Real-time watch progress sync
 * - Live chat/comments
 * - Notification system
 * =====================================================
 */

import logger from '../utils/logger';

/**
 * Real-Time Service Class
 */
class RealtimeService {
  constructor() {
    this.websocket = null;
    this.url = null;
    this.listeners = new Map();
    this.messageQueue = [];
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 3000;
  }

  /**
   * Connect to WebSocket server
   * @param {string} url - WebSocket URL
   * @returns {Promise<void>}
   */
  async connect(url) {
    if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
      logger.warn('Already connected to WebSocket');
      return;
    }

    this.url = url;

    return new Promise((resolve, reject) => {
      try {
        this.websocket = new WebSocket(url);

        this.websocket.onopen = () => {
          logger.info('WebSocket connected');
          this.isConnected = true;
          this.reconnectAttempts = 0;

          // Flush message queue
          this.flushMessageQueue();

          resolve();
        };

        this.websocket.onmessage = (event) => {
          this.handleMessage(JSON.parse(event.data));
        };

        this.websocket.onerror = (error) => {
          logger.error('WebSocket error:', error);
          this.isConnected = false;
          reject(error);
        };

        this.websocket.onclose = () => {
          logger.info('WebSocket disconnected');
          this.isConnected = false;
          this.attemptReconnect();
        };
      } catch (error) {
        logger.error('Error creating WebSocket:', error);
        reject(error);
      }
    });
  }

  /**
   * Handle incoming message
   * @param {object} message - Parsed message
   */
  handleMessage(message) {
    const { type, data, id } = message;

    if (!type) {
      logger.warn('Invalid message format: missing type');
      return;
    }

    logger.debug(`WebSocket message received: ${type}`, data);

    // Emit event to all listeners
    const listeners = this.listeners.get(type) || [];
    listeners.forEach((callback) => {
      try {
        callback(data, id);
      } catch (error) {
        logger.error(`Error in WebSocket listener for ${type}:`, error);
      }
    });
  }

  /**
   * Send message via WebSocket
   * @param {string} type - Message type
   * @param {object} data - Message data
   */
  send(type, data = {}) {
    const message = {
      type,
      data,
      timestamp: new Date().toISOString(),
    };

    if (!this.isConnected) {
      logger.debug('WebSocket not connected, queueing message');
      this.messageQueue.push(message);
      return;
    }

    try {
      this.websocket.send(JSON.stringify(message));
      logger.debug(`WebSocket message sent: ${type}`);
    } catch (error) {
      logger.error('Error sending WebSocket message:', error);
      this.messageQueue.push(message);
    }
  }

  /**
   * Subscribe to WebSocket events
   * @param {string} type - Event type
   * @param {function} callback - Callback function
   * @returns {function} Unsubscribe function
   */
  on(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }

    this.listeners.get(type).push(callback);
    logger.debug(`Subscribed to event: ${type}`);

    // Return unsubscribe function
    return () => this.off(type, callback);
  }

  /**
   * Unsubscribe from WebSocket events
   * @param {string} type - Event type
   * @param {function} callback - Callback function
   */
  off(type, callback) {
    if (!this.listeners.has(type)) return;

    const callbacks = this.listeners.get(type);
    const index = callbacks.indexOf(callback);

    if (index > -1) {
      callbacks.splice(index, 1);
      logger.debug(`Unsubscribed from event: ${type}`);
    }
  }

  /**
   * Flush queued messages
   */
  flushMessageQueue() {
    while (this.messageQueue.length > 0 && this.isConnected) {
      const message = this.messageQueue.shift();
      this.websocket.send(JSON.stringify(message));
    }
  }

  /**
   * Attempt to reconnect
   */
  attemptReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      logger.error('Max reconnect attempts reached');
      return;
    }

    this.reconnectAttempts += 1;
    const delay = this.reconnectDelay * this.reconnectAttempts;

    logger.info(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`);

    setTimeout(() => {
      if (!this.isConnected && this.url) {
        this.connect(this.url).catch((error) => {
          logger.error('Reconnection failed:', error);
        });
      }
    }, delay);
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect() {
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }

    this.isConnected = false;
    this.listeners.clear();
    this.messageQueue = [];

    logger.info('WebSocket disconnected');
  }

  /**
   * Check connection status
   * @returns {boolean} True if connected
   */
  isReady() {
    return this.isConnected && this.websocket?.readyState === WebSocket.OPEN;
  }

  /**
   * Get connection stats
   * @returns {object} Connection statistics
   */
  getStats() {
    return {
      isConnected: this.isConnected,
      isReady: this.isReady(),
      url: this.url,
      reconnectAttempts: this.reconnectAttempts,
      queuedMessages: this.messageQueue.length,
      activeListeners: this.listeners.size,
    };
  }
}

// Export singleton instance
export const realtimeService = new RealtimeService();

export default realtimeService;
