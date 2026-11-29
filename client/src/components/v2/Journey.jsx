import { ArrowUpRight, GitPullRequest, GitMerge } from 'lucide-react';
import Tile, { SectionHeading } from './Tile';
import { TechChip } from './Sheet';
import { TIMELINE_DATA, OPEN_SOURCE_DATA, CODING_PROFILES, ACHIEVEMENTS_DATA } from '../../data/premiumSections';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="experience-title" title="Experience and education" note="Summer 2026 at Polluxa" />
        <ol className="space-y-4">
          {TIMELINE_DATA.map((item) => (
            <li key={item.id}>
              <Tile className="p-6 sm:p-7 grid sm:grid-cols-[180px_1fr] gap-x-8 gap-y-3">
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  <p>{item.period}</p>
                  <p className="mt-1">{item.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {item.role} <span className="text-slate-400 dark:text-slate-500 font-normal">at</span> {item.org}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 border border-ink bg-marker dark:border-marker" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((t) => (
                      <TechChip key={t} name={t} small />
                    ))}
                  </ul>
                </div>
              </Tile>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OpenSource() {
  const rows = OPEN_SOURCE_DATA.contributions.flatMap((c) =>
    c.pullRequests.map((pr) => ({ ...pr, repo: c.name, repoUrl: c.repoUrl }))
  );

  return (
    <section id="open-source" aria-labelledby="oss-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="oss-title"
          title="Open source"
          intro="Pull requests in other projects, plus Recura, which I maintain."
        />
        <Tile className="divide-y divide-slate-200 dark:divide-neutral-800">
          {rows.map((r) => (
            <a
              key={r.number}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 p-5 sm:px-7 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
            >
              <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${r.status === 'Merged' ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-slate-100 text-slate-700 dark:bg-neutral-800 dark:text-slate-300'}`}>
                {r.status === 'Merged' ? <GitMerge size={13} aria-hidden="true" /> : <GitPullRequest size={13} aria-hidden="true" />}
                {r.status === 'Merged' ? 'Merged' : 'In review'}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 sm:w-56 shrink-0">{r.repo} #{r.number}</span>
              <span className="flex-1 text-sm text-slate-800 dark:text-slate-200">{r.title}</span>
              <ArrowUpRight size={16} className="hidden sm:block text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
            </a>
          ))}
          <a
            href="https://github.com/Prm01/recura"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 p-5 sm:px-7 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
          >
            <span className="inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-slate-900 text-white dark:bg-white dark:text-slate-900">Maintainer</span>
            <span className="text-sm text-slate-500 dark:text-slate-400 sm:w-56 shrink-0">Prm01/recura</span>
            <span className="flex-1 text-sm text-slate-800 dark:text-slate-200">Review issues and pull requests from other developers; MIT licensed.</span>
            <ArrowUpRight size={16} className="hidden sm:block text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
          </a>
        </Tile>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="achievements-title" title="Problem solving and recognition" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CODING_PROFILES.map((p) => (
            <Tile key={p.id} as="a" href={p.url} target="_blank" rel="noopener noreferrer" className="p-6 group">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-900 dark:text-white">{p.platform}</p>
                <ArrowUpRight size={16} className="text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">@{p.handle}</p>
            </Tile>
          ))}
          {ACHIEVEMENTS_DATA.map((a) => (
            <Tile key={a.id} className="p-6">
              <p className="font-semibold text-slate-900 dark:text-white">{a.title}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a.description}</p>
            </Tile>
          ))}
        </div>
      </div>
    </section>
  );
}
