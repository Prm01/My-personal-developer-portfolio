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
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={onMove}
      className={`tile ${tone === 'dark' ? 'tile-dark' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ id, title, intro }) {
  return (
    <header className="mb-8 max-w-2xl">
      <h2 id={id} className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {intro && <p className="mt-2 text-slate-600 dark:text-slate-400">{intro}</p>}
    </header>
  );
}
