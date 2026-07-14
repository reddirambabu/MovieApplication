import React from 'react';

import { FaHome } from 'react-icons/fa';

import { Link } from 'react-router-dom';

import Button from '../../components/ui/Button/Button';

import './NotFound.css';

function NotFound() {
  return (
    <main className="not-found">
      <div className="container not-found__container">
        <div className="not-found__content">
          <h1 className="not-found__code">404</h1>

          <h2 className="not-found__title">Page Not Found</h2>

          <p className="not-found__description">
            The page you are looking for does not exist or has been moved.
          </p>

          <Link to="/">
            <Button
              size="large"

              icon={<FaHome />}
            >
              Back To Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default React.memo(NotFound);
