import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LIVE_BAR_PLANS } from '../data/studioData';

export default function LivePackageBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % LIVE_BAR_PLANS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const current = LIVE_BAR_PLANS[index];
  const bookingUrl = `/contact?service=${encodeURIComponent(current.service)}&plan=${encodeURIComponent(current.plan)}`;

  return (
    <div className="live-pkg-bar" aria-label="Live Service Package Updates">
      <div className="container live-pkg-inner">
        <div className="live-pkg-status">
          <span className="live-dot" aria-hidden="true" />
          <span className="live-pkg-badge">Live Plan · 5s</span>
          <span className="live-pkg-text">{current.label}</span>
          <span className="live-pkg-price">{current.price}</span>
        </div>
        <Link className="live-pkg-cta" to={bookingUrl}>
          Book This Plan →
        </Link>
      </div>
    </div>
  );
}
