import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Copy, Check, GraduationCap, Briefcase } from 'lucide-react';
import Tile from './Tile';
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
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="hero" className="pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(150px,auto)] reveal">
        {/* Intro */}
        <Tile className="sm:col-span-2 lg:row-span-2 p-7 sm:p-8 flex flex-col">
          <div className="flex items-center gap-3">
            {avatarFailed ? (
              <span className="w-14 h-14 rounded-full bg-emerald-700 text-white flex items-center justify-center font-semibold" aria-hidden="true">PY</span>
            ) : (
              <img
                src={avatar}
                alt="Pramod Yadav"
                width="56"
                height="56"
                onError={() => setAvatarFailed(true)}
                className="w-14 h-14 rounded-full object-cover border border-slate-200 dark:border-neutral-800 bg-slate-100 dark:bg-neutral-900"
              />
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Open to full-time roles from 2027
            </span>
          </div>

          <h1 className="mt-8 text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Pramod Yadav
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-md">
            I build backend and AI infrastructure. Final-year Mathematics &amp; Computing at RGIPT, creator of{' '}
            <a href="#projects" className="font-medium text-slate-900 dark:text-white underline decoration-emerald-600 decoration-2 underline-offset-4">Recura</a>.
          </p>

          <div className="mt-auto pt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-accent">See my work</a>
            <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
              <Mail size={16} aria-hidden="true" /> Email me
            </a>
            <div className="flex items-center gap-1 ml-1">
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn"><Github size={18} /></a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><Linkedin size={18} /></a>
            </div>
          </div>
        </Tile>

        {/* Featured: Recura */}
        <Tile tone="dark" as="a" href="https://github.com/Prm01/recura" target="_blank" rel="noopener noreferrer" className="sm:col-span-2 lg:row-span-2 p-7 sm:p-8 flex flex-col group">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-emerald-300">Featured project</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Recura</h2>
              <p className="mt-2 text-sm text-neutral-300 max-w-sm">
                Open-source LLM gateway in Go. Answers repeated questions from a semantic cache and falls back when a provider fails.
              </p>
            </div>
            <ArrowUpRight className="shrink-0 text-neutral-400 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" size={22} aria-hidden="true" />
          </div>

          {/* Request flow */}
          <div className="mt-6 flex items-center gap-2 text-xs font-mono text-neutral-300" aria-hidden="true">
            <span className="flow-chip">request</span>
            <span className="flow-line" />
            <span className="flow-chip flow-chip-hit">cache</span>
            <span className="flow-line" />
            <span className="flow-chip">model</span>
          </div>

          <div className="mt-auto pt-8 grid grid-cols-3 gap-3 sm:gap-4">
            <div>
              <p className="text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-semibold tracking-tight text-emerald-300">70.5%</p>
              <p className="mt-1 text-xs text-neutral-400">answered from cache</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-semibold tracking-tight text-white">0</p>
              <p className="mt-1 text-xs text-neutral-400">wrong answers</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl lg:text-4xl xl:text-5xl font-semibold tracking-tight text-white">½</p>
              <p className="mt-1 text-xs text-neutral-400">model calls in a spike</p>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-neutral-500">On a 2,000-request labelled benchmark. Go · Redis · MIT licence.</p>
        </Tile>

        {/* Stats */}
        <Tile className="p-6 flex flex-col justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">Problems solved</p>
          <div>
            <p className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">500+</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">CodeChef, Codeforces, GeeksforGeeks</p>
          </div>
        </Tile>

        <Tile as="a" href="#open-source" className="p-6 flex flex-col justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">Merged open-source PRs</p>
          <div>
            <p className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">3</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Learning Unlimited, Neutralinojs</p>
          </div>
        </Tile>

        {/* Current / recent role */}
        <Tile as="a" href="#experience" className="sm:col-span-2 p-6 flex items-start gap-4">
          <span className="tile-icon"><Briefcase size={18} aria-hidden="true" /></span>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Software Engineer Intern · May–Jul 2026</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">Polluxa</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Built a one-click LinkedIn-to-CRM Chrome extension and Playwright automation that removed manual lead and release checks.
            </p>
          </div>
        </Tile>

        {/* Stack */}
        <Tile className="sm:col-span-2 p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">What I work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
        </Tile>

        {/* Education */}
        <Tile className="p-6 flex flex-col justify-between">
          <span className="tile-icon"><GraduationCap size={18} aria-hidden="true" /></span>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">RGIPT, 2023–2027</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">B.Tech Mathematics &amp; Computing · Merit-cum-Means scholar</p>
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
