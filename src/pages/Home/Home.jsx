import React from 'react';

import HeroBanner from '../../components/movie/HeroBanner/HeroBanner';
import MovieRow from '../../components/movie/MovieRow/MovieRow';

import LoadingState from '../../components/common/LoadingState/LoadingState';

import useHomeMovies from '../../hooks/useHomeMovies';

import './Home.css';

function Home() {
  const {
    featuredMovie,
    trendingMovies,
    popularMovies,
    upcomingMovies,
    topRatedMovies,
    loading,
    error,
  } = useHomeMovies();

  if (loading) {
    return (
      <main className="home">
        <LoadingState variant="cards" count={12} />
      </main>
    );
  }

  if (error) {
    return (
      <main className="home">
        <div className="home__error">
          <h2>Unable to load movies</h2>

          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="home">
      {featuredMovie && <HeroBanner movie={featuredMovie} />}

      <div className="home__sections">
        <MovieRow
          title="Trending Now"
          movies={trendingMovies}
          actionText="View All"
          actionPath="/movies"
        />

        <MovieRow
          title="Popular Movies"
          movies={popularMovies}
          actionText="View All"
          actionPath="/movies"
        />

        <MovieRow
          title="Upcoming Movies"
          movies={upcomingMovies}
          actionText="View All"
          actionPath="/movies"
        />

        <MovieRow
          title="Top Rated"
          movies={topRatedMovies}
          actionText="View All"
          actionPath="/movies"
        />
      </div>
    </main>
  );
}

export default React.memo(Home);
