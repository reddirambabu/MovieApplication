import React from 'react';

import useMoviesPage from '../../hooks/useMoviesPage';

import MovieFilters from '../../components/movie/MovieFilters/MovieFilters';

import GenreFilter from '../../components/movie/GenreFilter/GenreFilter';

import MovieGrid from '../../components/movie/MovieGrid/MovieGrid';

import Pagination from '../../components/movie/Pagination/Pagination';

import LoadingState from '../../components/common/LoadingState/LoadingState';

import './Movies.css';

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
      </section>

      <section className="movies-page__content">
        <MovieGrid movies={movies} emptyMessage="No movies found." />

        <Pagination currentPage={page} totalPages={totalPages} onPageChange={goToPage} />
      </section>
    </main>
  );
}

export default React.memo(Movies);
