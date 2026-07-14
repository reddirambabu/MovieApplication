// src/api/tmdbApi.js

import axios from 'axios';

const tmdbApi = axios.create({
  baseURL: 'https://api.themoviedb.org/3',

  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,

    language: 'en-US',
  },

  timeout: 10000,
});

tmdbApi.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {
    const message =
      error.response?.data?.status_message || 'Something went wrong while fetching data';

    return Promise.reject(new Error(message));
  }
);

export default tmdbApi;
