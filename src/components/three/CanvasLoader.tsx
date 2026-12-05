import { Html, useProgress } from '@react-three/drei';

interface CanvasLoaderProps {
  accentColor?: string;
}

/**
 * Smooth 3D model loading indicator rendered inside R3F Canvas.
 */
export function CanvasLoader({ accentColor = '#FF7A1A' }: CanvasLoaderProps) {
  const { progress } = useProgress();
  const rounded = Math.min(100, Math.round(progress));

  return (
    <Html center>
      <div className="flex w-52 flex-col items-center gap-3 rounded-2xl border border-white/15 bg-black/75 p-4 text-center shadow-2xl backdrop-blur-xl">
        <div
          className="h-7 w-7 animate-spin rounded-full border-2 border-white/15"
          style={{ borderTopColor: accentColor }}
        />
        <div className="w-full space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
            <span>Завантаження 3D</span>
            <span style={{ color: accentColor }}>{rounded}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{
                width: `${rounded}%`,
                backgroundColor: accentColor,
              }}
            />
          </div>
        </div>
      </div>
    </Html>
  );
}
