import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';

import './Footer.css';

function Footer() {
  const footerLinks = [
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

  const socialLinks = [
    {
      id: 1,
      icon: <FaFacebook />,
      label: 'Facebook',
    },

    {
      id: 2,
      icon: <FaInstagram />,
      label: 'Instagram',
    },

    {
      id: 3,
      icon: <FaYoutube />,
      label: 'YouTube',
    },

    {
      id: 4,
      icon: <FaTwitter />,
      label: 'Twitter',
    },
  ];

  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__brand">
          <h3 className="footer__logo">Stream+</h3>

          <p className="footer__description">
            Stream your favourite movies and shows anytime, anywhere.
          </p>
        </div>

        <div className="footer__navigation">
          <h4 className="footer__title">Explore</h4>

          <ul className="footer__links">
            {footerLinks.map((item) => (
              <li key={item.id} className="footer__item">
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__social">
          <h4 className="footer__title">Follow Us</h4>

          <div className="footer__social-list">
            {socialLinks.map((item) => (
              <a key={item.id} href="#" className="footer__social-link" aria-label={item.label}>
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()}
            Stream+. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
