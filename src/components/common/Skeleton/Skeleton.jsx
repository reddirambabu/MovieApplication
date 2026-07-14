import React from 'react';

import './Skeleton.css';

function Skeleton({ variant = 'card', count = 1 }) {
  const items = Array.from({ length: count });

  return (
    <>
      {items.map((_, index) => (
        <div key={index} className={`skeleton skeleton--${variant}`} aria-hidden="true" />
      ))}
    </>
  );
}

export default React.memo(Skeleton);
