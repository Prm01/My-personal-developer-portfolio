import { Github, ArrowUpRight } from 'lucide-react';
import Tile, { SectionHeading } from './Tile';
import { PROJECTS } from '../../data/premiumSections';

function ProjectCard({ project, large }) {
  const outcomes = large ? project.outcomes : project.outcomes.slice(0, 2);
  const tech = project.techStack.slice(0, large ? 8 : 5);

  return (
    <Tile className={`overflow-hidden flex flex-col ${large ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''}`}>
      <div className={`relative bg-[#0b0f19] ${large ? 'lg:order-2 aspect-[16/9] lg:aspect-auto lg:min-h-[260px]' : 'aspect-[16/9]'}`}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full ${large ? 'object-contain' : 'object-cover object-top'}`}
        />
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.tagline}</p>

        <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {outcomes.map((o) => (
            <li key={o} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>{o}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <li key={t} className="chip chip-sm">{t}</li>
          ))}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
              <Github size={15} aria-hidden="true" /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">
              {project.liveLabel || 'Live demo'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Tile>
  );
}

export default function Work() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="projects-title"
          title="Projects"
          intro="Things I have built and shipped. Every number comes with how it was measured."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} large={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
