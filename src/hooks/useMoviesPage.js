import { useEffect, useState } from 'react';

import { discoverMovies, getMovieGenres } from '../services/movieService';

const initialFilters = {
  genre: '',

  sortBy: 'popularity.desc',
};

function useMoviesPage() {
  const [movies, setMovies] = useState([]);

  const [genres, setGenres] = useState([]);

  const [filters, setFilters] = useState(initialFilters);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);

  const [genresLoading, setGenresLoading] = useState(true);

  const [error, setError] = useState(null);

  /*
  =========================================
  LOAD MOVIE GENRES
  =========================================
  */

  useEffect(() => {
    let isMounted = true;

    const fetchGenres = async () => {
      try {
        const response = await getMovieGenres();

        if (!isMounted) {
          return;
        }

        setGenres(response?.genres || response || []);
      } catch (err) {
        console.error('Failed to load movie genres:', err);

        if (isMounted) {
          setGenres([]);
        }
      } finally {
        if (isMounted) {
          setGenresLoading(false);
        }
      }
    };

    fetchGenres();

    return () => {
      isMounted = false;
    };
  }, []);

  /*
  =========================================
  LOAD MOVIES
  =========================================
  */

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      try {
        setLoading(true);

        setError(null);

        const response = await discoverMovies({
          page,

          genre: filters.genre,

          sortBy: filters.sortBy,
        });

        if (!isMounted) {
          return;
        }

        setMovies(response?.results || []);

        setTotalPages(response?.totalPages || 0);
      } catch (err) {
        console.error('Failed to load movies:', err);

        if (isMounted) {
          setError('Unable to load movies. Please try again.');

          setMovies([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [page, filters.genre, filters.sortBy]);

  /*
  =========================================
  FILTER ACTIONS
  =========================================
  */

  const updateGenre = (genreId) => {
    setFilters((previous) => ({
      ...previous,

      genre: genreId,
    }));

    setPage(1);
  };

  const updateSort = (sortValue) => {
    setFilters((previous) => ({
      ...previous,

      sortBy: sortValue,
    }));

    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);

    setPage(1);
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
  };

  return {
    movies,

    genres,

    filters,

    page,

    totalPages,

    loading,

    genresLoading,

    error,

    updateGenre,

    updateSort,

    resetFilters,

    goToPage,
  };
}

export default useMoviesPage;
