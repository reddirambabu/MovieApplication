import { NavLink } from 'react-router-dom';

import { FaSearch, FaUserCircle, FaBars } from 'react-icons/fa';

import './Navbar.css';

function Navbar() {
  const navigationItems = [
    {
      id: 1,
      label: 'Home',
      path: '/',
    },

    {
      id: 2,
      label: 'Movies',
      path: '/movies',
    },

    {
      id: 3,
      label: 'TV Shows',
      path: '/tv-shows',
    },

    {
      id: 4,
      label: 'Watchlist',
      path: '/watchlist',
    },
  ];

  return (
    <header className="navbar">
      <div className="container navbar__container">
        <NavLink to="/" className="navbar__brand" aria-label="Hotstar Home">
          Hotstar
        </NavLink>

        <nav className="navbar__navigation" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <button type="button" className="navbar__action" aria-label="Search">
            <FaSearch />
          </button>

          <button type="button" className="navbar__action" aria-label="User profile">
            <FaUserCircle />
          </button>

          <button type="button" className="navbar__menu-button" aria-label="Open menu">
            <FaBars />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
