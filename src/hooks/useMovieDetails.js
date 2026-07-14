import { useEffect, useState } from 'react';

import { getMovieDetails, getSimilarMovies } from '../services/movieService';

function useMovieDetails(movieId) {
  const [movie, setMovie] = useState(null);

  const [similarMovies, setSimilarMovies] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) {
      return;
    }

    let active = true;

    async function fetchMovieDetails() {
      try {
        setLoading(true);

        setError(null);

        const movieData = await getMovieDetails(movieId);

        const similarData = await getSimilarMovies(movieId);

        if (active) {
          setMovie(movieData);

          setSimilarMovies(similarData.results || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load movie details');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchMovieDetails();

    return () => {
      active = false;
    };
  }, [movieId]);

  return {
    movie,

    similarMovies,

    loading,

    error,
  };
}

export default useMovieDetails;
