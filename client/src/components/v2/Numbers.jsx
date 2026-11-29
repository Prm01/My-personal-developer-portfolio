import { PROJECTS, MORE_PROJECTS, OPEN_SOURCE_DATA } from '../../data/premiumSections';
import { LAYERS } from '../../data/stack';
import { useCountUp } from '../../lib/useCountUp';
import { Ruler } from './Sheet';

// Every figure is computed from the data on this page or quoted from a project
const merged = OPEN_SOURCE_DATA.contributions.flatMap((c) => c.pullRequests).filter((p) => p.status === 'Merged').length;
const STATS = [
  [`${PROJECTS.length + MORE_PROJECTS.length}`, 'projects built', 'from LLM gateways to flood warnings'],
  [`${LAYERS.reduce((n, l) => n + l.tools.length, 0)}`, 'tools used in real work', 'each one linked to a project'],
  [`${merged}`, 'open-source PRs merged', 'Learning Unlimited and Neutralinojs'],
  ['500+', 'problems solved', 'data structures and algorithms'],
  ['70.5%', 'answered from cache', 'Recura, with 0 wrong answers'],
  ['290', 'wards watched', 'Rahat, refreshed every 15 minutes'],
];

function Stat({ value, label, note }) {
  const [ref, shown] = useCountUp(value, 1200);
  return (
    <div className="group relative border-t-2 border-marker/70 pt-4 [transform-style:preserve-3d]">
      <p ref={ref} aria-label={value} className="display text-5xl font-black leading-none tabular-nums text-white transition-transform duration-300 group-hover:[transform:translateZ(30px)] sm:text-6xl">
        {shown}
      </p>
      <p className="mt-3 font-semibold text-marker">{label}</p>
      <p className="mt-1 text-sm text-slate-400">{note}</p>
    </div>
  );
}

/** Dark band of figures standing on a 3D grid floor */
export default function Numbers() {
  return (
    <section aria-labelledby="numbers-title" className="dark relative overflow-hidden bg-[#0b1713] px-4 py-24 sm:px-6 lg:px-8">
      {/* the floor: a grid plane tilted away from the viewer */}
      <div className="floor pointer-events-none absolute inset-x-[-60%] bottom-0 h-[85%]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(242,194,48,0.12),transparent_70%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl">
        <h2 id="numbers-title" className="wipe-in display text-3xl font-black leading-none text-white sm:text-5xl">By the numbers</h2>
        <Ruler className="mt-4" />
        <div className="mt-14 grid gap-x-10 gap-y-12 [perspective:900px] sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map(([v, l, n]) => (
            <Stat key={l} value={v} label={l} note={n} />
          ))}
        </div>
      </div>
    </section>
  );
}
