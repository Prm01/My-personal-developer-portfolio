import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './Tile';

// One request's path through Recura. Each step is a stage in the gateway.
// Figures are from the Recura benchmark and README.
const STEPS = [
  {
    node: 'limit',
    title: 'Rate limit first',
    body: 'Every request takes a token from a Redis token bucket. A burst from one client slows that client down instead of taking the gateway with it.',
    figure: 'Redis',
    caption: 'token-bucket limits, tested on a real Redis',
  },
  {
    node: 'cache',
    title: 'Same meaning, saved answer',
    body: 'The question is turned into an embedding and compared with questions already answered. If it is close enough, the saved answer goes back without calling a model.',
    figure: '70.5%',
    caption: 'of 2,000 requests answered from cache, 0 wrong',
  },
  {
    node: 'cache',
    title: 'Choosing "close enough"',
    body: 'A looser threshold hits the cache more often but starts giving people answers to a different question. A sweep settled on 0.85.',
    figure: '0.85',
    caption: 'similarity threshold; at 0.50, 1 in 8 answers were wrong',
  },
  {
    node: 'cache',
    title: 'Some things are never cached',
    body: 'The cache is partitioned per tenant, and anything that looks like an OTP, card number or UPI ID skips it entirely.',
    figure: 'Bypass',
    caption: 'OTPs, card numbers and UPI IDs never touch the cache',
  },
  {
    node: 'coalesce',
    title: 'Identical requests share one call',
    body: 'When many people ask the same thing at once, the first request goes to the model and the rest wait for its answer.',
    figure: '268 → 134',
    caption: 'model calls for 200 simultaneous requests on an empty cache',
  },
  {
    node: 'route',
    title: 'One provider down is not an outage',
    body: 'Circuit breakers watch each provider. When one fails, traffic moves to the next instead of returning errors.',
    figure: '3',
    caption: 'providers behind one API: OpenAI, Claude and Gemini',
  },
];

const NODES = [
  { id: 'client', label: 'Your app' },
  { id: 'limit', label: 'Rate limit' },
  { id: 'cache', label: 'Semantic cache' },
  { id: 'coalesce', label: 'Coalesce' },
  { id: 'route', label: 'Router' },
];

function Pipeline({ active, step }) {
  const activeIndex = NODES.findIndex((n) => n.id === active);
  return (
    <div className="playground flex h-full flex-col p-6 sm:p-8">
      <p className="font-mono text-xs text-emerald-300/80">recura: one request</p>

      <ol className="relative mt-6 flex flex-1 flex-col justify-between gap-2">
        {/* the wire, filled up to the active stage */}
        <span className="absolute bottom-5 left-[15px] top-5 w-0.5 bg-white/10" aria-hidden="true" />
        <span
          className="absolute left-[15px] top-5 w-0.5 bg-marker transition-[height] duration-500 ease-out"
          style={{ height: `calc((100% - 2.5rem) * ${activeIndex / (NODES.length - 1)})` }}
          aria-hidden="true"
        />
        {NODES.map((n, i) => {
          const on = n.id === active;
          const passed = i < activeIndex;
          return (
            <li key={n.id} className="relative flex items-center gap-4">
              <span
                className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-md border-2 font-mono text-xs transition-all duration-300 ${
                  on ? 'scale-110 border-marker bg-marker text-ink' : passed ? 'border-marker/70 bg-[#0b1713] text-marker' : 'border-white/20 bg-[#0b1713] text-white/40'
                }`}
              >
                {i + 1}
              </span>
              <span className={`text-base font-semibold transition-colors duration-300 ${on ? 'text-white' : passed ? 'text-white/70' : 'text-white/35'}`}>{n.label}</span>
              {n.id === 'route' && (
                <span className={`ml-auto flex gap-1.5 font-mono text-[11px] transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-40'}`}>
                  {['OpenAI', 'Claude', 'Gemini'].map((p) => (
                    <span key={p} className="rounded border border-white/15 px-1.5 py-0.5 text-white/80">{p}</span>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-8 border-t border-white/10 pt-6" aria-live="polite">
        <p key={step.figure} className="display animate-[figure_0.5s_ease-out] text-5xl font-black leading-none text-marker sm:text-6xl">{step.figure}</p>
        <p className="mt-2 text-sm text-neutral-300">{step.caption}</p>
      </div>
    </div>
  );
}

export default function RecuraStory() {
  const [index, setIndex] = useState(0);
  const refs = useRef([]);

  // The step closest to the middle of the screen is the active one
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setIndex(Number(e.target.dataset.i));
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = STEPS[index];

  return (
    <section id="inside-recura" aria-labelledby="recura-story-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="recura-story-title"
          title="Inside Recura"
          intro="What happens to one request on its way through the gateway. Scroll, and follow it."
          note="The numbers come from the Recura benchmark"
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16">
          <ol>
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => (refs.current[i] = el)}
                data-i={i}
                className="flex flex-col justify-center py-8 first:pt-0 lg:min-h-[46vh] lg:py-6"
              >
                <div className={`relative border-l-4 pl-6 transition-colors duration-300 ${i === index ? 'border-marker' : 'border-ink/15 dark:border-emerald-400/15'}`}>
                  <span
                    className={`display block text-5xl font-black leading-none transition-colors duration-300 ${i === index ? 'extrude-sm text-ink dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                    {NODES.find((n) => n.id === s.node).label}
                  </p>
                  <h3 className={`display mt-1 text-2xl font-extrabold leading-tight transition-colors duration-300 sm:text-3xl ${i === index ? 'text-ink dark:text-white' : 'text-ink/70 dark:text-white/60'}`}>
                    {s.title}
                  </h3>
                  <p className={`mt-3 max-w-lg text-lg leading-relaxed transition-colors duration-300 ${i === index ? 'text-slate-700 dark:text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>{s.body}</p>
                  {/* phones get the figure inline, since the diagram is not pinned there */}
                  <p className="mt-4 lg:hidden">
                    <span className="display text-3xl font-black text-ink dark:text-marker">{s.figure}</span>
                    <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">{s.caption}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[16vh] h-[64vh] min-h-[480px] [perspective:1400px]">
              <div className="story-panel h-full">
                <Pipeline active={step.node} step={step} />
              </div>
            </div>
          </div>
        </div>

        <a href="https://github.com/Prm01/recura" target="_blank" rel="noopener noreferrer" className="btn-secondary mt-10">
          Read the code on GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
