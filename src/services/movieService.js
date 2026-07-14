// src/services/movieService.js

import tmdbApi from '../api/tmdbApi';

import { TMDB_ENDPOINTS, TMDB_IMAGE_BASE_URL, TMDB_IMAGE_SIZES } from '../constants/apiConstants';

/*
=========================================
IMAGE HELPERS
=========================================
*/

const getImageUrl = (path, size = TMDB_IMAGE_SIZES.poster) => {
  if (!path) {
    return '/images/poster-placeholder.jpg';
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

/*
=========================================
MOVIE FORMATTER
=========================================
*/

const formatMovie = (movie) => ({
  id: movie.id,

  title: movie.title || movie.name || 'Untitled',

  originalTitle: movie.original_title || movie.original_name || '',

  poster: getImageUrl(movie.poster_path, TMDB_IMAGE_SIZES.poster),

  backdrop: getImageUrl(movie.backdrop_path, TMDB_IMAGE_SIZES.backdrop),

  description: movie.overview || '',

  rating: Number((movie.vote_average || 0).toFixed(1)),

  votes: movie.vote_count || 0,

  popularity: movie.popularity || 0,

  language: movie.original_language || '',

  adult: movie.adult || false,

  genreIds: movie.genre_ids || [],

  releaseDate: movie.release_date || movie.first_air_date || '',

  year: movie.release_date?.substring(0, 4) || movie.first_air_date?.substring(0, 4) || '',

  posterPath: movie.poster_path,

  backdropPath: movie.backdrop_path,
});

/*
=========================================
COMMON PAGINATED REQUEST
=========================================
*/

const getMovies = async (endpoint, params = {}) => {
  const response = await tmdbApi.get(endpoint, {
    params,
  });

  return {
    page: response.data.page,

    totalPages: response.data.total_pages,

    totalResults: response.data.total_results,

    results: (response.data.results || []).map(formatMovie),
  };
};

/*
=========================================
TRENDING
=========================================
*/

export const getTrendingMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.trendingMovies, {
    page,
  });
};

/*
=========================================
POPULAR
=========================================
*/

export const getPopularMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.popularMovies, {
    page,
  });
};

/*
=========================================
UPCOMING
=========================================
*/

export const getUpcomingMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.upcomingMovies, {
    page,
  });
};

/*
=========================================
TOP RATED
=========================================
*/

export const getTopRatedMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.topRatedMovies, {
    page,
  });
};

/*
=========================================
DISCOVER MOVIES
=========================================

Used by Movies page.

Supports:
- pagination
- genre filtering
- sorting
*/

export const discoverMovies = ({ page = 1, sortBy = 'popularity.desc', genre = '' } = {}) => {
  const params = {
    page,
    sort_by: sortBy,
    include_adult: false,
    include_video: false,
  };

  if (genre) {
    params.with_genres = genre;
  }

  return getMovies(TMDB_ENDPOINTS.discoverMovies, params);
};

/*
=========================================
MOVIE GENRES
=========================================
*/

export const getMovieGenres = async () => {
  const response = await tmdbApi.get(TMDB_ENDPOINTS.movieGenres);

  return response.data;
};

/*
=========================================
SEARCH
=========================================
*/

export const searchMovies = async (query, page = 1) => {
  if (!query.trim()) {
    return {
      page: 1,
      totalPages: 0,
      totalResults: 0,
      results: [],
    };
  }

  return getMovies(TMDB_ENDPOINTS.searchMovies, {
    query,
    page,
    include_adult: false,
  });
};

/*
=========================================
MOVIE DETAILS
=========================================
*/

export const getMovieDetails = async (movieId) => {
  const response = await tmdbApi.get(TMDB_ENDPOINTS.movieDetails(movieId));

  const movie = response.data;

  return {
    id: movie.id,

    title: movie.title,

    originalTitle: movie.original_title,

    description: movie.overview,

    poster: getImageUrl(movie.poster_path, TMDB_IMAGE_SIZES.poster),

    backdrop: getImageUrl(movie.backdrop_path, TMDB_IMAGE_SIZES.backdrop),

    rating: Number((movie.vote_average || 0).toFixed(1)),

    votes: movie.vote_count,

    popularity: movie.popularity,

    releaseDate: movie.release_date,

    year: movie.release_date?.substring(0, 4) || '',

    runtime: movie.runtime,

    duration: movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : '',

    genres: movie.genres || [],

    language: movie.original_language,

    budget: movie.budget,

    revenue: movie.revenue,

    status: movie.status,

    tagline: movie.tagline,

    homepage: movie.homepage,
  };
};

/*
=========================================
SIMILAR MOVIES
=========================================
*/

export const getSimilarMovies = (movieId, page = 1) => {
  return getMovies(TMDB_ENDPOINTS.similarMovies(movieId), {
    page,
  });
};

/*
=========================================
MOVIE CREDITS
=========================================
*/

export const getMovieCredits = async (movieId) => {
  const response = await tmdbApi.get(TMDB_ENDPOINTS.movieCredits(movieId));

  return response.data;
};
