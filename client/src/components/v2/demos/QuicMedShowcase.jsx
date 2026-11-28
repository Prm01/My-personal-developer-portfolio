import { useEffect, useRef, useState } from 'react';
import { Play, MousePointerClick } from 'lucide-react';
import QuicMedDemo from './QuicMedDemo';

/** QuicMed card: a recording of the real app, with the small booking toy one tab away. */
export default function QuicMedShowcase() {
  const [tab, setTab] = useState('video');
  const video = useRef(null);

  // Play only while visible, never automatically for reduced-motion users
  useEffect(() => {
    const v = video.current;
    if (tab !== 'video' || !v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [tab]);

  const tabs = [
    { id: 'video', label: 'Watch the real app', Icon: Play },
    { id: 'toy', label: 'Try the booking demo', Icon: MousePointerClick },
  ];

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="inline-flex self-start rounded-xl border border-slate-200 dark:border-neutral-800 p-1" role="tablist" aria-label="QuicMed demo">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === id
                ? 'bg-slate-900 text-white dark:bg-white dark:text-neutral-900'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Icon size={14} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      {tab === 'video' ? (
        <figure className="playground flex flex-col">
          <video
            ref={video}
            className="block aspect-video w-full rounded-t-[inherit] bg-white"
            src="/projects/quicmed-demo.mp4"
            poster="/projects/quicmed-demo-poster.jpg"
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-label="Screen recording of QuicMed: a patient books, the doctor closes a visit, the admin manages the clinic"
          />
          <figcaption className="border-t border-white/10 px-5 py-3 text-[11px] text-neutral-400">
            Under two minutes, all three sides: a patient books a quiet time, the doctor closes the visit, and the admin manages the clinic.
          </figcaption>
        </figure>
      ) : (
        <QuicMedDemo />
      )}
    </div>
  );
}
