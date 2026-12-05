import { motion } from 'framer-motion';
import { Flame, Sparkles, BatteryCharging, FlaskConical, Pill, Zap } from 'lucide-react';
import type { DrinkItem } from '../../data/drinks';
import { uk } from '../../i18n/uk';

interface DrinkInfoPanelProps {
  drink: DrinkItem;
}

export function DrinkInfoPanel({ drink }: DrinkInfoPanelProps) {
  const specItems = [
    {
      icon: BatteryCharging,
      label: uk.drinkInfo.specs.volume,
      value: drink.specs.volume,
    },
    {
      icon: Zap,
      label: uk.drinkInfo.specs.caffeine,
      value: drink.specs.caffeine,
    },
    {
      icon: FlaskConical,
      label: uk.drinkInfo.specs.taurine,
      value: drink.specs.taurine,
    },
    {
      icon: Pill,
      label: uk.drinkInfo.specs.vitamins,
      value: drink.specs.vitamins,
    },
    {
      icon: Flame,
      label: uk.drinkInfo.specs.calories,
      value: drink.specs.calories,
    },
  ];

  return (
    <motion.div
      key={drink.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-5"
    >
      {/* Brand + Name + Slogan */}
      <div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: drink.theme.accentColor }}
          />
          <span className="text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase">
            {drink.brand}
          </span>
        </div>

        <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl xl:text-6xl">
          {drink.name}
        </h1>

        <p
          className="mt-2 font-display text-sm font-bold tracking-[0.12em] uppercase sm:text-base"
          style={{ color: drink.theme.accentColor }}
        >
          {drink.slogan}
        </p>
      </div>

      {/* Taste profile + description */}
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
          <Sparkles className="h-3.5 w-3.5" style={{ color: drink.theme.secondaryColor }} />
          <span>{uk.drinkInfo.tasteProfileLabel}:</span>
          <span className="text-slate-200 normal-case tracking-normal">
            {drink.tasteProfile}
          </span>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {drink.description}
        </p>
      </div>

      {/* Monster-style Legend Block */}
      <div
        className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5"
        style={{
          boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.08), 0 12px 32px -12px ${drink.theme.glowColor}`,
        }}
      >
        <div
          className="absolute left-0 top-0 h-full w-1"
          style={{
            background: `linear-gradient(to bottom, ${drink.theme.accentColor}, ${drink.theme.secondaryColor})`,
          }}
        />
        <h2 className="font-display mb-2 text-xs font-bold tracking-[0.18em] text-white/90 uppercase">
          {uk.drinkInfo.legendTitle}
        </h2>
        <p className="text-sm leading-relaxed text-slate-300/95">
          {drink.legend}
        </p>
      </div>

      {/* Key Specs Grid */}
      <div>
        <h3 className="font-display mb-3 text-xs font-bold tracking-[0.18em] text-slate-400 uppercase">
          {uk.drinkInfo.specsTitle}
        </h3>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {specItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                  <Icon
                    className="h-3.5 w-3.5"
                    style={{ color: drink.theme.accentColor }}
                  />
                  <span>{item.label}</span>
                </div>
                <div className="text-sm font-semibold text-white">
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
