import { NavLink } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

import './Footer.css';

const FOOTER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Movies', path: '/movies' },
  { label: 'TV Shows', path: '/tv-shows' },
  { label: 'Watchlist', path: '/watchlist' },
];

const SOCIAL_LINKS = [
  { Icon: FaFacebook, label: 'Facebook', href: '#' },
  { Icon: FaInstagram, label: 'Instagram', href: '#' },
  { Icon: FaYoutube, label: 'YouTube', href: '#' },
  { Icon: FaTwitter, label: 'Twitter', href: '#' },
];

const Footer = () => (
  <footer className="footer">
    <div className="container footer__container">
      <section className="footer__brand">
        <h3 className="footer__logo">Stream+</h3>

        <p className="footer__description">
          Stream your favourite movies and shows anytime, anywhere.
        </p>
      </section>

      <nav className="footer__navigation" aria-label="Footer navigation">
        <h4 className="footer__title">Explore</h4>

        <ul className="footer__links">
          {FOOTER_LINKS.map(({ label, path }) => (
            <li key={path} className="footer__item">
              <NavLink to={path}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <section className="footer__social">
        <h4 className="footer__title">Follow Us</h4>

        <div className="footer__social-list">
          {SOCIAL_LINKS.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="footer__social-link"
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon />
            </a>
          ))}
        </div>
      </section>
    </div>

    <div className="footer__bottom">
      <div className="container">
        <p>© {new Date().getFullYear()} Stream+. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
