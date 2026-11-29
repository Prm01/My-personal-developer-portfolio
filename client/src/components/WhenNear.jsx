import { useEffect, useRef, useState } from 'react';

/**
 * Renders children only once the placeholder is within `margin` of the
 * viewport, so heavy sections (and their libraries) load when needed.
 * Following a link to the section's id loads it straight away.
 */
export default function WhenNear({ id, minHeight = 600, margin = '800px', children }) {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof window !== 'undefined' && window.location.hash === `#${id}`);

  useEffect(() => {
    if (near) return undefined;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: margin });
    io.observe(el);
    const onHash = () => window.location.hash === `#${id}` && setNear(true);
    window.addEventListener('hashchange', onHash);
    return () => {
      io.disconnect();
      window.removeEventListener('hashchange', onHash);
    };
  }, [near, id, margin]);

  return near ? children : <div id={id} ref={ref} style={{ minHeight }} />;
}
