import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout/MainLayout';

const Home = lazy(() => import('../pages/Home/Home'));
const Movies = lazy(() => import('../pages/Movies/Movies'));
const TVShows = lazy(() => import('../pages/TVShows/TVShows'));
const MovieDetails = lazy(() => import('../pages/MovieDetails/MovieDetails'));
const Search = lazy(() => import('../pages/Search/Search'));
const Watchlist = lazy(() => import('../pages/Watchlist/Watchlist'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

const routes = [
  { path: '/', Component: Home },
  { path: '/movies', Component: Movies },
  { path: '/movie/:movieId', Component: MovieDetails },
  { path: '/tv-shows', Component: TVShows },
  { path: '/search', Component: Search },
  { path: '/watchlist', Component: Watchlist },
];

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      {routes.map(({ path, Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
