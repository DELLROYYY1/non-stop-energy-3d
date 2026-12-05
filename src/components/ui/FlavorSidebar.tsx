import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { DrinkItem } from '../../data/drinks';
import { uk } from '../../i18n/uk';
import { FlavorEmblem } from './FlavorEmblem';

interface FlavorSidebarProps {
  drinks: DrinkItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

const DOT_SIZE = 6;
const SLOT_W = 11;
const FLIGHT_MS = 560;
const LAND_MS = 220;
const FADE_MS = 120;
const TAKEOFF_SQUASH = 15; // %
const AIR_STRETCH = 30; // %
const LAND_SQUASH = 20; // %
const LEAN_PX = 4;

const INACTIVE_TEXT = '#8a8f98';
const HOVER_TEXT = '#d1d5db';
const ACTIVE_TEXT = '#ffffff';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixColor(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface AnimState {
  activeIdx: number;
  prevIdx: number;
  hoverIdx: number | null;
  phase: 'idle' | 'flight' | 'land';
  t0: number;
  x0: number;
  y0: number;
  tx: number;
  ty: number;
  arcH: number;
  fromColor: string;
  toColor: string;
  colorT0: number;
}

/**
 * Hover-reveal left drawer with 3-column flavor grid and 2D Bouncing Dot physics.
 * Hidden by default off the left edge; slides out smoothly on hover over the left edge or tab.
 */
export function FlavorSidebar({
  drinks,
  activeId,
  onSelect,
}: FlavorSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeIdx = Math.max(
    0,
    drinks.findIndex((d) => d.id === activeId)
  );
  const activeDrink = drinks[activeIdx] ?? drinks[0];
  const availableCount = drinks.filter((d) => d.isAvailable).length;

  const gridRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spacerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const animRef = useRef<AnimState>({
    activeIdx,
    prevIdx: activeIdx,
    hoverIdx: null,
    phase: 'idle',
    t0: 0,
    x0: 0,
    y0: 0,
    tx: 0,
    ty: 0,
    arcH: 34,
    fromColor: activeDrink.theme.accentColor,
    toColor: activeDrink.theme.accentColor,
    colorT0: 0,
  });

  const geomOf = useCallback((i: number) => {
    const el = labelRowRefs.current[i];
    const container = gridRef.current;
    if (!el || !container) {
      return { l: 0, w: 0, mid: 0, h: 0 };
    }
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      l: eRect.left - cRect.left + container.scrollLeft,
      w: eRect.width,
      mid: eRect.top - cRect.top + container.scrollTop + eRect.height / 2,
      h: eRect.height,
    };
  }, []);

  const snapDotToActive = useCallback(() => {
    const st = animRef.current;
    const g = geomOf(st.activeIdx);
    const dot = dotRef.current;
    if (!dot || g.w === 0) return;

    const x = g.l + DOT_SIZE / 2;
    const y = g.mid;
    dot.style.transform = `translate3d(${x - DOT_SIZE / 2}px, ${y - DOT_SIZE / 2}px, 0) scale(1, 1)`;
    dot.style.backgroundColor = st.toColor;
    dot.style.boxShadow = `0 0 10px ${st.toColor}, 0 0 18px ${st.toColor}88`;

    drinks.forEach((_, i) => {
      const sp = spacerRefs.current[i];
      if (sp) sp.style.width = i === st.activeIdx ? `${SLOT_W}px` : '0px';
      const tx = textRefs.current[i];
      if (tx) {
        tx.style.color = i === st.activeIdx ? ACTIVE_TEXT : INACTIVE_TEXT;
      }
    });
  }, [drinks, geomOf]);

  useEffect(() => {
    const id = requestAnimationFrame(snapDotToActive);
    window.addEventListener('resize', snapDotToActive);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', snapDotToActive);
    };
  }, [snapDotToActive, isOpen]);

  // Trigger 2D ballistic flight when activeIdx changes
  useEffect(() => {
    const st = animRef.current;
    if (st.activeIdx === activeIdx) return;

    const oldIdx = st.activeIdx;
    const gFrom = geomOf(oldIdx);
    const gTo = geomOf(activeIdx);

    const x0 = gFrom.l + DOT_SIZE / 2;
    const y0 = gFrom.mid;
    const tx = gTo.l + DOT_SIZE / 2;
    const ty = gTo.mid;
    const dist = Math.hypot(tx - x0, ty - y0);

    st.prevIdx = oldIdx;
    st.activeIdx = activeIdx;
    st.phase = 'flight';
    st.t0 = performance.now();
    st.x0 = x0;
    st.y0 = y0;
    st.tx = tx;
    st.ty = ty;
    st.arcH = Math.max(24, Math.min(68, dist * 0.28));
    st.fromColor = st.toColor;
    st.toColor = drinks[activeIdx]?.theme.accentColor ?? '#FF7A1A';
    st.colorT0 = performance.now();
  }, [activeIdx, drinks, geomOf]);

  // Continuous 60fps requestAnimationFrame physics loop
  useEffect(() => {
    let rafId = 0;
    let leanCurrentX = 0;
    let leanCurrentY = 0;

    const tick = (now: number) => {
      const st = animRef.current;
      const dot = dotRef.current;

      if (dot) {
        const colorProgress =
          st.colorT0 > 0 ? Math.min(1, (now - st.colorT0) / FLIGHT_MS) : 1;
        const currentDotColor = mixColor(st.fromColor, st.toColor, colorProgress);
        dot.style.backgroundColor = currentDotColor;
        dot.style.boxShadow = `0 0 10px ${currentDotColor}, 0 0 18px ${currentDotColor}80`;

        if (st.phase === 'flight') {
          const p = Math.min(1, (now - st.t0) / FLIGHT_MS);
          const x = lerp(st.x0, st.tx, p);
          const y = lerp(st.y0, st.ty, p) - 4 * st.arcH * p * (1 - p);

          let sx = 1;
          let sy = 1;
          if (p < 0.1) {
            const k = p / 0.1;
            const sq = (TAKEOFF_SQUASH / 100) * Math.sin(k * Math.PI);
            sx = 1 + sq;
            sy = 1 - sq;
          } else {
            const airP = (p - 0.1) / 0.9;
            const stretchAmt =
              (AIR_STRETCH / 100) * Math.sin(airP * Math.PI);
            sx = 1 + stretchAmt * 0.75;
            sy = 1 - stretchAmt * 0.35;
          }

          const eased = easeInOutCubic(p);
          const prevSp = spacerRefs.current[st.prevIdx];
          const nextSp = spacerRefs.current[st.activeIdx];
          if (prevSp) prevSp.style.width = `${(1 - eased) * SLOT_W}px`;
          if (nextSp) nextSp.style.width = `${eased * SLOT_W}px`;

          const fadeP = Math.min(1, (now - st.t0) / FADE_MS);
          const prevTxt = textRefs.current[st.prevIdx];
          const nextTxt = textRefs.current[st.activeIdx];
          if (prevTxt) {
            prevTxt.style.color = mixColor(ACTIVE_TEXT, INACTIVE_TEXT, fadeP);
          }
          if (nextTxt) {
            nextTxt.style.color = mixColor(INACTIVE_TEXT, ACTIVE_TEXT, fadeP);
          }

          dot.style.transform = `translate3d(${x - DOT_SIZE / 2}px, ${y - DOT_SIZE / 2}px, 0) scale(${sx}, ${sy})`;

          if (p >= 1) {
            st.phase = 'land';
            st.t0 = now;
            if (prevSp) prevSp.style.width = '0px';
            if (nextSp) nextSp.style.width = `${SLOT_W}px`;
          }
        } else if (st.phase === 'land') {
          const k = Math.min(1, (now - st.t0) / LAND_MS);
          const damp = Math.exp(-3.5 * k) * Math.cos(k * Math.PI * 1.5);
          const sq = (LAND_SQUASH / 100) * damp;
          const sx = 1 + sq;
          const sy = 1 - sq;

          dot.style.transform = `translate3d(${st.tx - DOT_SIZE / 2}px, ${st.ty - DOT_SIZE / 2}px, 0) scale(${sx}, ${sy})`;

          if (k >= 1) {
            st.phase = 'idle';
          }
        } else {
          const gActive = geomOf(st.activeIdx);
          let targetLeanX = 0;
          let targetLeanY = 0;

          if (st.hoverIdx !== null && st.hoverIdx !== st.activeIdx) {
            const gHover = geomOf(st.hoverIdx);
            const dx = gHover.l - gActive.l;
            const dy = gHover.mid - gActive.mid;
            const d = Math.hypot(dx, dy) || 1;
            targetLeanX = (dx / d) * LEAN_PX;
            targetLeanY = (dy / d) * LEAN_PX;
          }

          leanCurrentX += (targetLeanX - leanCurrentX) * 0.18;
          leanCurrentY += (targetLeanY - leanCurrentY) * 0.18;

          const x = gActive.l + DOT_SIZE / 2 + leanCurrentX;
          const y = gActive.mid + leanCurrentY;
          dot.style.transform = `translate3d(${x - DOT_SIZE / 2}px, ${y - DOT_SIZE / 2}px, 0) scale(1, 1)`;

          drinks.forEach((_, i) => {
            const tx = textRefs.current[i];
            if (!tx) return;
            if (i === st.activeIdx) {
              tx.style.color = ACTIVE_TEXT;
            } else if (i === st.hoverIdx) {
              tx.style.color = HOVER_TEXT;
            } else {
              tx.style.color = INACTIVE_TEXT;
            }
          });
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drinks, geomOf]);

  return (
    <>
      {/* Invisible left-edge hover trigger strip */}
      <div
        onMouseEnter={() => setIsOpen(true)}
        className="fixed left-0 top-0 bottom-0 z-30 w-5"
      />

      {/* Slide-out left drawer */}
      <aside
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className={`fixed left-0 top-0 bottom-0 z-40 flex w-[316px] flex-col border-r border-white/10 bg-[#070910]/92 px-4 py-5 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[340px] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Edge tab handle protruding when closed */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Смаки"
          className="absolute left-full top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 rounded-r-xl border border-l-0 border-white/15 bg-[#0a0d16]/85 px-1.5 py-3.5 text-slate-300 shadow-lg backdrop-blur-xl transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: activeDrink.theme.accentColor,
              boxShadow: `0 0 8px ${activeDrink.theme.accentColor}`,
            }}
          />
          <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[10px] font-bold tracking-[0.22em] uppercase">
            СМАКИ
          </span>
          <ChevronRight
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Drawer Header: УСІ СМАКИ + 1/9 */}
        <div className="mb-4 flex items-center justify-between px-1">
          <span className="font-display text-xs font-extrabold tracking-[0.18em] text-slate-200 uppercase">
            УСІ СМАКИ
          </span>
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-slate-300">
            {availableCount} / {drinks.length}
          </span>
        </div>

        {/* 3-Column Flavor Grid with scroll & room for Bouncing Dot arc */}
        <div
          ref={gridRef}
          className="relative min-h-0 flex-1 overflow-y-auto overflow-x-visible pt-6 pb-2 pr-1"
        >
          {/* Bouncing Dot */}
          <div
            ref={dotRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-30 rounded-full will-change-transform"
            style={{
              width: DOT_SIZE,
              height: DOT_SIZE,
              backgroundColor: activeDrink.theme.accentColor,
            }}
          />

          <div className="grid grid-cols-3 gap-2.5">
            {drinks.map((drink, idx) => {
              const isActive = drink.id === activeId;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => onSelect(drink.id)}
                  onMouseEnter={() => {
                    animRef.current.hoverIdx = idx;
                  }}
                  onMouseLeave={() => {
                    if (animRef.current.hoverIdx === idx) {
                      animRef.current.hoverIdx = null;
                    }
                  }}
                  className={`group relative flex flex-col items-center overflow-hidden rounded-xl border px-2 py-2.5 text-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-white/30'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                  style={{
                    background: isActive
                      ? `linear-gradient(160deg, ${drink.theme.accentColor}26 0%, rgba(16, 18, 26, 0.9) 65%, ${drink.theme.secondaryColor}1c 100%)`
                      : `linear-gradient(160deg, ${drink.theme.accentColor}0e 0%, rgba(14, 16, 22, 0.78) 70%, rgba(255,255,255,0.02) 100%)`,
                    borderColor: isActive ? `${drink.theme.accentColor}99` : undefined,
                    boxShadow: isActive
                      ? `0 0 18px -5px ${drink.theme.glowColor}`
                      : undefined,
                  }}
                >
                  {/* Status dot / 3D badge */}
                  <span
                    className={`mb-1.5 self-end rounded-full px-1.5 py-0.5 text-[8px] font-bold tracking-wider uppercase ${
                      drink.isAvailable
                        ? 'border border-emerald-400/35 bg-emerald-500/20 text-emerald-300'
                        : 'border border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    {drink.isAvailable ? '3D' : uk.sidebar.comingSoonBadge}
                  </span>

                  {/* Can-shaped medallion housing the unique flavor emblem */}
                  <div className="relative mb-2 flex h-14 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/40 shadow-inner">
                    <div className="absolute -top-0.5 h-1 w-6 rounded-t-sm bg-gradient-to-r from-slate-400 via-white to-slate-400 opacity-85" />
                    <FlavorEmblem
                      emblem={drink.emblem}
                      customLogoPath={drink.assets.customLogoPath}
                      accentColor={drink.theme.accentColor}
                      secondaryColor={drink.theme.secondaryColor}
                      isActive={isActive}
                    />
                    <div className="absolute -bottom-0.5 h-0.5 w-6 rounded-b-sm bg-gradient-to-r from-slate-500 via-slate-300 to-slate-500 opacity-75" />
                  </div>

                  {/* Label Row: [spacer][Flavor Name] where Bouncing Dot lands */}
                  <div
                    ref={(el) => {
                      labelRowRefs.current[idx] = el;
                    }}
                    className="flex w-full items-center justify-center overflow-hidden"
                  >
                    <span
                      ref={(el) => {
                        spacerRefs.current[idx] = el;
                      }}
                      className="inline-block shrink-0"
                      style={{ width: isActive ? `${SLOT_W}px` : '0px' }}
                    />
                    <span
                      ref={(el) => {
                        textRefs.current[idx] = el;
                      }}
                      className="truncate text-[10px] font-bold tracking-wide uppercase"
                      style={{
                        color: isActive ? ACTIVE_TEXT : INACTIVE_TEXT,
                      }}
                    >
                      {drink.shortName}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
