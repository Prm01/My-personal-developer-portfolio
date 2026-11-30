import { useState } from 'react';
import { ArrowUpRight, Play, Trophy, Users } from 'lucide-react';
import Tile, { SectionHeading } from './Tile';
import { Note, TechChip } from './Sheet';
import { HACKATHONS_DATA } from '../../data/premiumSections';

/** How far a team got: one diamond per round, filled up to `reached`. */
function Rounds({ rounds, reached, live, dark = false }) {
  return (
    <ol className="flex items-center" aria-label={`Reached ${rounds[reached - 1]} of ${rounds.length} rounds${live ? ', still running' : ''}`}>
      {rounds.map((r, i) => {
        const done = i < reached;
        const current = live && i === reached - 1;
        return (
          <li key={r} className="flex items-center">
            {i > 0 && (
              <span
                className={`h-[2px] w-8 sm:w-12 ${done ? (dark ? 'bg-marker' : 'bg-ink dark:bg-marker') : dark ? 'bg-white/20' : 'bg-ink/15 dark:bg-white/15'}`}
                aria-hidden="true"
              />
            )}
            <span className="flex flex-col items-center gap-1.5">
              <span
                className={`relative h-3.5 w-3.5 rotate-45 border-2 ${
                  done
                    ? dark ? 'border-marker bg-marker' : 'border-ink bg-marker dark:border-marker'
                    : dark ? 'border-white/30' : 'border-ink/25 dark:border-white/25'
                }`}
                aria-hidden="true"
              >
                {current && <span className="absolute inset-[-5px] animate-ping border border-marker motion-reduce:hidden" />}
              </span>
            </span>
            <span className={`ml-2 mr-1 text-xs ${done ? (dark ? 'text-white' : 'text-ink dark:text-white') : dark ? 'text-white/40' : 'text-slate-400'}`}>
              {r}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Poster first; the YouTube player only loads when someone presses play. */
function DemoVideo({ id, poster, title }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-md border border-white/15 bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play: ${title}`}>
          <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-60" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="flex items-center gap-2 rounded-md border-2 border-ink bg-marker px-4 py-2 text-sm font-bold text-ink shadow-[4px_4px_0_rgba(0,0,0,0.35)] transition-transform group-hover:-translate-y-0.5">
              <Play size={16} fill="currentColor" aria-hidden="true" /> Watch the demo
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

function LinkRow({ links, dark }) {
  if (!links?.length) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
      {links.map(([label, href]) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 underline decoration-2 underline-offset-4 ${dark ? 'text-white decoration-marker hover:text-marker' : 'text-ink decoration-marker hover:text-emerald-700 dark:text-white dark:hover:text-marker'}`}
        >
          {label}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

function Featured({ h }) {
  return (
    <Tile tone="dark" className="p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md border-2 border-marker bg-marker px-2.5 py-1 text-sm font-bold text-ink">
              <Trophy size={15} aria-hidden="true" /> {h.result}
            </span>
            <span className="text-sm text-white/70">{h.event} · {h.where}</span>
          </div>
          <h3 className="display mt-5 text-4xl font-black leading-none text-white sm:text-5xl">{h.project}</h3>
          <p className="mt-2 text-sm text-emerald-300">{h.track}</p>
          <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-white/85">{h.summary}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <Users size={15} aria-hidden="true" /> {h.role}, team {h.team}
          </p>
          <div className="mt-5">
            <Rounds rounds={h.rounds} reached={h.reached} dark />
          </div>
        </div>
        <div className="deck-3d min-w-0">
          {h.slides?.map((src, i) => (
            <img key={src} src={src} alt="" loading="lazy" decoding="async" className={`deck-slide deck-slide-${i}`} aria-hidden="true" />
          ))}
          <div className="deck-front">
            <DemoVideo id={h.video} poster={h.poster} title={`${h.project} demo, ${h.event}`} />
          </div>
          <Note arrow="up" arrowFirst className="mt-2 !text-marker">a real case from the finale demo</Note>
        </div>
      </div>

      <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-md border border-white/15 lg:grid-cols-4">
        {h.stats.map(([n, label], i) => (
          <div key={label} className={`px-4 py-4 ${i % 2 ? 'border-l border-white/10' : ''} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <dt className="sr-only">{label}</dt>
            <dd className="display text-3xl font-black leading-none text-marker">{n}</dd>
            <dd className="mt-2 text-xs leading-snug text-white/65">{label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <ul className="space-y-2 text-sm text-white/85">
          {h.built.map((b) => (
            <li key={b} className="flex gap-2.5">
              <span className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 bg-marker" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-1.5 lg:justify-end">
          {h.stack.map((t) => <TechChip key={t} name={t} small />)}
        </ul>
      </div>
      <LinkRow links={h.links} dark />
    </Tile>
  );
}

function Card({ h }) {
  return (
    <Tile className="flip-in flex flex-col p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="rounded-md border-2 border-ink bg-marker px-2 py-0.5 text-sm font-bold text-ink dark:border-marker">{h.result}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">{h.event} · {h.where}</span>
      </div>
      <h3 className="display mt-4 text-2xl font-extrabold leading-tight text-ink dark:text-white">{h.project}</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{h.team}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{h.summary}</p>
      {h.proposal && <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">What the proposal covers</p>}
      <ul className={`${h.proposal ? 'mt-2' : 'mt-4'} space-y-2 text-sm text-slate-700 dark:text-slate-300`}>
        {h.built.map((b) => (
          <li key={b} className="flex gap-2.5">
            <span className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 border border-ink bg-marker dark:border-marker" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      {h.stack && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {h.stack.map((t) => <TechChip key={t} name={t} small />)}
        </ul>
      )}
      <div className="mt-auto pt-6">
        <Rounds rounds={h.rounds} reached={h.reached} live={h.live} />
        <LinkRow links={h.links} />
      </div>
    </Tile>
  );
}

export default function Hackathons() {
  const [first, ...rest] = HACKATHONS_DATA;
  return (
    <section id="hackathons" aria-labelledby="hackathons-title" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="hackathons-title"
          title="Hackathons"
          intro="Built against a deadline, judged by people who run the real systems."
          note="Led the team to the Paytm finale"
        />
        <Featured h={first} />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {rest.map((h) => <Card key={h.id} h={h} />)}
        </div>
      </div>
    </section>
  );
}
