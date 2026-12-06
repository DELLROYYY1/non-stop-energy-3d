import { uk } from '../../i18n/uk';

export function Header() {
  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl sm:px-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-extrabold tracking-wider text-white sm:text-base">
            NON STOP
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-slate-300">
            {uk.header.brandTag}
          </span>
        </div>
        <p className="text-[11px] font-medium tracking-[0.2em] text-slate-400">
          {uk.header.badge}
        </p>
      </div>
    </header>
  );
}
