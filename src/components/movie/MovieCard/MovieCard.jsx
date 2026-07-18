import { memo, useState } from 'react';
import { FaCheck, FaPlay, FaPlus, FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { useApp } from '../../../contexts/useApp';

import Image from '../../ui/Image/Image';

import './MovieCard.css';

function MovieCard({ movie, className = '', onPlayClick }) {
  const { toggleWatchlist, isInWatchlist, addNotification } = useApp();

  const [isAdding, setIsAdding] = useState(false);

  if (!movie) {
    return null;
  }

  const cardClassName = ['movie-card', className].filter(Boolean).join(' ');
  const inWatchlist = isInWatchlist(movie.id);

  const handlePlayClick = (event) => {
    event.preventDefault();
    event.stopPropagation();

    onPlayClick?.(movie);
  };

  const handleWatchlistClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    setIsAdding(true);

    try {
      await toggleWatchlist(movie);

      addNotification({
        type: inWatchlist ? 'info' : 'success',
        message: inWatchlist ? 'Removed from watchlist' : 'Added to watchlist!',
        duration: 2000,
      });
    } catch {
      addNotification({
        type: 'error',
        message: 'Failed to update watchlist',
        duration: 3000,
      });
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <article className={cardClassName}>
      <Link to={`/movie/${movie.id}`} className="movie-card__link">
        <div className="movie-card__image-wrapper">
          <Image src={movie.poster} alt={movie.title} className="movie-card__image image--poster" />

          <div className="movie-card__overlay">
            <button
              type="button"
              className="movie-card__play"
              onClick={handlePlayClick}
              title="Play movie"
              aria-label="Play movie"
            >
              <FaPlay />
            </button>

            <button
              type="button"
              className={`movie-card__watchlist ${
                inWatchlist ? 'movie-card__watchlist--active' : ''
              }`}
              aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
              onClick={handleWatchlistClick}
              disabled={isAdding}
              title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
            >
              {inWatchlist ? <FaCheck /> : <FaPlus />}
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

export default memo(MovieCard);
