import { RotateCcw, Zap, Pause, Play } from 'lucide-react';
import { uk } from '../../i18n/uk';

interface HeaderProps {
  accentColor: string;
  secondaryColor: string;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  onResetView: () => void;
}

export function Header({
  accentColor,
  secondaryColor,
  autoRotate,
  onToggleAutoRotate,
  onResetView,
}: HeaderProps) {
  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/30 px-5 py-4 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${secondaryColor}, ${accentColor})`,
          }}
        >
          <Zap className="h-4 w-4 text-white" fill="currentColor" />
        </div>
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
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleAutoRotate}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10 cursor-pointer"
        >
          {autoRotate ? (
            <Pause className="h-3.5 w-3.5" style={{ color: accentColor }} />
          ) : (
            <Play className="h-3.5 w-3.5" style={{ color: accentColor }} />
          )}
          <span className="hidden sm:inline">
            {autoRotate ? uk.header.autoRotateOn : uk.header.autoRotateOff}
          </span>
        </button>

        <button
          type="button"
          onClick={onResetView}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10 cursor-pointer"
          title={uk.header.resetView}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{uk.header.resetView}</span>
        </button>
      </div>
    </header>
  );
}
