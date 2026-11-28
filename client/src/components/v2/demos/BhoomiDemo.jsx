import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, ScanText, ListChecks, ShieldAlert } from 'lucide-react';
import DemoFrame from './DemoFrame';

const LINES = [
  { label: 'खसरा संख्या', value: '418/2A', field: 'Khasra no.', conf: 0.97 },
  { label: 'खातेदार', value: 'रामेश्वर प्रसाद', field: 'Owner', conf: 0.93 },
  { label: 'ग्राम', value: 'रामपुर', field: 'Village', conf: 0.95 },
  { label: 'कुल रकबा', value: '1.240 हे.', field: 'Total area', conf: 0.88 },
  { label: 'हिस्से', value: '0.620 + 0.520 हे.', field: 'Shares', conf: 0.9 },
];

const STEPS = [
  { icon: ScanText, text: 'TrOCR reads the handwritten lines' },
  { icon: ListChecks, text: 'Fields extracted with confidence' },
  { icon: ShieldAlert, text: 'Verifier agent cross-checks the record' },
];

export default function BhoomiDemo() {
  const [step, setStep] = useState(-1);
  const [line, setLine] = useState(-1);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStep(0);
    setLine(-1);
    LINES.forEach((_, i) => timers.current.push(setTimeout(() => setLine(i), 350 + i * 320)));
    timers.current.push(setTimeout(() => setStep(1), 350 + LINES.length * 320));
    timers.current.push(setTimeout(() => setStep(2), 1100 + LINES.length * 320));
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setStep(-1);
    setLine(-1);
  };

  return (
    <DemoFrame
      title="bhoomi-ai · record extraction"
      note="Illustrative sample record. The real pipeline reached 92% field accuracy on degraded vernacular records."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {/* Scanned record */}
        <div className="rounded-xl border border-amber-200/20 bg-[#2a2418] p-4 font-serif text-[13px] text-amber-100/85 shadow-inner">
          <p className="text-center text-xs tracking-wide text-amber-200/60">खतौनी · भू-अभिलेख</p>
          <ul className="mt-3 space-y-2">
            {LINES.map((l, i) => (
              <li key={l.field} className={`flex justify-between gap-3 rounded px-1.5 py-0.5 transition-colors ${line >= i && step >= 0 ? 'bg-emerald-400/20 text-white' : ''}`}>
                <span className="text-amber-200/60">{l.label}</span>
                <span>{l.value}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pipeline output */}
        <div className="flex flex-col">
          <ol className="space-y-2">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.text} className={`flex items-center gap-2 font-mono text-[11px] ${step >= i ? 'text-emerald-300' : 'text-neutral-500'}`}>
                  <Icon size={14} aria-hidden="true" /> {s.text}
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex-1 space-y-1.5" aria-live="polite">
            {step >= 1 &&
              LINES.map((l) => (
                <div key={l.field} className="flex items-center gap-2 text-xs">
                  <span className="w-20 shrink-0 text-neutral-400">{l.field}</span>
                  <span className="flex-1 truncate text-neutral-100">{l.value}</span>
                  <span className={`font-mono ${l.conf < 0.9 ? 'text-amber-300' : 'text-emerald-300'}`}>{Math.round(l.conf * 100)}%</span>
                </div>
              ))}
            {step >= 2 && (
              <p className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-100">
                Shares add up to 1.140 ha but the total says 1.240 ha. Sent to a human reviewer instead of being saved.
              </p>
            )}
            {step < 1 && <p className="text-xs text-neutral-500">Press run to digitise this record.</p>}
          </div>

          <div className="mt-4">
            {step < 2 ? (
              <button type="button" onClick={run} disabled={step >= 0} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-emerald-950 disabled:opacity-50">
                <Play size={13} aria-hidden="true" /> Run extraction
              </button>
            ) : (
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-neutral-200">
                <RotateCcw size={13} aria-hidden="true" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
