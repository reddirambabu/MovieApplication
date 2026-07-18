import React, { useState } from 'react';

import { useParams } from 'react-router-dom';

import { FaPlay, FaPlus, FaStar } from 'react-icons/fa';

import Button from '../../components/ui/Button/Button';

import Image from '../../components/ui/Image/Image';

import MovieRow from '../../components/movie/MovieRow/MovieRow';

import CastList from '../../components/movie/CastList/CastList';

import LoadingState from '../../components/common/LoadingState/LoadingState';

import VideoPlayer from '../../components/common/VideoPlayer/VideoPlayer';

import useMovieDetails from '../../hooks/useMovieDetails';

import './MovieDetails.css';

/**
 * MovieDetails Page
 * Displays complete movie information with player, cast, and recommendations
 */
function MovieDetails() {
  const { movieId } = useParams();

  const { movie, similarMovies, loading, error } = useMovieDetails(movieId);

  const [playerOpen, setPlayerOpen] = useState(false);

  if (loading) {
    return (
      <main className="movie-details">
        <LoadingState />
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="movie-details">
        <div className="movie-details__error">Unable to load movie details</div>
      </main>
    );
  }

  return (
    <main className="movie-details">
      <section className="movie-details__hero">
        <div className="movie-details__backdrop-wrapper">
          <Image
            src={movie.backdrop}

            alt={movie.title}

            className="movie-details__backdrop"
          />

          <div className="movie-details__gradient" />
        </div>

        <div className="container movie-details__content-wrapper">
          <div className="movie-details__poster">
            <Image
              src={movie.poster}

              alt={movie.title}

              className="movie-details__poster-image"
            />
          </div>

          <div className="movie-details__info">
            <h1 className="movie-details__title">{movie.title}</h1>

            <div className="movie-details__meta">
              <span>
                <FaStar />

                {movie.rating}
              </span>

              <span>{movie.year}</span>

              <span>{movie.duration}</span>
            </div>

            <p className="movie-details__description">{movie.description}</p>

            <div className="movie-details__actions">
              <Button
                size="large"

                icon={<FaPlay />}

                onClick={() => setPlayerOpen(true)}

                title="Play movie"
              >
                Play Now
              </Button>

              <Button
                size="large"

                variant="secondary"

                icon={<FaPlus />}

                title="Add to watchlist"
              >
                Watchlist
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container movie-details__section">
        <CastList movieId={movieId} />
      </section>

      <section className="container movie-details__section">
        <MovieRow
          title="More Like This"

          movies={similarMovies}
        />
      </section>

      {/* Video Player Modal */}
      <VideoPlayer movie={movie} isOpen={playerOpen} onClose={() => setPlayerOpen(false)} />
    </main>
  );
}

export default React.memo(MovieDetails);
