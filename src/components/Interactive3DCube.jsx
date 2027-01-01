import { useEffect, useRef, useState } from 'react';

const FACES = [
  { cls: 'front', title: '3D Websites', sub: '₹1,00,000' },
  { cls: 'right', title: 'MERN Stack', sub: '₹49,999+' },
  { cls: 'back', title: 'Photo Album', sub: '5 / 10 / 15 Pg' },
  { cls: 'left', title: 'Logo Sets', sub: '5 & 10 Set' },
  { cls: 'top', title: 'AI Reels', sub: '₹799+ /Wk' },
  { cls: 'bottom', title: 'SEO Growth', sub: '₹999+ /Wk' }
];

export default function Interactive3DCube() {
  const [rotation, setRotation] = useState({ x: -16, y: 24 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: -16, baseY: 24 });

  useEffect(() => {
    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let raf = 0;
    const tick = () => {
      if (!dragRef.current.active) {
        setRotation((prev) => ({ x: prev.x, y: prev.y + 0.35 }));
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: rotation.x,
      baseY: rotation.y
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setRotation({
      x: Math.max(-65, Math.min(65, dragRef.current.baseX - dy * 0.45)),
      y: dragRef.current.baseY + dx * 0.55
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="cube-showcase">
      <div
        className="cube-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label="Interactive 3D Studio Cube — drag to rotate"
      >
        <div
          className="studio-cube"
          style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
        >
          {FACES.map((face) => (
            <div className={`cube-face cube-face--${face.cls}`} key={face.cls}>
              <strong>{face.title}</strong>
              <span>{face.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <span className="eyebrow eyebrow--gold" style={{ marginBottom: '0.4rem' }}>
          Interactive 3D Stage
        </span>
        <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '0.98rem' }}>
          Drag to Spin 3D Studio Cube
        </strong>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
          Explore ₹1L 3D Flagship, ₹49,999 MERN, Photo Albums &amp; Advanced Logo Sets.
        </p>
      </div>
    </div>
  );
}
