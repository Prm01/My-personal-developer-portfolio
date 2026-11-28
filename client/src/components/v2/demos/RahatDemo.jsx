import { useMemo, useState } from 'react';
import DemoFrame from './DemoFrame';

// 30 sample wards with deterministic built-up / tree cover / low-lying flags.
const WARDS = Array.from({ length: 30 }, (_, i) => {
  const r = (n) => {
    const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const built = 0.25 + r(1) * 0.7;
  const tree = Math.max(0.02, (1 - built) * (0.3 + r(2) * 0.6));
  return { id: i + 1, built, tree, low: r(3) > 0.68 };
});

const HEAT_WAVE_C = 45; // IMD heat wave threshold used by Rahat
const HEAVY_RAIN_MM = 64.5; // IMD heavy rain, 24 h

const uhiRaw = (w) => 2 * w.built - 4 * w.tree;
const CITY_AVG = WARDS.reduce((s, w) => s + uhiRaw(w), 0) / WARDS.length;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function RahatDemo() {
  const [temp, setTemp] = useState(43);
  const [rain, setRain] = useState(20);
  const [selected, setSelected] = useState(null);

  const wards = useMemo(
    () =>
      WARDS.map((w) => {
        const feels = temp + clamp(uhiRaw(w) - CITY_AVG, -2, 2);
        const runoff = rain * (0.35 + 0.6 * w.built) * (w.low ? 1.35 : 1);
        return { ...w, feels, heat: feels >= HEAT_WAVE_C, flood: rain >= 30 && runoff >= HEAVY_RAIN_MM };
      }),
    [temp, rain]
  );

  const heatN = wards.filter((w) => w.heat).length;
  const floodN = wards.filter((w) => w.flood).length;
  const sel = selected ? wards.find((w) => w.id === selected) : null;

  return (
    <DemoFrame
      title="rahat · ward alert simulator"
      note="Sample wards, simplified from Rahat's rules: IMD heat wave at 45 °C, heavy rain at 64.5 mm, and the satellite tree / built-up heat adjustment capped at ±2 °C."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="flex justify-between font-mono text-[11px] text-neutral-400">
            <span>forecast max temp</span>
            <span className="text-white">{temp} °C</span>
          </span>
          <input type="range" min="36" max="48" value={temp} onChange={(e) => setTemp(+e.target.value)} className="demo-range mt-2" aria-label="Forecast maximum temperature" />
        </label>
        <label className="block">
          <span className="flex justify-between font-mono text-[11px] text-neutral-400">
            <span>rain in 24 h</span>
            <span className="text-white">{rain} mm</span>
          </span>
          <input type="range" min="0" max="120" value={rain} onChange={(e) => setRain(+e.target.value)} className="demo-range mt-2" aria-label="Rainfall in 24 hours" />
        </label>
      </div>

      <div className="mt-5 grid grid-cols-10 gap-1.5" role="list" aria-label="Sample wards">
        {wards.map((w) => (
          <button
            key={w.id}
            type="button"
            role="listitem"
            onClick={() => setSelected(w.id)}
            aria-label={`Ward ${w.id}: feels ${w.feels.toFixed(1)} °C${w.heat ? ', heat alert' : ''}${w.flood ? ', waterlogging risk' : ''}`}
            className={`aspect-square rounded-md border transition-colors ${
              w.heat && w.flood
                ? 'bg-gradient-to-br from-red-500 to-sky-500 border-white/30'
                : w.heat
                  ? 'bg-red-500/80 border-red-300/50'
                  : w.flood
                    ? 'bg-sky-500/80 border-sky-300/50'
                    : 'bg-emerald-400/15 border-white/10'
            } ${selected === w.id ? 'ring-2 ring-white' : ''}`}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-400">
        <span><span className="inline-block h-2 w-2 rounded-sm bg-red-500 mr-1.5" />heat alert {heatN}</span>
        <span><span className="inline-block h-2 w-2 rounded-sm bg-sky-500 mr-1.5" />waterlogging {floodN}</span>
        {sel && (
          <span className="text-neutral-300">
            ward {sel.id}: feels {sel.feels.toFixed(1)} °C · built-up {Math.round(sel.built * 100)}% · trees {Math.round(sel.tree * 100)}%{sel.low ? ' · low-lying' : ''}
          </span>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 text-sm" aria-live="polite">
        {heatN === 0 && floodN === 0 ? (
          <p className="text-neutral-400">No ward crosses an alert line. Push the sliders up.</p>
        ) : (
          <>
            <p className="font-mono text-[11px] text-neutral-500">draft alert for the ward officer</p>
            {heatN > 0 && (
              <p className="mt-1 text-neutral-200">
                Heat wave in {heatN} wards: avoid outdoor work 12–4 pm.{' '}
                <span className="text-neutral-400">{heatN} वार्डों में लू: दोपहर 12–4 बजे बाहर काम न करें।</span>
              </p>
            )}
            {floodN > 0 && (
              <p className="mt-1 text-neutral-200">
                Waterlogging likely in {floodN} wards: avoid underpasses.{' '}
                <span className="text-neutral-400">{floodN} वार्डों में जलभराव की आशंका: अंडरपास से बचें।</span>
              </p>
            )}
          </>
        )}
      </div>
    </DemoFrame>
  );
}
