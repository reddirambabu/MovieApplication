import React, { useState } from 'react';
import useMoviesPage from '../../hooks/useMoviesPage';
import MovieFilters from '../../components/movie/MovieFilters/MovieFilters';
import GenreFilter from '../../components/movie/GenreFilter/GenreFilter';
import LetterFilter from '../../components/movie/LetterFilter/LetterFilter';
import MovieGrid from '../../components/movie/MovieGrid/MovieGrid';
import Pagination from '../../components/movie/Pagination/Pagination';
import LoadingState from '../../components/common/LoadingState/LoadingState';
import VideoPlayer from '../../components/common/VideoPlayer/VideoPlayer';
import filterMoviesByLetter from '../../utils/filterMoviesByLetter';
import './Movies.css';

/**
 * Movies Page
 * Displays filterable movie list with letter filter, genres, and sorting
 */
function Movies() {
  const {
    movies,
    genres,
    filters,
    page,
    totalPages,
    loading,
    genresLoading,
    error,
    updateGenre,
    updateSort,
    resetFilters,
    goToPage,
  } = useMoviesPage();

  const [selectedLetter, setSelectedLetter] = useState(null);
  const [playerMovie, setPlayerMovie] = useState(null);
  const [playerOpen, setPlayerOpen] = useState(false);

  // Filter movies by letter
  const filteredMovies = filterMoviesByLetter(movies, selectedLetter);

  // Handle play button click
  const handlePlay = (movie) => {
    setPlayerMovie(movie);
    setPlayerOpen(true);
  };

  if (loading) {
    return (
      <main className="movies-page">
        <section className="movies-page__header">
          <h1 className="movies-page__title">Movies</h1>
        </section>

        <LoadingState variant="cards" count={12} />
      </main>
    );
  }

  if (error) {
    return (
      <main className="movies-page">
        <div className="movies-page__error">
          <h2>Unable to load movies</h2>

          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="movies-page">
      <section className="movies-page__header">
        <h1 className="movies-page__title">Movies</h1>

        <p className="movies-page__description">
          Discover popular, trending and top-rated movies from TMDB.
        </p>
      </section>

      <section className="movies-page__filters">
        <MovieFilters filters={filters} onSortChange={updateSort} onReset={resetFilters} />

        <GenreFilter
          genres={genres}
          selectedGenre={filters.genre}
          onGenreChange={updateGenre}
          loading={genresLoading}
        />

        <LetterFilter selectedLetter={selectedLetter} onLetterChange={setSelectedLetter} />
      </section>

      <section className="movies-page__content">
        {filteredMovies.length > 0 ? (
          <>
            <div className="movies-page__results-info">
              <p>
                Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}
                {selectedLetter && ` starting with "${selectedLetter}"`}
              </p>
            </div>

            <MovieGrid
              movies={filteredMovies}
              emptyMessage="No movies found."
              onPlayClick={handlePlay}
            />

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={goToPage} />
          </>
        ) : (
          <div className="movies-page__empty">
            <p>No movies found matching your filters.</p>
          </div>
        )}
      </section>

      {/* Video Player Modal */}
      <VideoPlayer movie={playerMovie} isOpen={playerOpen} onClose={() => setPlayerOpen(false)} />
    </main>
  );
}

export default React.memo(Movies);
