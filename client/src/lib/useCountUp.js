import { useEffect, useRef, useState } from 'react';

/**
 * Counts the leading number of a label like "70.5%", "268→134" or "<1 min"
 * up from zero the first time it scrolls into view. Text after the number is kept.
 */
export function useCountUp(text, duration = 900) {
  const ref = useRef(null);
  const m = /^([<>~]?)(\d+(?:\.\d+)?)(.*)$/.exec(String(text));
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') return undefined;
    const [, pre, num, post] = m;
    const target = Number(num);
    const decimals = (num.split('.')[1] || '').length;
    setShown(`${pre}${(0).toFixed(decimals)}${post}`);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(`${pre}${(target * eased).toFixed(decimals)}${post}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return [ref, shown];
}
