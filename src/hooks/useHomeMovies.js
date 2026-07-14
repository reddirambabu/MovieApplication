// src/hooks/useHomeMovies.js

import { useEffect, useState } from 'react';

import {
  getTrendingMovies,
  getPopularMovies,
  getUpcomingMovies,
  getTopRatedMovies,
} from '../services/movieService';

function useHomeMovies() {
  const [featuredMovie, setFeaturedMovie] = useState(null);

  const [trendingMovies, setTrendingMovies] = useState([]);

  const [popularMovies, setPopularMovies] = useState([]);

  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const [topRatedMovies, setTopRatedMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadHomeMovies() {
      try {
        const [trendingResponse, popularResponse, upcomingResponse, topRatedResponse] =
          await Promise.all([
            getTrendingMovies(),
            getPopularMovies(),
            getUpcomingMovies(),
            getTopRatedMovies(),
          ]);

        if (ignore) {
          return;
        }

        setTrendingMovies(trendingResponse.results);

        setPopularMovies(popularResponse.results);

        setUpcomingMovies(upcomingResponse.results);

        setTopRatedMovies(topRatedResponse.results);

        setFeaturedMovie(trendingResponse.results[0] ?? null);

        setError('');
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Failed to load movies.');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadHomeMovies();

    return () => {
      ignore = true;
    };
  }, []);

  return {
    featuredMovie,
    trendingMovies,
    popularMovies,
    upcomingMovies,
    topRatedMovies,
    loading,
    error,
  };
}

export default useHomeMovies;
