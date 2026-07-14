import React from 'react';

import MovieCard from '../../components/movie/MovieCard/MovieCard';

import './Watchlist.css';

function Watchlist() {
  const watchlistMovies = [];

  return (
    <main className="watchlist-page">
      <div className="container">
        <header className="watchlist-page__header">
          <h1 className="watchlist-page__title">My Watchlist</h1>

          <p className="watchlist-page__subtitle">Movies and shows you saved for later.</p>
        </header>

        {watchlistMovies.length > 0 ? (
          <section className="watchlist-page__grid">
            {watchlistMovies.map((movie) => (
              <MovieCard
                key={movie.id}

                movie={movie}
              />
            ))}
          </section>
        ) : (
          <section className="watchlist-page__empty">
            <h2>Your watchlist is empty</h2>

            <p>Add movies to watch them later.</p>
          </section>
        )}
      </div>
    </main>
  );
}

export default React.memo(Watchlist);
