import React from 'react';

import MovieCard from '../MovieCard/MovieCard';

import './MovieGrid.css';

/**
 * MovieGrid Component
 * Displays movies in a responsive grid
 */
function MovieGrid({ movies = [], emptyMessage = 'No movies found.', onPlayClick }) {
  if (!movies.length) {
    return (
      <div className="movie-grid__empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onPlayClick={onPlayClick} />
      ))}
    </section>
  );
}

export default React.memo(MovieGrid);
