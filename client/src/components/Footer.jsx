import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../lib/profile';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-neutral-800 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} Pramod Yadav. Built with React and Tailwind.</p>
        <div className="flex items-center gap-1">
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn"><Github size={18} /></a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn"><Linkedin size={18} /></a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="icon-btn"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
