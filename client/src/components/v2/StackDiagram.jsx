import { useMemo, useState } from 'react';
import { ArrowUpRight, Cloud, MapPin, MousePointerClick } from 'lucide-react';
import { SectionHeading } from './Tile';
import { TechIcon } from './Sheet';
import { LAYERS } from '../../data/stack';

const FALLBACK = { Leaflet: MapPin, AWS: Cloud, Playwright: MousePointerClick };

function ToolIcon({ tool, className }) {
  const Fallback = FALLBACK[tool.name];
  if (Fallback) return <Fallback className={className} aria-hidden="true" />;
  return <TechIcon name={tool.icon || tool.name} className={className} />;
}

/** Arrow between two layers, with a packet travelling along it */
function Connector() {
  return (
    <div className="relative flex shrink-0 items-center justify-center py-1 lg:w-8 lg:py-0" aria-hidden="true">
      {/* vertical on phones, horizontal on wide screens */}
      <span className="block h-6 w-px bg-ink/50 dark:bg-emerald-400/40 lg:h-px lg:w-full" />
      <span className="absolute bottom-0 h-0 w-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-ink/60 dark:border-t-emerald-400/60 lg:bottom-auto lg:right-0 lg:border-y-[5px] lg:border-l-[6px] lg:border-r-0 lg:border-y-transparent lg:border-l-ink/60 lg:border-t-transparent dark:lg:border-l-emerald-400/60" />
      <span className="packet absolute h-1.5 w-1.5 rounded-full bg-marker ring-2 ring-ink/70" />
    </div>
  );
}

/** The five layers as 3D slabs; the picked one lifts out, like an exploded drawing */
function Stack3D({ active }) {
  const order = [...LAYERS].reverse(); // ops at the bottom, interface on top
  return (
    <div className="stack3d relative mx-auto h-64 w-56" aria-hidden="true">
      <div className="stack3d-scene absolute inset-x-12 bottom-4 top-28">
        {order.map((l, i) => {
          const on = l.id === active;
          // the picked slab slides out like a drawer, so it never collides with the one above
          const t = on ? `translateZ(${i * 36}px) translateX(-40px) translateY(40px)` : `translateZ(${i * 36}px)`;
          return (
            <div
              key={l.id}
              className={`slab grid place-items-center rounded-md border-2 ${on ? 'border-marker bg-marker' : 'border-emerald-400/60 bg-[#12291f]/80'}`}
              style={{ transform: t, boxShadow: on ? '0 0 34px rgba(242,194,48,0.5)' : '0 5px 0 rgba(0,0,0,0.45)' }}
            >
              <span className={`display text-[10px] font-extrabold ${on ? 'text-ink' : 'text-emerald-200'}`}>{l.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Where the picked tool was used */
function Evidence({ layer, tool, projects, className }) {
  return (
    <div className={`playground gap-6 p-6 sm:p-8 lg:grid-cols-[260px_1fr] ${className}`} aria-live="polite">
      <div>
        <Stack3D active={layer.id} />
        <p className="mt-2 text-xs text-emerald-300/80">{layer.name} layer</p>
        <p className="display mt-1 flex items-center gap-3 text-3xl font-black text-white">
          <ToolIcon tool={tool} className="h-7 w-7 text-marker" />
          {tool.name}
        </p>
        <p className="mt-3 text-sm text-neutral-400">
          Used in {projects} {projects === 1 ? 'project' : 'projects'}
        </p>
      </div>
      <ul className="space-y-3">
        {tool.used.map(([project, what, href]) => (
          <li key={project + what}>
            <a href={href} className="group grid gap-x-4 gap-y-0.5 rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-marker/60 sm:grid-cols-[150px_1fr_auto]">
              <span className="font-semibold text-marker">{project}</span>
              <span className="text-sm text-neutral-200">{what}</span>
              <ArrowUpRight size={15} className="hidden text-neutral-500 group-hover:text-marker sm:block" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StackDiagram() {
  const [picked, setPicked] = useState({ layer: 'services', tool: 'Go' });
  const layer = LAYERS.find((l) => l.id === picked.layer);
  const tool = layer.tools.find((t) => t.name === picked.tool);
  const projects = useMemo(() => new Set(tool.used.map((u) => u[0])).size, [tool]);
  const total = LAYERS.reduce((n, l) => n + l.tools.length, 0);

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="stack-title"
          title="How I build"
          intro={`My stack laid out the way a request moves through a system: ${total} tools across five layers. Pick any tool to see where I used it.`}
          note="Every tool links to real work"
        />

        <div className="flex flex-col lg:flex-row lg:items-stretch">
          {LAYERS.map((l, i) => (
            <div key={l.id} className="contents">
              {i > 0 && <Connector />}
              <div className={`tile flex-1 p-4 ${picked.layer === l.id ? "!border-ink dark:!border-marker/70" : ""}`}>
                <p className="display text-lg font-extrabold leading-tight text-ink dark:text-white">{l.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{l.does}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5 lg:flex-col">
                  {l.tools.map((t) => {
                    const on = picked.tool === t.name && picked.layer === l.id;
                    return (
                      <li key={t.name}>
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setPicked({ layer: l.id, tool: t.name })}
                          className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-1.5 text-left text-sm font-medium transition-colors ${
                            on
                              ? 'border-ink bg-ink text-white dark:border-marker dark:bg-marker dark:text-ink'
                              : 'border-ink/15 bg-white text-slate-700 hover:border-ink/50 dark:border-emerald-400/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-emerald-400/50'
                          }`}
                        >
                          <ToolIcon tool={t} className={`h-4 w-4 shrink-0 ${on ? 'text-marker dark:text-ink' : 'text-ink/70 dark:text-emerald-300'}`} />
                          {t.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {picked.layer === l.id && <Evidence layer={layer} tool={tool} projects={projects} className="mt-3 grid lg:hidden" />}
            </div>
          ))}
        </div>

        <Evidence layer={layer} tool={tool} projects={projects} className="mt-6 hidden lg:grid" />
      </div>
    </section>
  );
}
