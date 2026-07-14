import React from 'react';

import { FaPlay, FaStar, FaPlus } from 'react-icons/fa';

import { Link } from 'react-router-dom';

import Image from '../../ui/Image/Image';

import './MovieCard.css';

function MovieCard({
  movie,

  className = '',
}) {
  if (!movie) {
    return null;
  }

  const cardClassName = ['movie-card', className].filter(Boolean).join(' ');

  const handleButtonClick = (event) => {
    event.preventDefault();

    event.stopPropagation();
  };

  return (
    <article className={cardClassName}>
      <Link to={`/movie/${movie.id}`} className="movie-card__link">
        <div className="movie-card__image-wrapper">
          <Image src={movie.poster} alt={movie.title} className="movie-card__image image--poster" />

          <div className="movie-card__overlay">
            <button
              className="movie-card__play"
              type="button"
              aria-label="Play movie"
              onClick={handleButtonClick}
            >
              <FaPlay />
            </button>

            <button
              className="movie-card__watchlist"
              type="button"
              aria-label="Add to watchlist"
              onClick={handleButtonClick}
            >
              <FaPlus />
            </button>
          </div>

          {movie.rating > 0 && (
            <span className="movie-card__rating">
              <FaStar />

              {movie.rating}
            </span>
          )}
        </div>

        <div className="movie-card__content">
          <h3 className="movie-card__title">{movie.title}</h3>

          {movie.year && <span className="movie-card__year">{movie.year}</span>}
        </div>
      </Link>
    </article>
  );
}

export default React.memo(MovieCard);
