/**
 * useLetterFilter Hook
 * Filters an array of movies by their first letter
 */
export const filterMoviesByLetter = (movies, letter) => {
  if (!letter) {
    return movies;
  }

  return movies.filter((movie) => {
    const firstLetter = movie.title?.charAt(0).toUpperCase();

    // '#' represents numbers
    if (letter === '#') {
      return /^[0-9]/.test(movie.title);
    }

    return firstLetter === letter;
  });
};

export default filterMoviesByLetter;
