/**
 * =====================================================
 * APPLICATION CONFIGURATION
 * =====================================================
 * Centralized configuration for the entire application
 * Manages API endpoints, constants, timeouts, and feature flags
 * =====================================================
 */

export const APP_CONFIG = {
  API: {
    BASE_URL: 'https://api.themoviedb.org/3',
    TIMEOUT: 10000,
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000,
    CACHE_TTL: 5 * 60 * 1000,
  },

  IMAGES: {
    BASE_URL: 'https://image.tmdb.org/t/p',
    SIZES: {
      poster: 'w500',
      backdrop: 'w1280',
      profile: 'w185',
      thumbnail: 'w342',
    },
    PLACEHOLDER: {
      poster: '/images/poster-placeholder.jpg',
      backdrop: '/images/backdrop-placeholder.jpg',
      profile: '/images/profile-placeholder.png',
    },
  },

  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGES: 500,
  },

  FEATURES: {
    ENABLE_REAL_TIME: true,
    ENABLE_WATCHLIST: true,
    ENABLE_RECOMMENDATIONS: true,
    ENABLE_TRENDING: true,
    ENABLE_SEARCH: true,
  },

  CACHE: {
    ENABLED: true,
    TTL: 5 * 60 * 1000,
    MAX_ITEMS: 100,
  },

  LOGGING: {
    ENABLED: !import.meta.env.PROD,
    LEVEL: 'info',
  },

  ERROR: {
    SHOW_STACK_TRACE: !import.meta.env.PROD,
    AUTO_RETRY: true,
    NOTIFY_USER: true,
  },
};

export const getConfig = (path, defaultValue = null) => {
  const keys = path.split('.');
  let value = APP_CONFIG;

  for (const key of keys) {
    value = value?.[key];

    if (value === undefined) {
      return defaultValue;
    }
  }

  return value;
};

export default APP_CONFIG;
