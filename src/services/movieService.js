/**
 * =====================================================
 * MOVIE SERVICE
 * =====================================================
 * Handles all movie-related API calls to TMDB
 *
 * FEATURES:
 * - Formatting and normalizing API responses
 * - Error handling and logging
 * - Image URL generation with fallbacks
 * - JSDoc type definitions
 *
 * EXECUTION FLOW:
 * 1. Service method called from component/hook
 * 2. Prepares params and endpoint
 * 3. Makes API call via tmdbApi
 * 4. Formats response data
 * 5. Handles errors gracefully
 * 6. Returns structured response
 * =====================================================
 */

import tmdbApi from '../api/tmdbApi';
import logger from '../utils/logger';
import { TMDB_ENDPOINTS, TMDB_IMAGE_BASE_URL, TMDB_IMAGE_SIZES } from '../constants/apiConstants';

/*
=========================================
IMAGE HELPERS
=========================================
*/

/**
 * Generate full image URL with fallback to placeholder
 * @param {string|null} path - Image path from TMDB API
 * @param {string} size - Image size (poster, backdrop, profile, etc.)
 * @returns {string} Full image URL or placeholder
 */
const getImageUrl = (path, size = TMDB_IMAGE_SIZES.poster) => {
  if (!path) {
    logger.debug(`Missing image path, using placeholder for size: ${size}`);
    return `/images/poster-placeholder.jpg`;
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

/*
=========================================
MOVIE FORMATTER
=========================================
*/

/**
 * Format raw movie data from TMDB API into app-compatible format
 * Handles both movie and TV show data structures
 *
 * @param {object} movie - Raw movie data from TMDB
 * @returns {object} Formatted movie object with consistent structure
 *
 * WHAT THIS DOES:
 * - Normalizes field names (movie.title vs tv.name)
 * - Generates image URLs with correct sizes
 * - Extracts year from date strings
 * - Sets defaults for missing values
 * - Ensures consistent data structure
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

/**
 * Base function for all paginated movie requests
 * Handles common pagination logic and response formatting
 *
 * @param {string} endpoint - API endpoint
 * @param {object} params - Query parameters
 * @returns {Promise<object>} Paginated results with metadata
 *
 * RETURNS:
 * {
 *   page: number,
 *   totalPages: number,
 *   totalResults: number,
 *   results: array of formatted movies
 * }
 */
const getMovies = async (endpoint, params = {}) => {
  try {
    logger.debug(`Fetching movies from: ${endpoint}`, params);

    const response = await tmdbApi.get(endpoint, { params });

    return {
      page: response.data.page,
      totalPages: response.data.total_pages,
      totalResults: response.data.total_results,
      results: (response.data.results || []).map(formatMovie),
    };
  } catch (error) {
    logger.error(`Error fetching movies from ${endpoint}:`, error);
    throw error;
  }
};

/*
=========================================
TRENDING
=========================================
*/

/**
 * Get trending movies for the week
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Trending movies with pagination
 */
export const getTrendingMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.trendingMovies, { page });
};

/*
=========================================
POPULAR
=========================================
*/

/**
 * Get most popular movies
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Popular movies with pagination
 */
export const getPopularMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.popularMovies, { page });
};

/*
=========================================
UPCOMING
=========================================
*/

/**
 * Get upcoming movies
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Upcoming movies with pagination
 */
export const getUpcomingMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.upcomingMovies, { page });
};

/*
=========================================
TOP RATED
=========================================
*/

/**
 * Get top-rated movies
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Top-rated movies with pagination
 */
export const getTopRatedMovies = (page = 1) => {
  return getMovies(TMDB_ENDPOINTS.topRatedMovies, { page });
};

/*
=========================================
DISCOVER MOVIES
=========================================

Used by Movies page with filtering options.

Supports:
- Pagination
- Genre filtering
- Sorting (popularity, rating, revenue, etc.)
*/

/**
 * Discover movies with filters and sorting
 * @param {object} options - Filter and sort options
 * @param {number} options.page - Page number
 * @param {string} options.sortBy - Sort by field (e.g., 'popularity.desc')
 * @param {string|number} options.genre - Genre ID to filter
 * @returns {Promise<object>} Filtered movies with pagination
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

/**
 * Get all available movie genres
 * @returns {Promise<object>} List of genres
 */
export const getMovieGenres = async () => {
  try {
    logger.debug('Fetching movie genres');
    const response = await tmdbApi.get(TMDB_ENDPOINTS.movieGenres);
    return response.data;
  } catch (error) {
    logger.error('Error fetching genres:', error);
    throw error;
  }
};

/*
=========================================
SEARCH
=========================================
*/

/**
 * Search for movies by query
 * @param {string} query - Search query
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Search results with pagination
 */
export const searchMovies = async (query, page = 1) => {
  if (!query || !query.trim()) {
    logger.debug('Empty search query, returning empty results');
    return {
      page: 1,
      totalPages: 0,
      totalResults: 0,
      results: [],
    };
  }

  logger.debug(`Searching for movies: "${query}"`, { page });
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

/**
 * Get detailed information about a movie
 * Includes runtime, budget, revenue, genres, etc.
 *
 * @param {number} movieId - TMDB movie ID
 * @returns {Promise<object>} Complete movie details
 */
export const getMovieDetails = async (movieId) => {
  try {
    logger.debug(`Fetching movie details for ID: ${movieId}`);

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
      duration: movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : 'N/A',
      genres: movie.genres || [],
      language: movie.original_language,
      budget: movie.budget,
      revenue: movie.revenue,
      status: movie.status,
      tagline: movie.tagline,
      homepage: movie.homepage,
    };
  } catch (error) {
    logger.error(`Error fetching movie details for ID ${movieId}:`, error);
    throw error;
  }
};

/*
=========================================
SIMILAR MOVIES
=========================================
*/

/**
 * Get movies similar to given movie
 * @param {number} movieId - Reference movie ID
 * @param {number} page - Page number for pagination
 * @returns {Promise<object>} Similar movies with pagination
 */
export const getSimilarMovies = (movieId, page = 1) => {
  logger.debug(`Fetching similar movies for ID: ${movieId}`);
  return getMovies(TMDB_ENDPOINTS.similarMovies(movieId), { page });
};

/*
=========================================
MOVIE CREDITS
=========================================
*/

/**
 * Get cast and crew information for a movie
 * @param {number} movieId - TMDB movie ID
 * @returns {Promise<object>} Cast and crew information
 */
export const getMovieCredits = async (movieId) => {
  try {
    logger.debug(`Fetching credits for movie ID: ${movieId}`);
    const response = await tmdbApi.get(TMDB_ENDPOINTS.movieCredits(movieId));
    return response.data;
  } catch (error) {
    logger.error(`Error fetching credits for movie ID ${movieId}:`, error);
    throw error;
  }
};

/*
=========================================
DEFAULT EXPORT
=========================================
*/

const movieService = {
  getTrendingMovies,
  getPopularMovies,
  getUpcomingMovies,
  getTopRatedMovies,
  discoverMovies,
  getMovieGenres,
  searchMovies,
  getMovieDetails,
  getSimilarMovies,
  getMovieCredits,
};

export default movieService;
