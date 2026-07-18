import React, { useState } from 'react';

import HeroBanner from '../../components/movie/HeroBanner/HeroBanner';

import MovieRow from '../../components/movie/MovieRow/MovieRow';

import LoadingState from '../../components/common/LoadingState/LoadingState';

import VideoPlayer from '../../components/common/VideoPlayer/VideoPlayer';

import useTVShowsPage from '../../hooks/useTVShowsPage';

import './TVShows.css';

/**
 * TVShows Page
 * Displays trending, popular, and top-rated TV shows
 */
function TVShows() {
  const { trendingTVShows, popularTVShows, topRatedTVShows, loading, error } = useTVShowsPage();

  const [playerShow, setPlayerShow] = useState(null);
  const [playerOpen, setPlayerOpen] = useState(false);

  const handlePlay = (tvShow) => {
    setPlayerShow(tvShow);
    setPlayerOpen(true);
  };

  if (loading) {
    return (
      <main className="tvshows-page">
        <section className="tvshows-page__header">
          <h1 className="tvshows-page__title">TV Shows</h1>
        </section>

        <LoadingState variant="cards" count={12} />
      </main>
    );
  }

  if (error) {
    return (
      <main className="tvshows-page">
        <div className="tvshows-page__error">
          <h2>Unable to load TV shows</h2>

          <p>{error}</p>
        </div>
      </main>
    );
  }

  const featuredShow = trendingTVShows[0];

  return (
    <main className="tvshows-page">
      {/* Hero Banner */}
      {featuredShow && <HeroBanner movie={featuredShow} />}

      {/* Header */}
      <section className="tvshows-page__header">
        <h1 className="tvshows-page__title">TV Shows</h1>

        <p className="tvshows-page__description">
          Discover trending, popular and top-rated TV shows from TMDB.
        </p>
      </section>

      {/* Sections */}
      <div className="tvshows-page__sections">
        <section className="tvshows-page__section">
          <MovieRow
            title="Trending TV Shows"
            movies={trendingTVShows}
            actionText="View All"
            actionPath="/tv-shows"
            onPlayClick={handlePlay}
          />
        </section>

        <section className="tvshows-page__section">
          <MovieRow
            title="Popular TV Shows"
            movies={popularTVShows}
            actionText="View All"
            actionPath="/tv-shows"
            onPlayClick={handlePlay}
          />
        </section>

        <section className="tvshows-page__section">
          <MovieRow
            title="Top Rated TV Shows"
            movies={topRatedTVShows}
            actionText="View All"
            actionPath="/tv-shows"
            onPlayClick={handlePlay}
          />
        </section>
      </div>

      {/* Video Player Modal */}
      <VideoPlayer movie={playerShow} isOpen={playerOpen} onClose={() => setPlayerOpen(false)} />
    </main>
  );
}

export default React.memo(TVShows);
