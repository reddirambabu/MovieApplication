import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

import { useApp } from '../../contexts/useApp';
import MovieCard from '../../components/movie/MovieCard/MovieCard';
import Button from '../../components/ui/Button/Button';

import './Watchlist.css';

/**
 * Watchlist Page
 * Displays all movies/shows added to watchlist
 */
function Watchlist() {
  const { watchlist } = useApp();

  return (
    <main className="watchlist-page">
      <div className="container">
        <header className="watchlist-page__header">
          <h1 className="watchlist-page__title">My Watchlist</h1>

          <p className="watchlist-page__subtitle">
            {watchlist.length > 0
              ? `${watchlist.length} movie${watchlist.length === 1 ? '' : 's'} saved for later`
              : 'Movies and shows you saved for later.'}
          </p>
        </header>

        {watchlist.length > 0 ? (
          <section className="watchlist-page__grid">
            {watchlist.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </section>
        ) : (
          <section className="watchlist-page__empty">
            <div className="watchlist-page__empty-content">
              <h2>Your watchlist is empty</h2>

              <p>Add movies and shows to watch them later.</p>

              <Link to="/movies">
                <Button icon={<FaArrowRight />}>Explore Movies</Button>
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default React.memo(Watchlist);
