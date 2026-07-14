import MovieRow from '../../components/movie/MovieRow/MovieRow';
import HeroBanner from '../../components/movie/HeroBanner/HeroBanner';

import './TVShows.css';

function TVShows() {
  return (
    <main className="tvshows-page">
      <HeroBanner />

      <section className="tvshows-page__section">
        <MovieRow title="Trending TV Shows" movies={[]} />
      </section>

      <section className="tvshows-page__section">
        <MovieRow title="Popular TV Shows" movies={[]} />
      </section>

      <section className="tvshows-page__section">
        <MovieRow title="Top Rated TV Shows" movies={[]} />
      </section>
    </main>
  );
}

export default TVShows;
