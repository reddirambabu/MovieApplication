import { useEffect, useState } from 'react';

import tvService from '../services/tvService';

/**
 * useTVShowsPage Hook
 * Fetches TV shows data for the TV shows page
 */
function useTVShowsPage() {
  const [tvShows, setTVShows] = useState([]);
  const [trendingTVShows, setTrendingTVShows] = useState([]);
  const [popularTVShows, setPopularTVShows] = useState([]);
  const [topRatedTVShows, setTopRatedTVShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadTVShows() {
      try {
        const [trendingResponse, popularResponse, topRatedResponse] = await Promise.all([
          tvService.getTrendingTVShows(),
          tvService.getPopularTVShows(),
          tvService.getTopRatedTVShows(),
        ]);

        if (ignore) {
          return;
        }

        const allTVShows = [
          ...(trendingResponse.data?.results || []),
          ...(popularResponse.data?.results || []),
          ...(topRatedResponse.data?.results || []),
        ];

        setTVShows(allTVShows);
        setTrendingTVShows(trendingResponse.data?.results || []);
        setPopularTVShows(popularResponse.data?.results || []);
        setTopRatedTVShows(topRatedResponse.data?.results || []);
        setError('');
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Failed to load TV shows');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadTVShows();

    return () => {
      ignore = true;
    };
  }, []);

  return {
    tvShows,
    trendingTVShows,
    popularTVShows,
    topRatedTVShows,
    loading,
    error,
  };
}

export default useTVShowsPage;
