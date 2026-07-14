import './GenreFilter.css';

function GenreFilter({ genres, selectedGenre, onGenreChange, loading = false }) {
  if (loading) {
    return <div className="genre-filter genre-filter--loading">Loading genres...</div>;
  }

  return (
    <section className="genre-filter">
      <div className="genre-filter__list">
        <button
          type="button"
          className={`genre-filter__item ${
            selectedGenre === '' ? 'genre-filter__item--active' : ''
          }`}
          onClick={() => onGenreChange('')}
        >
          All
        </button>

        {genres.map((genre) => (
          <button
            key={genre.id}
            type="button"
            className={`genre-filter__item ${
              selectedGenre === String(genre.id) ? 'genre-filter__item--active' : ''
            }`}
            onClick={() => onGenreChange(String(genre.id))}
          >
            {genre.name}
          </button>
        ))}
      </div>
    </section>
  );
}

export default GenreFilter;
