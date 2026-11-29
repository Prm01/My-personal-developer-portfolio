import { ArrowUpRight, GitPullRequest, GitMerge, Award, GraduationCap, Palette, Wrench } from 'lucide-react';
import { siCodechef, siCodeforces, siGeeksforgeeks } from 'simple-icons';
import Tile, { SectionHeading } from './Tile';
import { TechChip } from './Sheet';
import { TIMELINE_DATA, OPEN_SOURCE_DATA, CODING_PROFILES, ACHIEVEMENTS_DATA } from '../../data/premiumSections';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="experience-title" title="Experience and education" note="Summer 2026 at Polluxa" />
        <ol className="relative">
          {/* the scale the entries hang from */}
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-ink/30 dark:bg-emerald-400/25 sm:left-[183px]" aria-hidden="true" />
          {TIMELINE_DATA.map((item) => (
            <li key={item.id} className="relative grid gap-3 pb-8 pl-8 last:pb-0 sm:grid-cols-[160px_1fr] sm:gap-12 sm:pl-0">
              <span className="absolute left-0 top-2 h-[15px] w-[15px] rotate-45 border-2 border-ink bg-marker dark:border-marker sm:left-[176px]" aria-hidden="true" />
              <div className="sm:pt-1 sm:text-right">
                <p className="display text-lg font-extrabold leading-tight text-ink dark:text-white">{item.period.replace(' – ', ' to ')}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
              </div>
              <Tile className="p-6 sm:p-7">
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
                <h3 className="display mt-1 text-xl sm:text-2xl font-extrabold leading-tight text-ink dark:text-white">{item.org}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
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
  const merged = rows.filter((r) => r.status === 'Merged').length;
  const open = rows.length - merged;
  const orgs = OPEN_SOURCE_DATA.contributions.length;

  return (
    // The "dark" class switches everything inside to the blueprint palette
    <section id="open-source" aria-labelledby="oss-title" className="dark blueprint relative py-20 px-4 sm:px-6 lg:px-8 text-slate-100">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="oss-title"
          title="Open source"
          intro="Pull requests in other people's projects, plus Recura, which I maintain."
          note="Real reviews, real merges"
        />

        <dl className="mb-8 grid grid-cols-3 overflow-hidden rounded-md border border-emerald-400/25 sm:max-w-xl">
          {[[merged, 'merged'], [open, 'in review'], [orgs, 'organizations']].map(([n, label], i) => (
            <div key={label} className={`px-4 py-3 ${i ? 'border-l border-emerald-400/20' : ''}`}>
              <dt className="sr-only">{label}</dt>
              <dd className="display text-3xl font-black text-marker">{n}</dd>
              <dd className="text-xs text-slate-400">{label}</dd>
            </div>
          ))}
        </dl>

        <ol className="relative space-y-3">
          <span className="absolute bottom-6 left-[19px] top-6 w-px bg-emerald-400/25" aria-hidden="true" />
          {rows.map((r) => (
            <li key={r.number} className="relative">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[40px_1fr] items-start gap-x-4 sm:grid-cols-[40px_220px_1fr_auto]">
                <span className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border-2 ${r.status === 'Merged' ? 'border-marker bg-[#0b1713] text-marker' : 'border-emerald-400/50 bg-[#0b1713] text-emerald-300'}`}>
                  {r.status === 'Merged' ? <GitMerge size={17} aria-hidden="true" /> : <GitPullRequest size={17} aria-hidden="true" />}
                </span>
                <span className="pt-1 sm:pt-2.5">
                  <span className="block font-mono text-sm text-emerald-300">{r.repo.replace(' (Learning Unlimited)', '')}</span>
                  <span className="block text-xs text-slate-400">#{r.number} · {r.status === 'Merged' ? 'merged' : 'in review'}</span>
                </span>
                <span className="col-start-2 mt-2 rounded-md border border-emerald-400/15 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors group-hover:border-marker/60 sm:col-start-auto sm:mt-0">
                  {r.title}
                </span>
                <ArrowUpRight size={16} className="mt-3 hidden text-slate-500 group-hover:text-marker sm:block" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="relative">
            <a href="https://github.com/Prm01/recura" target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[40px_1fr] items-start gap-x-4 sm:grid-cols-[40px_220px_1fr_auto]">
              <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border-2 border-marker bg-marker text-ink">
                <Wrench size={17} aria-hidden="true" />
              </span>
              <span className="pt-1 sm:pt-2.5">
                <span className="block font-mono text-sm text-emerald-300">Prm01/recura</span>
                <span className="block text-xs text-slate-400">maintainer</span>
              </span>
              <span className="col-start-2 mt-2 rounded-md border border-marker/40 bg-marker/10 px-4 py-3 text-sm text-slate-100 transition-colors group-hover:border-marker sm:col-start-auto sm:mt-0">
                I review issues and pull requests from other developers. MIT licensed.
              </span>
              <ArrowUpRight size={16} className="mt-3 hidden text-slate-500 group-hover:text-marker sm:block" aria-hidden="true" />
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}

const PLATFORM_ICONS = { codechef: siCodechef, codeforces: siCodeforces, geeksforgeeks: siGeeksforgeeks };
const AWARD_ICONS = [Award, GraduationCap, Palette];

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading id="achievements-title" title="Problem solving and recognition" note="500+ problems and counting" />

        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <Tile className="hatch flex flex-col justify-between p-6">
            <p className="text-sm text-slate-600 dark:text-slate-400">Problems solved</p>
            <p className="display mt-6 text-7xl font-black leading-none text-ink dark:text-white">500<span className="text-marker">+</span></p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Data structures, graphs, trees and dynamic programming</p>
          </Tile>
          <div className="grid gap-4 sm:grid-cols-3">
            {CODING_PROFILES.map((p) => {
              const icon = PLATFORM_ICONS[p.id];
              return (
                <Tile key={p.id} as="a" href={p.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col p-6">
                  <div className="flex items-center justify-between">
                    {icon && (
                      <svg viewBox="0 0 24 24" className="h-8 w-8 text-ink dark:text-emerald-300" fill="currentColor" aria-hidden="true">
                        <path d={icon.path} />
                      </svg>
                    )}
                    <ArrowUpRight size={16} className="text-slate-400 group-hover:text-ink dark:group-hover:text-marker" aria-hidden="true" />
                  </div>
                  <p className="display mt-6 text-lg font-extrabold text-ink dark:text-white">{p.platform}</p>
                  <p className="font-mono text-sm text-slate-500 dark:text-slate-400">@{p.handle}</p>
                </Tile>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {ACHIEVEMENTS_DATA.map((a, i) => {
            const Icon = AWARD_ICONS[i % AWARD_ICONS.length];
            return (
              <Tile key={a.id} className="p-6">
                <span className="grid h-10 w-10 place-items-center rounded-md border-2 border-ink bg-marker text-ink dark:border-marker">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="display mt-5 text-lg font-extrabold leading-tight text-ink dark:text-white">{a.title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a.description}</p>
              </Tile>
            );
          })}
        </div>
      </div>
    </section>
  );
}
