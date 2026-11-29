import { useEffect, useState } from 'react';
// Drawing-sheet furniture: margin notes, scale bar, caution tape, crop marks, spec block.
import { siGo, siPython, siJavascript, siReact, siNodedotjs, siFastapi, siPostgresql, siRedis, siDocker, siLangchain, siCplusplus, siMongodb, siPrometheus, siGrafana, siGithubactions, siTailwindcss, siExpress, siTypescript, siStreamlit, siHuggingface, siAnthropic, siScikitlearn, siGooglegemini } from 'simple-icons';

/* Hand-drawn arrows. Each path is drawn in a 60x40 box. */
const ARROWS = {
  'down-left': 'M54 4 C 40 6, 22 14, 12 32 M12 32 L 10 22 M12 32 L 21 29',
  'down-right': 'M6 4 C 20 6, 38 14, 48 32 M48 32 L 50 22 M48 32 L 39 29',
  down: 'M30 2 C 34 14, 26 24, 30 36 M30 36 L 24 28 M30 36 L 35 28',
  left: 'M56 22 C 42 14, 24 30, 6 20 M6 20 L 15 14 M6 20 L 14 27',
  right: 'M4 20 C 18 30, 36 12, 54 22 M54 22 L 45 15 M54 22 L 47 29',
  up: 'M30 38 C 26 26, 34 16, 30 4 M30 4 L 24 12 M30 4 L 35 12',
};

export function Arrow({ dir = 'down-left', className = '' }) {
  // Shaft first, then the head, so the arrow can draw itself in order
  const [shaft, ...head] = ARROWS[dir].split(/(?=M)/);
  return (
    <svg viewBox="0 0 60 40" className={`h-10 w-14 shrink-0 ${className}`} fill="none" aria-hidden="true">
      <path className="draw-path" pathLength="1" d={shaft} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="draw-path" pathLength="1" d={head.join('')} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Adds .is-drawn the first time the element scrolls into view */
function useDrawn() {
  const [el, setEl] = useState(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    if (!el || drawn) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setDrawn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setDrawn(true), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [el, drawn]);
  return [setEl, drawn];
}

/** A note in the margin, in handwriting, with an arrow that draws itself in. */
export function Note({ children, arrow, arrowFirst = false, className = '' }) {
  const [ref, drawn] = useDrawn();
  return (
    <p ref={ref} className={`flex items-center gap-1 font-hand text-lg leading-snug text-emerald-800 dark:text-marker ${drawn ? 'is-drawn' : ''} ${className}`}>
      {arrow && arrowFirst && <Arrow dir={arrow} />}
      <span className="note-text">{children}</span>
      {arrow && !arrowFirst && <Arrow dir={arrow} />}
    </p>
  );
}

/** Scale bar under section headings */
export function Ruler({ className = '' }) {
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 14" preserveAspectRatio="none" className={`h-3.5 w-full max-w-md text-ink/60 dark:text-emerald-400/50 ${className}`} aria-hidden="true">
      <line x1="0" y1="1" x2="400" y2="1" stroke="currentColor" strokeWidth="1.5" />
      {ticks.map((i) => (
        <line key={i} x1={i * 10 + 0.5} y1="1" x2={i * 10 + 0.5} y2={i % 10 === 0 ? 13 : i % 5 === 0 ? 9 : 5} stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}

/** Moving caution tape. The text repeats so the loop is seamless. */
export function CautionTape({ items }) {
  const run = [...items, ...items, ...items];
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-y-2 border-ink bg-marker py-2.5 text-ink" role="note" aria-label={items.join('. ')}>
      <div className="tape absolute inset-y-0 left-0 w-10" aria-hidden="true" />
      <div className="tape absolute inset-y-0 right-0 w-10" aria-hidden="true" />
      <div className="flex w-max motion-safe:tape-track" aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {run.map((t, i) => (
              <span key={`${half}-${i}`} className="display flex items-center gap-6 whitespace-nowrap px-6 text-sm font-extrabold">
                {t}
                <span className="inline-block h-2.5 w-2.5 rotate-45 bg-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Printer's crop marks around a block */
export function CropMarks({ children, className = '' }) {
  const mark = 'pointer-events-none absolute h-4 w-4 border-ink/50 dark:border-emerald-400/50';
  return (
    <div className={`relative ${className}`}>
      <span className={`${mark} -left-3 -top-3 border-l border-t`} aria-hidden="true" />
      <span className={`${mark} -right-3 -top-3 border-r border-t`} aria-hidden="true" />
      <span className={`${mark} -bottom-3 -left-3 border-b border-l`} aria-hidden="true" />
      <span className={`${mark} -bottom-3 -right-3 border-b border-r`} aria-hidden="true" />
      {children}
    </div>
  );
}

/** The title block from the corner of an engineering drawing */
export function TitleBlock({ rows, className = '' }) {
  return (
    <dl className={`grid grid-cols-[auto_1fr] overflow-hidden rounded-md border-2 border-ink bg-white/95 text-sm dark:border-emerald-400/60 dark:bg-[#0d1a15] ${className}`}>
      {rows.map(([k, v], i) => (
        <div key={k} className={`contents`}>
          <dt className={`border-r border-ink/30 px-3 py-2 text-xs text-slate-500 dark:border-emerald-400/25 dark:text-slate-400 ${i ? 'border-t' : ''}`}>{k}</dt>
          <dd className={`px-3 py-2 font-medium text-ink dark:text-white ${i ? 'border-t border-ink/30 dark:border-emerald-400/25' : ''}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const ICONS = {
  Go: siGo, Python: siPython, JavaScript: siJavascript, TypeScript: siTypescript, React: siReact, 'Node.js': siNodedotjs, FastAPI: siFastapi,
  PostgreSQL: siPostgresql, Redis: siRedis, Docker: siDocker, LangChain: siLangchain, 'C++': siCplusplus, MongoDB: siMongodb,
  Prometheus: siPrometheus, Grafana: siGrafana, 'GitHub Actions': siGithubactions, Tailwind: siTailwindcss, Express: siExpress, Streamlit: siStreamlit,
  'Hugging Face': siHuggingface, Anthropic: siAnthropic, 'scikit-learn': siScikitlearn, Gemini: siGooglegemini,
};

/** Brand icon for a technology, drawn in the current text colour. Returns null if we don't have one. */
export function TechIcon({ name, className = 'h-3.5 w-3.5' }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

/** Tech chip with its icon */
export function TechChip({ name, small = false }) {
  return (
    <li className={`chip ${small ? 'chip-sm' : ''}`}>
      <TechIcon name={name} className={small ? 'h-3 w-3 text-ink/70 dark:text-emerald-300/80' : 'h-3.5 w-3.5 text-ink/80 dark:text-emerald-300'} />
      {name}
    </li>
  );
}

/** Rubber stamp, as on an approved drawing */
export function Stamp({ className = '' }) {
  return (
    <svg viewBox="0 0 160 160" className={`stamp h-40 w-40 text-emerald-700 dark:text-marker ${className}`} role="img" aria-label="Open to work, full-time, from 2027">
      <defs>
        <path id="stamp-ring" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
        <filter id="stamp-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.2" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </defs>
      <g filter="url(#stamp-rough)" fill="none" stroke="currentColor">
        <circle cx="80" cy="80" r="74" strokeWidth="4" />
        <circle cx="80" cy="80" r="46" strokeWidth="2" />
        <text fill="currentColor" stroke="none" fontFamily="Archivo Variable, Archivo, sans-serif" fontWeight="800" fontSize="15">
          <textPath href="#stamp-ring" textLength="352" lengthAdjust="spacing">Open to work &#8226; Full-time from &#8226;</textPath>
        </text>
        <text x="80" y="90" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Archivo Variable, Archivo, sans-serif" fontWeight="900" fontSize="30" style={{ fontVariationSettings: "'wdth' 125" }}>
          2027
        </text>
      </g>
    </svg>
  );
}
