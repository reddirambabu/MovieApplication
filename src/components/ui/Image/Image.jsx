import React, { useState } from 'react';

import './Image.css';

function Image({
  src,

  alt = '',

  className = '',

  fallbackSrc,

  loading = 'lazy',

  ...props
}) {
  const [imageError, setImageError] = useState(false);

  const imageClassName = ['image', className]

    .filter(Boolean)

    .join(' ');

  const handleImageError = (event) => {
    setImageError(true);

    if (fallbackSrc) {
      event.currentTarget.src = fallbackSrc;
    }
  };

  return (
    <img
      src={imageError && fallbackSrc ? fallbackSrc : src}

      alt={alt}

      loading={loading}

      className={imageClassName}

      onError={handleImageError}

      {...props}
    />
  );
}

export default React.memo(Image);
