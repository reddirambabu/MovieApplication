/**
 * =====================================================
 * CAST LIST COMPONENT
 * =====================================================
 * Displays movie cast members in a scrollable list
 * Shows profile image, name, and character name
 *
 * FEATURES:
 * - Responsive grid layout
 * - Image lazy loading
 * - Fallback for missing images
 * - Proper error handling
 *
 * USAGE:
 * <CastList cast={castArray} />
 * =====================================================
 */

import React from 'react';
import Image from '../../ui/Image/Image';
import './CastList.css';

/**
 * CastList Component
 *
 * @param {object} props - Component props
 * @param {array} props.cast - Array of cast members
 * @param {number} props.maxItems - Maximum items to display (default: all)
 * @returns {JSX.Element} Cast list component
 *
 * CAST OBJECT STRUCTURE:
 * {
 *   id: number,
 *   name: string,
 *   character: string,
 *   profile_path: string|null,
 *   order: number
 * }
 */
function CastList({ cast = [], maxItems = null }) {
  // Filter and limit cast
  const displayCast = maxItems ? cast.slice(0, maxItems) : cast;

  if (!displayCast || displayCast.length === 0) {
    return (
      <div className="cast-list__empty">
        <p>No cast information available</p>
      </div>
    );
  }

  return (
    <section className="cast-list">
      <h2 className="cast-list__title">Cast</h2>

      <div className="cast-list__container">
        {displayCast.map((member) => (
          <div key={member.id} className="cast-member">
            {/* Cast Member Image */}
            <div className="cast-member__image-wrapper">
              <Image
                src={
                  member.profile_path
                    ? `https://image.tmdb.org/t/p/w185${member.profile_path}`
                    : '/images/profile-placeholder.png'
                }
                alt={member.name}
                className="cast-member__image"
                loading="lazy"
              />
            </div>

            {/* Cast Member Info */}
            <div className="cast-member__info">
              <h3 className="cast-member__name">{member.name}</h3>

              {member.character && <p className="cast-member__character">{member.character}</p>}
            </div>
          </div>
        ))}
      </div>

      {maxItems && cast.length > maxItems && (
        <p className="cast-list__more">+{cast.length - maxItems} more cast members</p>
      )}
    </section>
  );
}

export default React.memo(CastList);
