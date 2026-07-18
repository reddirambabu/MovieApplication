import React from 'react';
import './LetterFilter.css';

/**
 * LetterFilter Component
 * Filters movies by starting letter
 */
function LetterFilter({ selectedLetter, onLetterChange }) {
  const letters = [
    '#',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ];

  return (
    <div className="letter-filter">
      <div className="letter-filter__header">
        <h3 className="letter-filter__title">Filter by Letter</h3>
      </div>

      <div className="letter-filter__letters">
        {letters.map((letter) => (
          <button
            key={letter}
            className={`letter-filter__button ${
              selectedLetter === letter ? 'letter-filter__button--active' : ''
            }`}
            onClick={() => onLetterChange(selectedLetter === letter ? null : letter)}
            title={`Filter by ${letter}`}
            aria-label={`Filter by ${letter}`}
          >
            {letter}
          </button>
        ))}
      </div>

      {selectedLetter && (
        <button
          className="letter-filter__clear"
          onClick={() => onLetterChange(null)}
          title="Clear letter filter"
          aria-label="Clear letter filter"
        >
          Clear Filter
        </button>
      )}
    </div>
  );
}

export default React.memo(LetterFilter);
