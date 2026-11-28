/** Dark console frame shared by every project demo. */
export default function DemoFrame({ title, note, children }) {
  return (
    <div className="playground h-full flex flex-col">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 font-mono text-xs text-neutral-400">{title}</span>
      </div>
      <div className="flex-1 p-5 sm:p-6">{children}</div>
      {note && <p className="border-t border-white/10 px-5 py-3 text-[11px] text-neutral-500">{note}</p>}
    </div>
  );
}
