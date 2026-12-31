import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeAlt,
  afterAlt,
  title,
  description,
  ctaLabel,
  ctaTo
}) {
  const [position, setPosition] = useState(52);

  return (
    <article className="ba-card">
      <div className="ba-stage" style={{ '--ba-pos': `${position}%` }}>
        <img className="ba-img" src={beforeImg} alt={beforeAlt} loading="lazy" />
        <div className="ba-after-wrap">
          <img className="ba-img" src={afterImg} alt={afterAlt} loading="lazy" />
        </div>
        <span className="ba-badge ba-badge--after">After</span>
        <span className="ba-badge ba-badge--before">Before</span>
        <div className="ba-divider" aria-hidden="true">
          <span className="ba-handle">&harr;</span>
        </div>
        <input
          className="ba-range"
          type="range"
          min="5"
          max="95"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after ${title}`}
        />
      </div>

      <div className="ba-meta">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <Link className="btn btn--outline btn--sm" to={ctaTo}>
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}
