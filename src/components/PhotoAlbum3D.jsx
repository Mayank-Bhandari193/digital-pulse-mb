import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { ALBUM_PAGES } from '../data/studioData';

export default function PhotoAlbum3D({ onInspect }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ALBUM_PAGES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const current = ALBUM_PAGES[activeIndex];
  const prevIndex = (activeIndex - 1 + ALBUM_PAGES.length) % ALBUM_PAGES.length;
  const nextIndex = (activeIndex + 1) % ALBUM_PAGES.length;

  return (
    <div className="album-3d-shell">
      <div className="album-3d-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <BookOpen size={18} color="var(--gold-300)" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--cyan-300)' }}>
            LIVE 3D PHOTO ALBUM DEMO · {activeIndex + 1} / {ALBUM_PAGES.length}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => setAutoPlay((p) => !p)}
          >
            {autoPlay ? <Pause size={14} /> : <Play size={14} />}
            {autoPlay ? 'Pause Flip' : 'Auto Flip'}
          </button>
          <Link
            className="btn btn--gold btn--sm"
            to="/contact?service=Interactive%203D%20Digital%20Photo%20Album&plan=Essential%20Album%20(25%20Photos%20%C2%B7%203D%20Flip)%20(%E2%82%B92%2C499%20%2FAlbum)"
          >
            Order Your 3D Album (₹2,499+) →
          </Link>
        </div>
      </div>

      {/* 3D Coverflow / Flip Stage */}
      <div className="album-3d-stage" aria-label="Interactive 3D Photo Album Pages">
        <button
          type="button"
          className="album-card album-card--left"
          onClick={() => setActiveIndex(prevIndex)}
          aria-label="Previous Album Page"
        >
          <img src={ALBUM_PAGES[prevIndex].image} alt={ALBUM_PAGES[prevIndex].title} loading="lazy" />
          <span className="album-spine-label">{ALBUM_PAGES[prevIndex].chapter}</span>
        </button>

        <article className="album-card album-card--active">
          <div className="album-active-media">
            <img src={current.image} alt={current.title} />
            <span className="album-page-badge">{current.tag}</span>
            {onInspect && (
              <button
                type="button"
                className="album-zoom-btn"
                onClick={() =>
                  onInspect({
                    image: current.image,
                    title: `${current.chapter} — ${current.title}`,
                    desc: current.caption
                  })
                }
                aria-label="Inspect album page fullscreen"
              >
                <Maximize2 size={14} /> Inspect
              </button>
            )}
          </div>
          <div className="album-active-caption">
            <span className="card-tag">{current.chapter}</span>
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
          </div>
        </article>

        <button
          type="button"
          className="album-card album-card--right"
          onClick={() => setActiveIndex(nextIndex)}
          aria-label="Next Album Page"
        >
          <img src={ALBUM_PAGES[nextIndex].image} alt={ALBUM_PAGES[nextIndex].title} loading="lazy" />
          <span className="album-spine-label">{ALBUM_PAGES[nextIndex].chapter}</span>
        </button>
      </div>

      {/* Controls & Chapter Dots */}
      <div className="album-3d-controls">
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => setActiveIndex(prevIndex)}
        >
          <ChevronLeft size={16} /> Prev Page
        </button>

        <div className="album-dots" role="tablist" aria-label="Album chapters">
          {ALBUM_PAGES.map((page, idx) => (
            <button
              key={page.chapter}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`album-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to ${page.chapter}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="btn btn--cyan btn--sm"
          onClick={() => setActiveIndex(nextIndex)}
        >
          Next Page <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
