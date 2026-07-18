import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaBars, FaSearch, FaUserCircle, FaTimes } from 'react-icons/fa';

import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Movies', path: '/movies' },
  { label: 'TV Shows', path: '/tv-shows' },
  { label: 'Watchlist', path: '/watchlist' },
];

const linkClass = ({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`;

/**
 * Navbar Component
 * Responsive navigation header with search and mobile menu
 */
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  /**
   * Handle search submission
   */
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  /**
   * Close mobile menu when link clicked
   */
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  /**
   * Toggle search bar
   */
  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__container">
        <NavLink
          to="/"
          className="navbar__brand"
          aria-label="Hotstar Home"
          onClick={handleNavClick}
        >
          Hotstar
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="navbar__navigation" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink key={path} to={path} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Search Bar */}
        {searchOpen && (
          <form className="navbar__search-form" onSubmit={handleSearch}>
            <input
              type="text"
              className="navbar__search-input"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              aria-label="Search movies"
            />
          </form>
        )}

        {/* Action Buttons */}
        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__action"
            aria-label="Search"
            onClick={toggleSearch}
            title="Search movies"
          >
            <FaSearch />
          </button>

          <button
            type="button"
            className="navbar__action"
            aria-label="User profile"
            title="Profile (Coming soon)"
          >
            <FaUserCircle />
          </button>

          <button
            type="button"
            className="navbar__menu-button"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            title="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="navbar__mobile-menu" aria-label="Mobile navigation">
          {NAV_ITEMS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
              }
              onClick={handleNavClick}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
