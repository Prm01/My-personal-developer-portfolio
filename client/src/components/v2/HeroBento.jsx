import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check, GraduationCap, Briefcase } from 'lucide-react';
import Tile from './Tile';
import CachePlayground from './CachePlayground';
import { CautionTape, CropMarks, Note, TechChip, TitleBlock } from './Sheet';
import Cube3D from './Cube3D';
import { PROFILE } from '../../lib/profile';

const STACK = ['Go', 'Python', 'JavaScript', 'React', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'LangChain', 'C++'];

export default function HeroBento() {
  const [avatar, setAvatar] = useState(`https://github.com/${PROFILE.githubUsername}.png`);
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.avatar_url && setAvatar(d.avatar_url))
      .catch(() => {});
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="hero" className="pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(150px,auto)] reveal">
        {/* Intro: the name as a drawing title, with the title block beside it */}
        <div className="sm:col-span-2 lg:col-span-4 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              {avatarFailed ? (
                <span className="w-11 h-11 rounded-md bg-ink text-white flex items-center justify-center text-sm font-semibold" aria-hidden="true">PY</span>
              ) : (
                <img
                  src={avatar}
                  alt="Pramod Yadav"
                  width="44"
                  height="44"
                  onError={() => setAvatarFailed(true)}
                  className="w-11 h-11 rounded-md object-cover border-2 border-ink bg-slate-100 dark:border-emerald-400/60 dark:bg-neutral-900"
                />
              )}
              <p className="text-sm text-slate-600 dark:text-slate-400">Software engineer: full stack, backend and AI</p>
            </div>
            <h1 className="hero-name extrude origin-left display mt-5 text-[clamp(3.2rem,10vw,7.5rem)] font-black leading-[0.86] text-ink dark:text-white">
              Pramod
              <br />
              Yadav<span className="text-marker">.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl">
              I build complete products, <span className="mark">from the screen to the API to the model</span>. Below is{' '}
              <span className="font-semibold text-ink dark:text-white">Recura</span>, my open-source LLM gateway, running live.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-accent">See my work</a>
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <Mail size={16} aria-hidden="true" /> Email me
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn"><Github size={18} /></a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><Linkedin size={18} /></a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-14 lg:items-stretch">
          <Cube3D size={150} className="mt-4 hidden self-center lg:block" />
          <TitleBlock
            className="w-full lg:mb-2"
            rows={[
              ['Name', 'Pramod Yadav'],
              ['Builds', 'Web apps, APIs, AI features'],
              ['Studying', 'B.Tech Maths & Computing, RGIPT'],
              [
                'Status',
                <span key="s" className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  Open to full-time tech roles from 2027
                </span>,
              ],
              ['Based in', 'Uttar Pradesh, India'],
            ]}
          />
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <Note arrow="down-right" className="mb-1 ml-auto w-fit pr-6">It&rsquo;s live. Type a question, then ask it again in other words</Note>
          <CropMarks className="rise-in">
            <CachePlayground />
          </CropMarks>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-700 dark:text-slate-400">
            <span>
              On a 2,000-request benchmark, Recura answered <strong className="text-ink dark:text-white">70.5%</strong> from cache with{' '}
              <strong className="mark text-ink dark:text-white">0 wrong answers</strong>.
            </span>
            <a href="https://github.com/Prm01/recura" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-ink dark:text-emerald-400 underline decoration-marker decoration-2 underline-offset-4">
              Recura on GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-4 my-4">
          <CautionTape items={['Open to full-time tech roles from 2027', 'Software, full stack, backend, AI', PROFILE.email]} />
        </div>

        {/* Stats */}
        <Tile className="hatch p-6 flex flex-col justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">Problems solved</p>
          <div>
            <p className="display text-5xl font-black text-ink dark:text-white">500+</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Data structures, graphs, trees and DP</p>
          </div>
        </Tile>

        <Tile as="a" href="#open-source" className="p-6 flex flex-col justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">Merged open-source PRs</p>
          <div>
            <p className="display text-5xl font-black text-ink dark:text-white">3</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Learning Unlimited, Neutralinojs</p>
          </div>
        </Tile>

        {/* Current / recent role */}
        <Tile as="a" href="#experience" className="sm:col-span-2 p-6 flex items-start gap-4">
          <span className="tile-icon"><Briefcase size={18} aria-hidden="true" /></span>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Software Engineer Intern, May to Jul 2026</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">Polluxa</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Built a one-click LinkedIn-to-CRM Chrome extension and Playwright automation that removed manual lead and release checks.
            </p>
          </div>
        </Tile>

        {/* Stack: a teaser for the diagram further down */}
        <Tile as="a" href="#stack" className="group sm:col-span-2 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">What I work with</p>
              <p className="mt-1 font-semibold text-ink dark:text-white">From the screen to the server to the model, and how it ships</p>
            </div>
            <ArrowUpRight size={18} className="shrink-0 rotate-90 text-slate-400 transition-transform group-hover:translate-y-0.5 group-hover:text-ink dark:group-hover:text-white" aria-hidden="true" />
          </div>
          <ul className="flex flex-wrap gap-2">
            {STACK.map((s) => (
              <TechChip key={s} name={s} />
            ))}
          </ul>
        </Tile>

        {/* Education */}
        <Tile className="p-6 flex flex-col justify-between">
          <span className="tile-icon"><GraduationCap size={18} aria-hidden="true" /></span>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">RGIPT, 2023–2027</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">B.Tech Mathematics &amp; Computing, Merit-cum-Means scholar</p>
          </div>
        </Tile>

        {/* Contact */}
        <Tile className="p-6 flex flex-col justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">Say hello</p>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white break-all">{PROFILE.email}</p>
            <button type="button" onClick={copyEmail} className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline">
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </Tile>
      </div>
    </section>
  );
}
