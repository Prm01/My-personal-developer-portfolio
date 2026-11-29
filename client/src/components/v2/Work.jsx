import { useState } from 'react';
import { useCountUp } from '../../lib/useCountUp';
import { Github, ArrowUpRight, ArrowUp, ChevronDown } from 'lucide-react';
import Tile, { SectionHeading } from './Tile';
import { CropMarks, Note, TechChip } from './Sheet';
import Tilt from './Tilt';
import { PROJECTS, MORE_PROJECTS } from '../../data/premiumSections';
import RahatDemo from './demos/RahatDemo';
import BhoomiDemo from './demos/BhoomiDemo';
import QuicMedShowcase from './demos/QuicMedShowcase';

const DEMOS = { rahat: RahatDemo, bhoomi: BhoomiDemo, doctor: QuicMedShowcase };

// Key numbers per project, shown like dimensions on a drawing
const METRICS = {
  recura: [['70.5%', 'answered from cache'], ['0', 'wrong answers in 2,000'], ['268→134', 'model calls in a spike']],
  rahat: [['290', 'Delhi wards covered'], ['15 min', 'refresh interval'], ['35', 'end-to-end tests']],
  bhoomi: [['92%', 'field accuracy'], ['<1 min', 'per record, was ~15']],
  doctor: [['50→1', 'simultaneous bookings, one winner'], ['3', 'apps: patient, doctor, admin']],
};

function Metrics({ items }) {
  return (
    <dl className={`mt-5 grid overflow-hidden rounded-md border border-ink/25 bg-white/80 dark:border-emerald-400/20 dark:bg-white/[0.03] ${items.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
      {items.map(([value, label], i) => (
        <Metric key={label} value={value} label={label} first={i === 0} />
      ))}
    </dl>
  );
}

function Metric({ value, label, first }) {
  const [ref, shown] = useCountUp(value);
  return (
    <div className={`px-3 py-3 sm:px-4 ${first ? '' : 'border-l border-ink/20 dark:border-emerald-400/15'}`}>
      <dt className="sr-only">{label}</dt>
      <dd ref={ref} className="display text-xl font-black leading-none tabular-nums text-ink sm:text-2xl dark:text-white" aria-label={value}>{shown}</dd>
      <dd className="mt-1.5 text-xs leading-snug text-slate-500 dark:text-slate-400">{label}</dd>
    </div>
  );
}

function Details({ items }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, 3);
  return (
    <>
      <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
        {shown.map((o) => (
          <li key={o} className="flex gap-2.5">
            <span className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 border border-ink bg-marker dark:border-marker" aria-hidden="true" />
            <span>{o}</span>
          </li>
        ))}
      </ul>
      {items.length > 3 && (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-3 inline-flex w-fit items-center gap-1 text-sm font-semibold text-ink underline decoration-marker decoration-2 underline-offset-4 dark:text-emerald-300">
          {open ? 'Show less' : `Show all ${items.length} details`}
          <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      )}
    </>
  );
}

// One handwritten margin note per project: the result worth remembering
const NOTES = {
  recura: '200 identical requests, half the model calls',
  rahat: "All 290 of Delhi's wards, every 15 minutes",
  bhoomi: 'About 15 minutes per record, now under 1',
  doctor: '50 bookings at once, exactly 1 wins',
};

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
    <article id={`project-${project.id}`} className="scroll-mt-24 grid gap-8 lg:grid-cols-2 lg:gap-14 items-stretch py-14 first:pt-0 border-b border-dashed border-ink/25 dark:border-emerald-400/20 last:border-0">
      <div className={`flex flex-col ${flip ? 'lg:order-2' : ''}`}>
        <ul className="flex flex-wrap gap-1.5" aria-label="Project type">
          {project.categories.map((c) => (
            <li key={c} className="rounded-sm bg-ink px-2 py-0.5 text-xs font-semibold text-white dark:bg-emerald-400/15 dark:text-emerald-300">{c}</li>
          ))}
        </ul>
        <h3 className="display mt-3 text-2xl sm:text-[2rem] font-extrabold leading-tight text-ink dark:text-white">{project.title}</h3>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{project.problem}</p>

        {METRICS[project.id] && <Metrics items={METRICS[project.id]} />}
        <Details items={project.outcomes} />

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 8).map((t) => (
            <TechChip key={t} name={t} small />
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

      <div className={`flex flex-col ${flip ? 'lg:order-1' : ''}`}>
        {NOTES[project.id] && (
          <Note arrow={flip ? 'down-left' : 'down-right'} arrowFirst={flip} className={`mb-2 ${flip ? 'self-end' : 'self-start'}`}>
            {NOTES[project.id]}
          </Note>
        )}
        <CropMarks className={project.id === 'doctor' ? '' : 'flex-1'}>
          <Tilt className="h-full">{Demo ? <Demo /> : <RecuraVisual />}</Tilt>
        </CropMarks>
      </div>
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
          note="The demos run right here, no sign-up"
        />

        <div>
          {PROJECTS.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} />
          ))}
        </div>

        <h3 className="display mt-16 text-2xl font-extrabold text-ink dark:text-white">More things I have built</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_PROJECTS.map((p) => (
            <Tile key={p.name} as="a" href={p.url} target="_blank" rel="noopener noreferrer" className="flip-in p-6 flex flex-col group">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-slate-900 dark:text-white">{p.name}</p>
                <ArrowUpRight size={16} className="shrink-0 text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">{p.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <TechChip key={t} name={t} small />
                ))}
              </ul>
            </Tile>
          ))}
        </div>
      </div>
    </section>
  );
}
