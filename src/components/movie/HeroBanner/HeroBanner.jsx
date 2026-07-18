import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay, FaInfoCircle, FaStar } from 'react-icons/fa';

import Button from '../../ui/Button/Button';
import Image from '../../ui/Image/Image';
import VideoPlayer from '../../common/VideoPlayer/VideoPlayer';

import './HeroBanner.css';

/**
 * HeroBanner Component
 * Full-width hero section with movie details and action buttons
 */
function HeroBanner({ movie, className = '' }) {
  const navigate = useNavigate();
  const [playerOpen, setPlayerOpen] = useState(false);

  if (!movie) {
    return null;
  }

  const heroClassName = ['hero-banner', className].filter(Boolean).join(' ');

  /**
   * Handle Play Now button click - opens video player
   */
  const handlePlayClick = () => {
    setPlayerOpen(true);
  };

  /**
   * Handle More Info button click
   */
  const handleInfoClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <>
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
              <Button size="large" icon={<FaPlay />} onClick={handlePlayClick} title="Watch now">
                Play Now
              </Button>

              <Button
                variant="secondary"
                size="large"
                icon={<FaInfoCircle />}
                onClick={handleInfoClick}
                title="View more details"
              >
                More Info
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      <VideoPlayer movie={movie} isOpen={playerOpen} onClose={() => setPlayerOpen(false)} />
    </>
  );
}

export default React.memo(HeroBanner);
