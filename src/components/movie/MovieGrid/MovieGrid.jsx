import React from 'react';

import MovieCard from '../MovieCard/MovieCard';

import './MovieGrid.css';

function MovieGrid({ movies = [], emptyMessage = 'No movies found.' }) {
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
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
}

export default React.memo(MovieGrid);
