import { lazy } from 'react';

import { Routes, Route } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout/MainLayout';

const Home = lazy(() => import('../pages/Home/Home'));

const Movies = lazy(() => import('../pages/Movies/Movies'));

const TVShows = lazy(() => import('../pages/TVShows/TVShows'));

const MovieDetails = lazy(() => import('../pages/MovieDetails/MovieDetails'));

const Search = lazy(() => import('../pages/Search/Search'));

const Watchlist = lazy(() => import('../pages/Watchlist/Watchlist'));

const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/movies" element={<Movies />} />

        <Route path="/movie/:movieId" element={<MovieDetails />} />

        <Route path="/tv-shows" element={<TVShows />} />

        <Route path="/search" element={<Search />} />

        <Route path="/watchlist" element={<Watchlist />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
