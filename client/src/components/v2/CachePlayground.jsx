import { useEffect, useRef, useState } from 'react';
import { CornerDownLeft, Database, Zap, Cpu } from 'lucide-react';
import { SEED_CACHE, THRESHOLD, lookup } from './cacheEngine';

const SUGGESTIONS = ['i forgot my password', 'can I get my money back?', 'how do I reset my email address', 'when will my order arrive'];

const MODEL_MS = 1200;

export default function CachePlayground() {
  const [cache, setCache] = useState(SEED_CACHE);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState({ requests: 0, hits: 0 });
  const inputRef = useRef(null);

  // Press "/" anywhere to jump into the demo
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ask = (text) => {
    const q = (text ?? query).trim();
    if (!q || busy) return;
    setQuery(q);
    const t0 = performance.now();
    const best = lookup(q, cache);
    const lookupMs = Math.max(0.1, performance.now() - t0);
    const hit = best && best.score >= THRESHOLD;

    setStats((s) => ({ requests: s.requests + 1, hits: s.hits + (hit ? 1 : 0) }));

    if (hit) {
      setResult({ q, best, hit: true, ms: lookupMs, stage: 'done' });
      return;
    }

    setBusy(true);
    setResult({ q, best, hit: false, ms: lookupMs, stage: 'model' });
    setTimeout(() => {
      const answer = 'In Recura this request goes to OpenAI, Claude or Gemini. In this demo the question is now stored, so ask it again in different words.';
      setCache((c) => [{ q, a: `The model's earlier answer to "${q}", returned from cache instead of paying for a new call.`, fresh: true }, ...c.map((e) => ({ ...e, fresh: false }))]);
      setResult({ q, best, hit: false, ms: MODEL_MS, stage: 'stored', answer });
      setBusy(false);
    }, MODEL_MS);
  };

  const pct = result?.best ? Math.round(result.best.score * 100) : 0;

  return (
    <div className="playground">
      {/* Window bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 font-mono text-xs text-neutral-400">recura · semantic cache</span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] text-neutral-500">{cache.length} cached answers</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px]">
        <div className="p-5 sm:p-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask();
            }}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/30 px-4 py-3 focus-within:border-emerald-400/70"
          >
            <span className="font-mono text-emerald-400" aria-hidden="true">&gt;</span>
            <label htmlFor="cache-q" className="sr-only">Ask a support question</label>
            <input
              id="cache-q"
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a support question in your own words"
              autoComplete="off"
              aria-keyshortcuts="/"
              className="flex-1 min-w-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 font-mono text-sm sm:text-base text-white placeholder:text-neutral-500 outline-none"
            />
            <kbd className="hidden md:inline rounded border border-white/15 px-1.5 font-mono text-[10px] text-neutral-500" aria-hidden="true">/</kbd>
            <button
              type="submit"
              disabled={busy || !query.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-emerald-950 disabled:opacity-40"
            >
              Send <CornerDownLeft size={13} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                disabled={busy}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-neutral-300 hover:border-emerald-400/50 hover:text-white disabled:opacity-40"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Result */}
          <div className="mt-6 min-h-[188px]" aria-live="polite">
            {!result && (
              <p className="font-mono text-sm leading-relaxed text-neutral-400">
                Ask anything a customer might type. If it means the same as a question already answered, Recura returns the saved answer without calling a model. Try a suggestion, then ask it again in different words.
              </p>
            )}

            {result && (
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] text-neutral-500">closest cached question</p>
                  <p className="mt-1 font-mono text-sm text-neutral-200">&ldquo;{result.best?.q}&rdquo;</p>
                </div>

                {/* Similarity meter with threshold tick */}
                <div>
                  <div className="flex items-baseline justify-between font-mono text-[11px] text-neutral-500">
                    <span>similarity</span>
                    <span>
                      <span className={result.hit ? 'text-emerald-300' : 'text-amber-300'}>{(result.best?.score ?? 0).toFixed(2)}</span>
                      {' '}/ threshold {THRESHOLD.toFixed(2)}
                    </span>
                  </div>
                  <div className="relative mt-2 h-2.5 rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ${result.hit ? 'bg-emerald-400' : 'bg-amber-400'}`}
                      style={{ width: `${pct}%` }}
                    />
                    <span className="absolute -top-1 h-4.5 w-px bg-white" style={{ left: `${THRESHOLD * 100}%`, height: '18px' }} aria-hidden="true" />
                  </div>
                </div>

                {result.hit ? (
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4">
                    <p className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
                      <Zap size={14} aria-hidden="true" /> CACHE HIT · {result.ms.toFixed(1)} ms · no model call
                    </p>
                    <p className="mt-2 text-sm text-neutral-200">{result.best.a}</p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4">
                    <p className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-300">
                      <Cpu size={14} aria-hidden="true" />
                      {result.stage === 'model' ? 'CACHE MISS · asking the model…' : `CACHE MISS · model answered in ~${(MODEL_MS / 1000).toFixed(1)} s · saved to cache`}
                    </p>
                    <p className="mt-2 text-sm text-neutral-300">
                      {result.stage === 'model' ? 'Too different from anything cached, so this one costs a model call.' : result.answer}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Cache contents */}
        <aside className="border-t lg:border-t-0 lg:border-l border-white/10 p-5 sm:p-6">
          <p className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
            <Database size={13} aria-hidden="true" /> cache
          </p>
          <ul className="mt-3 space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {cache.map((e) => (
              <li
                key={e.q}
                className={`rounded-lg px-3 py-2 font-mono text-[11px] leading-snug ${e.fresh ? 'bg-emerald-400/15 text-emerald-200' : result?.hit && result.best?.q === e.q ? 'bg-white/10 text-white' : 'text-neutral-400'}`}
              >
                {e.q}
              </li>
            ))}
          </ul>
          <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 font-mono">
            <div>
              <dt className="text-[10px] text-neutral-500">asked</dt>
              <dd className="text-lg text-white">{stats.requests}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-neutral-500">hits</dt>
              <dd className="text-lg text-emerald-300">{stats.hits}</dd>
            </div>
            <div>
              <dt className="text-[10px] text-neutral-500">saved</dt>
              <dd className="text-lg text-white">{stats.hits}</dd>
            </div>
          </dl>
          <p className="mt-1 font-mono text-[10px] text-neutral-500">model calls saved this visit</p>
        </aside>
      </div>

      {/* The maths, plus an honest footnote */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10 px-5 py-3">
        <p className="font-serif italic text-neutral-300 text-sm">
          hit ⇔ cos θ = <span className="not-italic">a·b</span> ⁄ (‖a‖ ‖b‖) ≥ τ
        </p>
        <p className="text-[11px] text-neutral-500">
          Runs in your browser with simple word vectors. Recura uses real embeddings and τ = 0.85.
        </p>
      </div>
    </div>
  );
}
