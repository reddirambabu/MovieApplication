/**
 * =====================================================
 * REQUEST CACHE HOOK
 * =====================================================
 * Manages request caching with TTL (time-to-live)
 * Prevents duplicate API calls and improves performance
 * =====================================================
 */

import { useEffect, useMemo, useRef, useState } from 'react';

import logger from '../utils/logger';

const cache = new Map();

export const useCache = (key, fetcher, ttl = 5 * 60 * 1000, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  const dependencyKey = useMemo(() => JSON.stringify(dependencies), [dependencies]);

  useEffect(() => {
    const previousController = abortControllerRef.current;

    previousController?.abort();

    const currentController = new AbortController();

    abortControllerRef.current = currentController;

    const fetchData = async () => {
      const cached = cache.get(key);

      if (cached && Date.now() < cached.expiresAt) {
        logger.debug(`Cache HIT: ${key}`);

        setData(cached.data);
        setLoading(false);
        setError(null);

        return;
      }

      logger.debug(`Cache MISS or EXPIRED: ${key}`);

      setLoading(true);
      setError(null);

      try {
        const result = await fetcher(currentController.signal);

        if (currentController.signal.aborted) {
          logger.debug(`Fetch aborted for: ${key}`);
          return;
        }

        cache.set(key, {
          data: result,
          expiresAt: Date.now() + ttl,
        });

        setData(result);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') {
          logger.debug(`Request aborted: ${key}`);
          return;
        }

        logger.error(`Cache fetch error for ${key}:`, err);

        setError(err);
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      currentController.abort();
    };
  }, [key, fetcher, ttl, dependencyKey]);

  return {
    data,
    loading,
    error,
  };
};

export const clearCache = (key) => {
  cache.delete(key);

  logger.debug(`Cache cleared: ${key}`);
};

export const clearAllCache = () => {
  cache.clear();

  logger.info('All cache cleared');
};

export const getCacheStats = () => ({
  itemsCount: cache.size,

  entries: Array.from(cache.entries()).map(([key, value]) => ({
    key,
    age: Date.now() - (value.expiresAt - 5 * 60 * 1000),
    expiresIn: Math.max(0, value.expiresAt - Date.now()),
  })),
});

export default useCache;
