import React, { useRef } from 'react';

import { Link } from 'react-router-dom';

import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import MovieCard from '../MovieCard/MovieCard';

import './MovieRow.css';

function MovieRow({ title, subtitle, movies = [], actionText, actionPath, onPlayClick }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;

    const amount = 600;

    rowRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,

      behavior: 'smooth',
    });
  };

  return (
    <section className="movie-row">
      <div className="movie-row__header">
        <div>
          <h2 className="movie-row__title">{title}</h2>

          {subtitle && <p className="movie-row__subtitle">{subtitle}</p>}
        </div>

        {actionText && actionPath && (
          <Link to={actionPath} className="movie-row__action">
            {actionText}
          </Link>
        )}
      </div>

      <div className="movie-row__container">
        <button
          className="movie-row__arrow movie-row__arrow--left"

          onClick={() => scroll('left')}
        >
          <FaChevronLeft />
        </button>

        <div
          className="movie-row__list"

          ref={rowRef}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}

              movie={movie}

              onPlayClick={onPlayClick}
            />
          ))}
        </div>

        <button
          className="movie-row__arrow movie-row__arrow--right"

          onClick={() => scroll('right')}
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}

export default React.memo(MovieRow);
