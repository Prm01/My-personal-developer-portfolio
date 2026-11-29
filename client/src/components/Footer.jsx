import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../lib/profile';

// Footer as the title block along the bottom of a drawing sheet
export default function Footer() {
  const cell = 'border-ink/30 px-4 py-3 dark:border-emerald-400/25';
  return (
    <footer className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-md border-2 border-ink bg-white/90 text-sm dark:border-emerald-400/50 dark:bg-[#0d1a15] sm:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div className={`${cell} border-b sm:border-b-0 sm:border-r`}>
          <p className="text-xs text-slate-500 dark:text-slate-400">Drawn by</p>
          <p className="display mt-0.5 text-lg font-extrabold text-ink dark:text-white">Pramod Yadav</p>
        </div>
        <div className={`${cell} border-b sm:border-b-0 sm:border-r`}>
          <p className="text-xs text-slate-500 dark:text-slate-400">Built with</p>
          <p className="mt-0.5 font-medium text-ink dark:text-white">React, Tailwind, Express</p>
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
