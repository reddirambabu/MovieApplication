import tmdbApi from '../api/tmdbApi';

const tvService = {
  getTrendingTVShows() {
    return tmdbApi.get('/trending/tv/week');
  },

  getPopularTVShows() {
    return tmdbApi.get('/tv/popular');
  },

  getTopRatedTVShows() {
    return tmdbApi.get('/tv/top_rated');
  },

  getAiringTodayTVShows() {
    return tmdbApi.get('/tv/airing_today');
  },

  getTVDetails(tvId) {
    return tmdbApi.get(`/tv/${tvId}`);
  },

  searchTVShows(query) {
    return tmdbApi.get('/search/tv', {
      params: {
        query,
      },
    });
  },
};

export default tvService;
