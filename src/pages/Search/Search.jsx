import React, { useState } from 'react';

import MovieRow from '../../components/movie/MovieRow/MovieRow';

import './Search.css';

function Search() {
  const [searchValue, setSearchValue] = useState('');

  const searchResults = [];

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  return (
    <main className="search-page">
      <div className="container">
        <section className="search-page__header">
          <h1 className="search-page__title">Search Movies</h1>

          <input
            type="search"

            value={searchValue}

            onChange={handleSearchChange}

            placeholder="Search movies, shows..."

            className="search-page__input"

            aria-label="Search movies"
          />
        </section>

        <section className="search-page__results">
          {searchResults.length > 0 ? (
            <MovieRow
              title="Search Results"

              movies={searchResults}
            />
          ) : (
            <div className="search-page__empty">
              <p>Start searching for movies.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default React.memo(Search);
