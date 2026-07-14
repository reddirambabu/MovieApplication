import React from 'react';

import { NavLink } from 'react-router-dom';

import './SectionTitle.css';

function SectionTitle({
  title,

  subtitle,

  actionText,

  actionPath,

  className = '',
}) {
  const sectionClassName = ['section-title', className]

    .filter(Boolean)

    .join(' ');

  return (
    <div className={sectionClassName}>
      <div className="section-title__content">
        <h2 className="section-title__heading">{title}</h2>

        {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
      </div>

      {actionText && actionPath && (
        <NavLink
          to={actionPath}

          className="section-title__action"
        >
          {actionText}
        </NavLink>
      )}
    </div>
  );
}

export default React.memo(SectionTitle);
