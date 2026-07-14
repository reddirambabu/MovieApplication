import './MovieSkeleton.css';

function MovieSkeleton({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="movie-skeleton" aria-hidden="true">
          <div className="movie-skeleton__poster" />
        </div>
      ))}
    </>
  );
}

export default MovieSkeleton;
