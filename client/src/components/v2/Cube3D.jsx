import { useEffect, useRef } from 'react';

const FACES = [
  'rotateY(0deg)',
  'rotateY(90deg)',
  'rotateY(180deg)',
  'rotateY(-90deg)',
  'rotateX(90deg)',
  'rotateX(-90deg)',
];

/**
 * A blueprint wireframe cube with a glowing core: Recura's gateway, drawn in 3D.
 * Pure CSS 3D. Turns slowly on its own and leans toward the pointer.
 */
export default function Cube3D({ size = 150, className = '' }) {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty('--lean-x', `${-y * 18}deg`);
        el.style.setProperty('--lean-y', `${x * 24}deg`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const half = size / 2;
  const core = size * 0.36;
  return (
    <div ref={wrap} className={`cube-wrap ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <div className="cube-lean">
        <div className="cube-spin" style={{ width: size, height: size }}>
          {FACES.map((f) => (
            <div key={f} className="cube-face" style={{ transform: `${f} translateZ(${half}px)` }} />
          ))}
          {/* the core */}
          {FACES.map((f) => (
            <div
              key={`c${f}`}
              className="cube-core"
              style={{ width: core, height: core, left: half - core / 2, top: half - core / 2, transform: `${f} translateZ(${core / 2}px)` }}
            />
          ))}
        </div>
      </div>
      {/* shadow on the "floor" */}
      <div className="cube-shadow" style={{ width: size * 1.1, left: -size * 0.05 }} />
    </div>
  );
}
