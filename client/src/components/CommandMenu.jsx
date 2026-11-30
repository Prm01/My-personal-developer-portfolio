import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, Copy, CornerDownLeft, Github, Hash, Linkedin, Mail, Moon, Search, Sun } from 'lucide-react';
import { PROFILE } from '../lib/profile';
import { switchTheme } from '../lib/theme';

const SECTIONS = [
  ['hero', 'Top of the page'],
  ['inside-recura', 'Inside Recura'],
  ['stack', 'How I build'],
  ['projects', 'Projects'],
  ['hackathons', 'Hackathons'],
  ['experience', 'Experience and education'],
  ['open-source', 'Open source'],
  ['achievements', 'Problem solving and recognition'],
  ['contact', 'Get in touch'],
];

const LINKS = [
  ['Recura on GitHub', 'https://github.com/Prm01/recura'],
  ['Rahat (live)', 'https://d17rx6mkixl5iz.cloudfront.net/'],
  ['BhoomiAI (live)', 'https://smart-land-digitization.vercel.app/'],
  ['Munim demo (Paytm finale)', 'https://youtu.be/z53AXIJC10k'],
  ['QuicMed (live)', 'https://full-stack-project-1-vau7.onrender.com/'],
];

/** ⌘K / Ctrl+K menu: jump anywhere, copy the email, open links, switch theme */
export default function CommandMenu({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [cursor, setCursor] = useState(0);
  const [flash, setFlash] = useState('');
  const input = useRef(null);
  const dialog = useRef(null);

  const items = useMemo(
    () => [
      ...SECTIONS.map(([id, label]) => ({ group: 'Go to', label, Icon: Hash, run: () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) })),
      { group: 'Actions', label: 'Copy email address', hint: PROFILE.email, Icon: Copy, keep: true, run: () => navigator.clipboard?.writeText(PROFILE.email).then(() => setFlash('Email copied')) },
      { group: 'Actions', label: 'Write me an email', Icon: Mail, run: () => (window.location.href = `mailto:${PROFILE.email}`) },
      { group: 'Actions', label: darkMode ? 'Switch to light theme' : 'Switch to dark theme', Icon: darkMode ? Sun : Moon, run: () => switchTheme(!darkMode, setDarkMode) },
      { group: 'Profiles', label: 'GitHub', hint: '@Prm01', Icon: Github, run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener') },
      { group: 'Profiles', label: 'LinkedIn', Icon: Linkedin, run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener') },
      ...LINKS.map(([label, url]) => ({ group: 'Projects', label, Icon: ArrowUpRight, run: () => window.open(url, '_blank', 'noopener') })),
    ],
    [darkMode, setDarkMode]
  );

  const shown = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? items.filter((i) => `${i.label} ${i.hint || ''} ${i.group}`.toLowerCase().includes(n)) : items;
  }, [items, q]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-menu', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-menu', onOpen);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      setQ('');
      setCursor(0);
      setFlash('');
      d.showModal();
      requestAnimationFrame(() => input.current?.focus());
    } else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setCursor(0), [q]);

  const run = (item) => {
    if (!item) return;
    item.run();
    if (!item.keep) setOpen(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => Math.min(shown.length - 1, c + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(shown[cursor]);
    }
  };

  useEffect(() => {
    document.getElementById(`cmd-${cursor}`)?.scrollIntoView({ block: 'nearest' });
  }, [cursor]);

  let lastGroup = '';
  return (
    <dialog
      ref={dialog}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && setOpen(false)}
      className="cmd m-auto mt-[12vh] w-[min(92vw,36rem)] overflow-hidden rounded-lg border-2 border-ink bg-white p-0 text-ink shadow-[8px_8px_0_rgba(14,59,46,0.25)] dark:border-emerald-400/50 dark:bg-[#0d1a15] dark:text-white"
      aria-label="Command menu"
    >
      <div className="flex items-center gap-3 border-b border-ink/15 px-4 dark:border-emerald-400/20">
        <Search size={18} className="shrink-0 text-slate-400" aria-hidden="true" />
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Jump to a section, copy my email, open a project…"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-slate-400 focus-visible:!ring-0"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmd-list"
          aria-activedescendant={shown[cursor] ? `cmd-${cursor}` : undefined}
        />
        <kbd className="rounded border border-ink/20 px-1.5 py-0.5 font-mono text-[11px] text-slate-500 dark:border-emerald-400/25">Esc</kbd>
      </div>
      <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
        {shown.length === 0 && <li className="px-3 py-8 text-center text-sm text-slate-500">Nothing matches “{q}”.</li>}
        {shown.map((item, i) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          const Icon = item.Icon;
          return (
            <li key={item.label} role="presentation">
              {header && <p className="px-3 pb-1 pt-3 text-xs text-slate-500 dark:text-slate-400">{header}</p>}
              <div
                id={`cmd-${i}`}
                role="option"
                aria-selected={i === cursor}
                onMouseMove={() => setCursor(i)}
                onClick={() => run(item)}
                className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm ${i === cursor ? 'bg-ink text-white dark:bg-marker dark:text-ink' : ''}`}
              >
                <Icon size={16} className={i === cursor ? 'text-marker dark:text-ink' : 'text-slate-400'} aria-hidden="true" />
                <span className="flex-1 font-medium">{item.label}</span>
                {item.hint && <span className={`text-xs ${i === cursor ? 'text-white/70 dark:text-ink/70' : 'text-slate-400'}`}>{item.hint}</span>}
                {i === cursor && <CornerDownLeft size={14} aria-hidden="true" />}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-ink/15 px-4 py-2 text-xs text-slate-500 dark:border-emerald-400/20 dark:text-slate-400">
        <span>{flash || 'Use ↑ ↓ to move, Enter to open'}</span>
        <span className="flex items-center gap-1">
          <Command size={12} aria-hidden="true" /> K anywhere
        </span>
      </div>
    </dialog>
  );
}
