import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { Move3d } from 'lucide-react';
import { LAYERS } from '../../data/stack';

const StackScene = lazy(() => import('./StackScene'));

/** True when there is a real GPU. Software WebGL is too slow to animate, so it gets the still picture. */
function hasFastWebGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}

/**
 * A CAD-style viewport in the hero. Inside: my stack as a live 3D model.
 * The list under it names each layer; hovering either one highlights the other.
 */
export default function HeroViewport({ className = '' }) {
  const [mount, setMount] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(-1);
  const api = useRef(null);

  // Start the 3D after the page has painted, so it never delays the first view
  useEffect(() => {
    if (!hasFastWebGL()) { setFailed(true); return undefined; }
    const go = () => setMount(true);
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(go, { timeout: 1200 }) : window.setTimeout(go, 300);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : window.clearTimeout(id));
  }, []);

  const onHover = useCallback((i) => setActive(i), []);
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  const pin = (i) => {
    setActive(i);
    api.current?.highlight(i);
  };

  const layer = active >= 0 ? LAYERS[active] : null;

  return (
    <figure className={`viewport ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-emerald-200/70">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-marker" aria-hidden="true" />
          stack.3d · how I build
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <Move3d size={13} aria-hidden="true" /> drag to turn · hover a layer
        </span>
      </div>

      <div className="relative h-[340px] sm:h-[420px] lg:h-[460px]">
        {/* Still picture of the same model: shown while the 3D loads, and kept when there is no GPU */}
        <img
          src="/stack-poster.webp"
          alt=""
          aria-hidden="true"
          width="864"
          height="692"
          decoding="async"
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${ready && !failed ? 'opacity-0' : 'opacity-100'}`}
        />
        {!failed && mount && (
          <Suspense fallback={null}>
            <StackScene api={api} onHover={onHover} onReady={onReady} onFail={onFail} />
          </Suspense>
        )}
        <span className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] leading-4 text-emerald-200/45" aria-hidden="true">
          cam 10 · 10.5 · 10<br />fov 30°
        </span>
      </div>

      <figcaption className="border-t border-white/10 px-4 py-3">
        <ul className="flex flex-wrap gap-1.5" aria-label="Layers of my stack">
          {LAYERS.map((l, i) => (
            <li key={l.id}>
              <button
                type="button"
                onMouseEnter={() => pin(i)}
                onMouseLeave={() => pin(-1)}
                onFocus={() => pin(i)}
                onBlur={() => pin(-1)}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active === i ? 'border-marker bg-marker text-ink' : 'border-white/15 text-emerald-50/85 hover:border-marker/70'
                }`}
              >
                <span className="mr-1 font-mono text-[10px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
                {l.name}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 min-h-[2.5rem] text-sm leading-snug text-emerald-50/80" aria-live="polite">
          {layer ? (
            <>
              <span className="font-semibold text-white">{layer.does}:</span> {layer.tools.map((t) => t.name).join(', ')}
            </>
          ) : (
            'A request starts at the top and falls through each layer. These are the tools I use at each one.'
          )}
        </p>
      </figcaption>
    </figure>
  );
}
