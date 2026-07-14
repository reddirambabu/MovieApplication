export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const TMDB_IMAGE_SIZES = {
  poster: 'w500',

  backdrop: 'w1280',

  profile: 'w185',
};

export const TMDB_ENDPOINTS = {
  /*
  =========================================
  MOVIE LISTS
  =========================================
  */

  trendingMovies: '/trending/movie/week',

  popularMovies: '/movie/popular',

  upcomingMovies: '/movie/upcoming',

  topRatedMovies: '/movie/top_rated',

  /*
  =========================================
  MOVIE DISCOVERY
  =========================================
  */

  discoverMovies: '/discover/movie',

  /*
  =========================================
  GENRES
  =========================================
  */

  movieGenres: '/genre/movie/list',

  /*
  =========================================
  DETAILS
  =========================================
  */

  movieDetails: (movieId) => `/movie/${movieId}`,

  similarMovies: (movieId) => `/movie/${movieId}/similar`,

  movieCredits: (movieId) => `/movie/${movieId}/credits`,

  /*
  =========================================
  SEARCH
  =========================================
  */

  searchMovies: '/search/movie',
};
