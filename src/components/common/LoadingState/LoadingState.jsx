import React from 'react';

import Skeleton from '../Skeleton/Skeleton';

import './LoadingState.css';

function LoadingState({ variant = 'cards', count = 8 }) {
  if (variant === 'hero') {
    return (
      <div className="loading-state">
        <Skeleton variant="hero" />
      </div>
    );
  }

  if (variant === 'details') {
    return (
      <div className="loading-state">
        <Skeleton variant="details" />
      </div>
    );
  }

  return (
    <div className="loading-state loading-state__grid">
      <Skeleton variant="card" count={count} />
    </div>
  );
}

export default React.memo(LoadingState);
