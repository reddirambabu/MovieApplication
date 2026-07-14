import { useEffect, useState } from 'react';

function useTVShows(serviceMethod) {
  const [tvShows, setTVShows] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchTVShows() {
      try {
        const response = await serviceMethod();

        if (isMounted) {
          setTVShows(response.data.results || []);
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

    fetchTVShows();

    return () => {
      isMounted = false;
    };
  }, [serviceMethod]);

  return {
    tvShows,
    loading,
    error,
  };
}

export default useTVShows;
