import { Github, ArrowUpRight, ArrowUp } from 'lucide-react';
import Tile, { SectionHeading } from './Tile';
import { PROJECTS, MORE_PROJECTS } from '../../data/premiumSections';
import RahatDemo from './demos/RahatDemo';
import BhoomiDemo from './demos/BhoomiDemo';
import QuicMedShowcase from './demos/QuicMedShowcase';

const DEMOS = { rahat: RahatDemo, bhoomi: BhoomiDemo, doctor: QuicMedShowcase };

function RecuraVisual() {
  return (
    <div className="playground h-full flex flex-col">
      <div className="relative flex-1 min-h-[240px]">
        <img src="/projects/recura.svg" alt="Recura request pipeline and benchmark numbers" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
      </div>
      <a href="#hero" className="flex items-center justify-center gap-1.5 border-t border-white/10 px-5 py-3 text-xs text-emerald-300 hover:text-white">
        <ArrowUp size={13} aria-hidden="true" /> Try the live cache demo at the top of the page
      </a>
    </div>
  );
}

function CaseStudy({ project, index }) {
  const Demo = DEMOS[project.id];
  const flip = index % 2 === 1;

  return (
    <article className="grid gap-6 lg:grid-cols-2 lg:gap-10 items-stretch py-10 first:pt-0 border-b border-slate-200 dark:border-neutral-800 last:border-0">
      <div className={`flex flex-col ${flip ? 'lg:order-2' : ''}`}>
        <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{project.categories.join(' · ')}</p>
        <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{project.problem}</p>

        <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
          {project.outcomes.map((o) => (
            <li key={o} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>{o}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 8).map((t) => (
            <li key={t} className="chip chip-sm">{t}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
              <Github size={15} aria-hidden="true" /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
              {project.liveLabel || 'Open live app'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className={flip ? 'lg:order-1' : ''}>{Demo ? <Demo /> : <RecuraVisual />}</div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="projects-title"
          title="Projects"
          intro="Each project has a small working demo next to it. Try them: they run right here in the page."
        />

        <div>
          {PROJECTS.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>

        <h3 className="mt-16 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">More things I have built</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_PROJECTS.map((p) => (
            <Tile key={p.name} as="a" href={p.url} target="_blank" rel="noopener noreferrer" className="p-6 flex flex-col group">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-slate-900 dark:text-white">{p.name}</p>
                <ArrowUpRight size={16} className="shrink-0 text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">{p.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li key={t} className="chip chip-sm">{t}</li>
                ))}
              </ul>
            </Tile>
          ))}
        </div>
      </div>
    </section>
  );
}
