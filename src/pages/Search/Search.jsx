/**
 * =====================================================
 * SEARCH PAGE
 * =====================================================
 * Full-page search functionality for movies and shows
 *
 * FEATURES:
 * - Debounced search input
 * - Real-time results
 * - Loading states
 * - Empty/error states
 * - Movie grid display
 *
 * EXECUTION FLOW:
 * 1. User types in search input
 * 2. Input value debounced (500ms)
 * 3. useSearch hook fetches results
 * 4. Results displayed in grid
 * 5. User can click to view details
 * =====================================================
 */

import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import useSearch from '../../hooks/useSearch';
import useDebounce from '../../hooks/useDebounce';
import MovieGrid from '../../components/movie/MovieGrid/MovieGrid';
import LoadingState from '../../components/common/LoadingState/LoadingState';
import './Search.css';

/**
 * Search Page Component
 */
function Search() {
  // Search input state
  const [searchInput, setSearchInput] = useState('');

  // Debounce the search input
  const debouncedSearchQuery = useDebounce(searchInput, 500);

  // Fetch search results using the debounced query
  const { results, loading, error } = useSearch(debouncedSearchQuery, 'movie');

  /**
   * Handle search input change
   * User types -> state updates -> debounce kicks in -> API call
   * @param {object} event - Change event
   */
  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
  };

  /**
   * Clear search
   */
  const handleClearSearch = () => {
    setSearchInput('');
  };

  return (
    <main className="search-page">
      <div className="container">
        {/* Search Header */}
        <section className="search-page__header">
          <h1 className="search-page__title">Search Movies & Shows</h1>

          {/* Search Input */}
          <div className="search-page__input-wrapper">
            <FaSearch className="search-page__search-icon" />

            <input
              type="search"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search movies, shows, actors..."
              className="search-page__input"
              aria-label="Search movies and shows"
              autoFocus
            />

            {searchInput && (
              <button
                type="button"
                className="search-page__clear-button"
                onClick={handleClearSearch}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Search info */}
          {searchInput && (
            <p className="search-page__info">
              Searching for: <strong>"{searchInput}"</strong>
            </p>
          )}
        </section>

        {/* Search Results Section */}
        <section className="search-page__results">
          {/* Loading State */}
          {loading && <LoadingState variant="cards" count={12} />}

          {/* Error State */}
          {error && !loading && (
            <div className="search-page__error">
              <h2>Error searching</h2>
              <p>{error}</p>
              <p>Please try again</p>
            </div>
          )}

          {/* Results */}
          {!loading && !error && results.length > 0 && (
            <>
              <h2 className="search-page__results-title">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
              </h2>
              <MovieGrid movies={results} />
            </>
          )}

          {/* Empty State */}
          {!loading && !error && results.length === 0 && searchInput && (
            <div className="search-page__empty">
              <div className="search-page__empty-icon">🔍</div>
              <h2>No results found</h2>
              <p>Try searching for different keywords</p>
            </div>
          )}

          {/* Initial State */}
          {!loading && !error && results.length === 0 && !searchInput && (
            <div className="search-page__initial">
              <div className="search-page__initial-icon">🎬</div>
              <h2>Start searching</h2>
              <p>Type above to find movies and shows</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default React.memo(Search);
