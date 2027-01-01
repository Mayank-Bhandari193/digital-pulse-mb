import { useEffect, useRef } from 'react';

/**
 * Interactive 3D projected particle & wireframe field for the Hero section.
 * Respects prefers-reduced-motion and pauses cleanly on unmount.
 */
export default function Hero3DCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 1.6,
      z: Math.random() * 1.8 + 0.4,
      r: (i % 3) + 1.2,
      gold: i % 5 === 0
    }));

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let angle = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!reducedMotion) angle += 0.0035;

      const cosA = Math.cos(angle + pointer.x);
      const sinA = Math.sin(angle + pointer.x);
      const projected = [];

      for (const p of particles) {
        const rx = p.x * cosA - (p.z - 1.1) * sinA;
        const rz = p.x * sinA + (p.z - 1.1) * cosA + 1.65;
        const ry = p.y + pointer.y * 0.35;

        const scale = 380 / Math.max(rz, 0.35);
        const sx = width * 0.52 + rx * scale;
        const sy = height * 0.48 + ry * scale;

        projected.push({ sx, sy, scale, p, rz });
      }

      // Draw subtle 3D constellation lines
      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.16;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const item of projected) {
        const radius = Math.max(1, item.p.r * (item.scale / 260));
        ctx.fillStyle = item.p.gold
          ? 'rgba(252, 211, 77, 0.72)'
          : 'rgba(125, 211, 252, 0.72)';
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-3d-canvas" aria-hidden="true" />;
}
