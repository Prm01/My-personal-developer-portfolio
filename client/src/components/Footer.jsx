import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { Note } from './v2/Sheet';
import { PROFILE } from '../lib/profile';

// Footer as the title block along the bottom of a drawing sheet
export default function Footer() {
  const cell = 'border-ink/30 px-4 py-3 dark:border-emerald-400/25';
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(PROFILE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };
  return (
    <footer className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      {/* Closing call to action */}
      <div className="mx-auto max-w-6xl py-20 sm:py-28">
        <Note arrow="down-right" className="mb-2">Hiring for 2027? Start here</Note>
        <p className="wipe-in extrude display text-[clamp(2.75rem,9vw,7rem)] font-black leading-[0.9] text-ink dark:text-white">
          Let&rsquo;s build
          <br />
          something<span className="text-marker">.</span>
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${PROFILE.email}`} className="btn-accent px-6 py-3 text-base">
            <Mail size={18} aria-hidden="true" /> {PROFILE.email}
          </a>
          <button type="button" onClick={copy} className="btn-secondary px-5 py-3 text-base">
            {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />} {copied ? 'Copied' : 'Copy email'}
          </button>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-3 text-base">
            LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-md border-2 border-ink bg-white/90 text-sm dark:border-emerald-400/50 dark:bg-[#0d1a15] sm:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div className={`${cell} border-b sm:border-b-0 sm:border-r`}>
          <p className="text-xs text-slate-500 dark:text-slate-400">Drawn by</p>
          <p className="display mt-0.5 text-lg font-extrabold text-ink dark:text-white">Pramod Yadav</p>
        </div>
        <div className={`${cell} border-b sm:border-b-0 sm:border-r`}>
          <p className="text-xs text-slate-500 dark:text-slate-400">Built with</p>
          <p className="mt-0.5 font-medium text-ink dark:text-white">React, Tailwind, Vercel</p>
        </div>
        <div className={`${cell} border-b sm:border-b-0 sm:border-r`}>
          <p className="text-xs text-slate-500 dark:text-slate-400">Revised</p>
          <p className="mt-0.5 font-medium text-ink dark:text-white">{new Date().getFullYear()}</p>
        </div>
        <div className="flex items-center gap-1 px-3 py-2">
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn"><Github size={18} /></a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><Linkedin size={18} /></a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="icon-btn"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
