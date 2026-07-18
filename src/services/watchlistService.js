/**
 * =====================================================
 * WATCHLIST SERVICE
 * =====================================================
 * Manages watchlist persistence using localStorage
 * Syncs with global app context
 *
 * FEATURES:
 * - Add/remove movies from watchlist
 * - Persist to localStorage
 * - Recover from errors gracefully
 * - Type-safe operations
 *
 * EXECUTION FLOW:
 * 1. Service methods called from components
 * 2. Operations performed on watchlist array
 * 3. Changes persisted to localStorage
 * 4. Error handling for storage quota issues
 * =====================================================
 */

import logger from '../utils/logger';

const STORAGE_KEY = 'hotstar_watchlist';

/**
 * Watchlist Service Object
 */
const watchlistService = {
  /**
   * Get watchlist from localStorage
   * @returns {array} Array of movies in watchlist
   */
  getWatchlist: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const watchlist = stored ? JSON.parse(stored) : [];
      logger.debug(`Retrieved watchlist with ${watchlist.length} items`);
      return watchlist;
    } catch (error) {
      logger.error('Error reading watchlist from localStorage:', error);
      return [];
    }
  },

  /**
   * Add movie to watchlist
   * @param {object} movie - Movie to add
   * @returns {boolean} True if added successfully
   */
  addToWatchlist: (movie) => {
    try {
      if (!movie || !movie.id) {
        logger.warn('Invalid movie object for watchlist');
        return false;
      }

      const watchlist = watchlistService.getWatchlist();

      // Check if already exists
      if (watchlist.some((m) => m.id === movie.id)) {
        logger.debug(`Movie ${movie.id} already in watchlist`);
        return false;
      }

      // Add with timestamp
      watchlist.push({
        ...movie,
        addedAt: new Date().toISOString(),
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
      logger.info(`Added movie to watchlist: ${movie.title}`);
      return true;
    } catch (error) {
      logger.error('Error adding to watchlist:', error);
      return false;
    }
  },

  /**
   * Remove movie from watchlist
   * @param {number} movieId - Movie ID to remove
   * @returns {boolean} True if removed successfully
   */
  removeFromWatchlist: (movieId) => {
    try {
      const watchlist = watchlistService.getWatchlist();
      const initialLength = watchlist.length;

      const updated = watchlist.filter((m) => m.id !== movieId);

      if (updated.length === initialLength) {
        logger.debug(`Movie ${movieId} not found in watchlist`);
        return false;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      logger.info(`Removed movie ${movieId} from watchlist`);
      return true;
    } catch (error) {
      logger.error('Error removing from watchlist:', error);
      return false;
    }
  },

  /**
   * Check if movie is in watchlist
   * @param {number} movieId - Movie ID to check
   * @returns {boolean} True if movie is in watchlist
   */
  isInWatchlist: (movieId) => {
    try {
      const watchlist = watchlistService.getWatchlist();
      return watchlist.some((m) => m.id === movieId);
    } catch (error) {
      logger.error('Error checking watchlist:', error);
      return false;
    }
  },

  /**
   * Toggle movie in watchlist
   * @param {object} movie - Movie to toggle
   * @returns {boolean} True if added, false if removed
   */
  toggleWatchlist: (movie) => {
    if (watchlistService.isInWatchlist(movie.id)) {
      return !watchlistService.removeFromWatchlist(movie.id);
    }
    return watchlistService.addToWatchlist(movie);
  },

  /**
   * Get watchlist count
   * @returns {number} Number of movies in watchlist
   */
  getWatchlistCount: () => {
    return watchlistService.getWatchlist().length;
  },

  /**
   * Clear entire watchlist
   * @returns {boolean} True if cleared successfully
   */
  clearWatchlist: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      logger.info('Watchlist cleared');
      return true;
    } catch (error) {
      logger.error('Error clearing watchlist:', error);
      return false;
    }
  },

  /**
   * Export watchlist to JSON
   * @returns {string} JSON string of watchlist
   */
  exportWatchlist: () => {
    try {
      return JSON.stringify(watchlistService.getWatchlist(), null, 2);
    } catch (error) {
      logger.error('Error exporting watchlist:', error);
      return '[]';
    }
  },

  /**
   * Import watchlist from JSON
   * @param {string} jsonString - JSON string of watchlist
   * @returns {boolean} True if imported successfully
   */
  importWatchlist: (jsonString) => {
    try {
      const watchlist = JSON.parse(jsonString);

      if (!Array.isArray(watchlist)) {
        logger.warn('Invalid watchlist format');
        return false;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
      logger.info(`Imported ${watchlist.length} movies to watchlist`);
      return true;
    } catch (error) {
      logger.error('Error importing watchlist:', error);
      return false;
    }
  },
};

export default watchlistService;
