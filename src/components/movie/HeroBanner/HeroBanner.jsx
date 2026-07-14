import React from 'react';

import { FaPlay, FaInfoCircle, FaStar } from 'react-icons/fa';

import Button from '../../ui/Button/Button';

import Image from '../../ui/Image/Image';

import './HeroBanner.css';

function HeroBanner({
  movie,

  className = '',
}) {
  if (!movie) {
    return null;
  }

  const heroClassName = ['hero-banner', className]

    .filter(Boolean)

    .join(' ');

  return (
    <section className={heroClassName}>
      <div className="hero-banner__background">
        <Image
          src={movie.backdrop}

          alt={movie.title}

          loading="eager"

          className="hero-banner__image"
        />

        <div className="hero-banner__overlay" />
      </div>

      <div className="container hero-banner__container">
        <div className="hero-banner__content">
          <h1 className="hero-banner__title">{movie.title}</h1>

          <div className="hero-banner__meta">
            {movie.rating && (
              <span className="hero-banner__rating">
                <FaStar />

                {movie.rating}
              </span>
            )}

            {movie.year && <span>{movie.year}</span>}

            {movie.duration && <span>{movie.duration}</span>}
          </div>

          <p className="hero-banner__description">{movie.description}</p>

          <div className="hero-banner__actions">
            <Button
              size="large"

              icon={<FaPlay />}
            >
              Play Now
            </Button>

            <Button
              variant="secondary"

              size="large"

              icon={<FaInfoCircle />}
            >
              More Info
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(HeroBanner);
