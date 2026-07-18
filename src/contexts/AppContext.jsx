/**
 * =====================================================
 * GLOBAL APPLICATION CONTEXT
 * =====================================================
 * Manages global application state:
 * - User watchlist
 * - Notifications
 * - Theme preferences
 * - User preferences
 * - Loading state
 * =====================================================
 */

import { createContext, useCallback, useEffect, useState } from 'react';

import logger from '../utils/logger';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('hotstar_watchlist');

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      logger.error('Failed to load watchlist from localStorage', error);

      return [];
    }
  });

  const [notifications, setNotifications] = useState([]);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hotstar_theme');

      return saved || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('hotstar_preferences');

      return saved
        ? JSON.parse(saved)
        : {
            language: 'en-US',
            qualityMode: 'auto',
          };
    } catch {
      return {
        language: 'en-US',
        qualityMode: 'auto',
      };
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('hotstar_watchlist', JSON.stringify(watchlist));

      logger.debug('Watchlist saved to localStorage', {
        count: watchlist.length,
      });
    } catch (error) {
      logger.error('Failed to save watchlist', error);
    }
  }, [watchlist]);

  useEffect(() => {
    try {
      localStorage.setItem('hotstar_theme', theme);

      document.documentElement.setAttribute('data-theme', theme);
    } catch (error) {
      logger.error('Failed to save theme', error);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('hotstar_preferences', JSON.stringify(preferences));
    } catch (error) {
      logger.error('Failed to save preferences', error);
    }
  }, [preferences]);

  const addToWatchlist = useCallback((movie) => {
    setWatchlist((previousWatchlist) => {
      if (previousWatchlist.some((item) => item.id === movie.id)) {
        logger.debug('Movie already in watchlist', movie.id);

        return previousWatchlist;
      }

      logger.info('Added to watchlist', {
        movieId: movie.id,
        title: movie.title,
      });

      return [
        ...previousWatchlist,
        {
          ...movie,
          addedAt: new Date().toISOString(),
        },
      ];
    });
  }, []);

  const removeFromWatchlist = useCallback((movieId) => {
    setWatchlist((previousWatchlist) => {
      logger.info('Removed from watchlist', {
        movieId,
      });

      return previousWatchlist.filter((movie) => movie.id !== movieId);
    });
  }, []);

  const isInWatchlist = useCallback(
    (movieId) => watchlist.some((movie) => movie.id === movieId),
    [watchlist]
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id);
      } else {
        addToWatchlist(movie);
      }
    },
    [isInWatchlist, removeFromWatchlist, addToWatchlist]
  );

  const clearWatchlist = useCallback(() => {
    setWatchlist([]);

    logger.info('Watchlist cleared');
  }, []);

  /**
   * Remove notification
   * Declared before addNotification because addNotification uses it.
   */
  const removeNotification = useCallback((notificationId) => {
    setNotifications((previousNotifications) =>
      previousNotifications.filter((notification) => notification.id !== notificationId)
    );
  }, []);

  const addNotification = useCallback(
    (notification) => {
      const id = Date.now();

      const newNotification = {
        id,
        type: 'info',
        duration: 3000,
        ...notification,
      };

      setNotifications((previousNotifications) => [...previousNotifications, newNotification]);

      logger.debug('Notification added', newNotification);

      if (newNotification.duration > 0) {
        setTimeout(() => {
          removeNotification(id);
        }, newNotification.duration);
      }

      return id;
    },
    [removeNotification]
  );

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const updateTheme = useCallback((newTheme) => {
    setTheme(newTheme);

    logger.debug('Theme updated', {
      theme: newTheme,
    });
  }, []);

  const updatePreferences = useCallback((newPreferences) => {
    setPreferences((previousPreferences) => ({
      ...previousPreferences,
      ...newPreferences,
    }));

    logger.debug('Preferences updated', newPreferences);
  }, []);

  const value = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    toggleWatchlist,
    clearWatchlist,
    watchlistCount: watchlist.length,

    notifications,
    addNotification,
    removeNotification,
    clearNotifications,

    theme,
    updateTheme,

    preferences,
    updatePreferences,

    isLoading,
    setIsLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
