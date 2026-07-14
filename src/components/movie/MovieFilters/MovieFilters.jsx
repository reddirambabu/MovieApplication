import './MovieFilters.css';

function MovieFilters({ filters, onSortChange, onReset }) {
  const sortOptions = [
    {
      value: 'popularity.desc',
      label: 'Most Popular',
    },
    {
      value: 'vote_average.desc',
      label: 'Top Rated',
    },
    {
      value: 'primary_release_date.desc',
      label: 'Latest Releases',
    },
    {
      value: 'revenue.desc',
      label: 'Highest Revenue',
    },
  ];

  return (
    <section className="movie-filters">
      <div className="movie-filters__control">
        <label htmlFor="movie-sort" className="movie-filters__label">
          Sort Movies
        </label>

        <select
          id="movie-sort"
          className="movie-filters__select"
          value={filters.sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="movie-filters__reset" onClick={onReset}>
        Reset Filters
      </button>
    </section>
  );
}

export default MovieFilters;
