import { Note, Ruler } from './Sheet';
import { useRef } from 'react';

/**
 * Bento tile with a soft green spotlight that follows the pointer.
 * `tone="dark"` gives the one high-contrast tile per grid.
 */
export default function Tile({ as: Tag = 'div', tone = 'light', className = '', children, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
    if (!el.classList.contains('flip-in') && window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      // small boxes tilt more, wide ones less, so the edge never travels far
      const k = Math.min(4, 900 / r.width);
      el.style.transform = `perspective(900px) rotateX(${-py * k}deg) rotateY(${px * k}deg)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tile ${tone === 'dark' ? 'tile-dark' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ id, title, intro, note }) {
  return (
    <header className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="max-w-2xl">
        <h2 id={id} className="wipe-in extrude-sm display text-3xl sm:text-5xl font-black leading-none text-ink dark:text-white">
          {title}
        </h2>
        <Ruler className="mt-4" />
        {intro && <p className="mt-4 text-slate-600 dark:text-slate-400">{intro}</p>}
      </div>
      {note && <Note arrow="down-left" arrowFirst={false} className="max-w-xs">{note}</Note>}
    </header>
  );
}
