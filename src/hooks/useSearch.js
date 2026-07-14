import { useEffect, useState } from 'react';

import movieService from '../services/movieService';
import tvService from '../services/tvService';

function useSearch(query, type = 'movie') {
  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function searchContent() {
      try {
        setLoading(true);

        setError(null);

        let response;

        if (type === 'tv') {
          response = await tvService.searchTVShows(query);
        } else {
          response = await movieService.searchMovies(query);
        }

        if (isMounted) {
          setResults(response.data.results || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (query) {
      searchContent();
    }

    return () => {
      isMounted = false;
    };
  }, [query, type]);

  return {
    results: query ? results : [],
    loading: query ? loading : false,
    error: query ? error : null,
  };
}

export default useSearch;
