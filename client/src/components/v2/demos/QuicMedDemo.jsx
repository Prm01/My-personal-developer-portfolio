import { useState } from 'react';
import { CalendarCheck, Stethoscope, ShieldCheck, User } from 'lucide-react';
import DemoFrame from './DemoFrame';

const DOCTORS = [
  { id: 'd1', name: 'Dr. Mehta', speciality: 'General physician', fee: 500 },
  { id: 'd2', name: 'Dr. Iyer', speciality: 'Dermatologist', fee: 700 },
];
const SLOTS = ['10:00', '10:30', '11:00', '11:30', '16:00', '16:30'];

const ROLES = [
  { id: 'patient', label: 'Patient', icon: User },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
];

export default function QuicMedDemo() {
  const [role, setRole] = useState('patient');
  const [doctor, setDoctor] = useState('d1');
  const [bookings, setBookings] = useState([{ doctor: 'd1', slot: '10:30', patient: 'Asha' }]);
  const [pending, setPending] = useState(null);

  const taken = (slot) => bookings.some((b) => b.doctor === doctor && b.slot === slot);
  const doc = DOCTORS.find((d) => d.id === doctor);

  const confirm = () => {
    setBookings((b) => [...b, { doctor, slot: pending, patient: 'You' }]);
    setPending(null);
  };

  return (
    <DemoFrame title="quicmed · three dashboards, one booking" note="Demo data. The real app uses JWT roles, MongoDB, Cloudinary and Razorpay.">
      <div className="inline-flex rounded-xl border border-white/10 bg-black/30 p-1" role="tablist" aria-label="Dashboard role">
        {ROLES.map((r) => {
          const Icon = r.icon;
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={role === r.id}
              onClick={() => setRole(r.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${role === r.id ? 'bg-emerald-500 text-emerald-950' : 'text-neutral-300 hover:text-white'}`}
            >
              <Icon size={13} aria-hidden="true" /> {r.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 min-h-[200px]" aria-live="polite">
        {role === 'patient' && (
          <div>
            <div className="flex flex-wrap gap-2">
              {DOCTORS.map((d) => (
                <button key={d.id} type="button" onClick={() => { setDoctor(d.id); setPending(null); }} className={`rounded-xl border px-3 py-2 text-left text-xs ${doctor === d.id ? 'border-emerald-400/60 bg-emerald-400/10 text-white' : 'border-white/10 text-neutral-300'}`}>
                  <span className="block font-semibold">{d.name}</span>
                  <span className="text-neutral-400">{d.speciality} · ₹{d.fee}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 font-mono text-[11px] text-neutral-500">pick a slot today</p>
            <div className="mt-2 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={taken(s)}
                  onClick={() => setPending(s)}
                  className={`rounded-lg border py-1.5 font-mono text-xs ${taken(s) ? 'border-white/5 text-neutral-600 line-through' : pending === s ? 'border-emerald-400 bg-emerald-400/15 text-white' : 'border-white/10 text-neutral-300 hover:border-white/30'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            {pending && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-3 text-xs">
                <span className="text-neutral-200">{doc.name} at {pending} · ₹{doc.fee}</span>
                <button type="button" onClick={confirm} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-semibold text-emerald-950">
                  <CalendarCheck size={13} aria-hidden="true" /> Pay and book
                </button>
              </div>
            )}
          </div>
        )}

        {role === 'doctor' && (
          <div>
            <p className="font-mono text-[11px] text-neutral-500">{doc.name}&apos;s appointments today</p>
            <ul className="mt-2 divide-y divide-white/10 rounded-xl border border-white/10">
              {bookings.filter((b) => b.doctor === doctor).sort((a, b) => a.slot.localeCompare(b.slot)).map((b) => (
                <li key={b.slot} className="flex justify-between px-3 py-2 text-xs text-neutral-200">
                  <span className="font-mono">{b.slot}</span>
                  <span>{b.patient}</span>
                  <span className="text-emerald-300">paid</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-neutral-500">Book a slot as a patient and it shows up here.</p>
          </div>
        )}

        {role === 'admin' && (
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Doctors', DOCTORS.length],
              ['Bookings', bookings.length],
              ['Revenue', `₹${bookings.reduce((s, b) => s + DOCTORS.find((d) => d.id === b.doctor).fee, 0)}`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-black/30 p-3">
                <p className="font-mono text-[10px] text-neutral-500">{k}</p>
                <p className="mt-1 text-xl text-white">{v}</p>
              </div>
            ))}
            <p className="col-span-3 text-xs text-neutral-500">Admins add doctors, set availability and see every booking and payment.</p>
          </div>
        )}
      </div>
    </DemoFrame>
  );
}
