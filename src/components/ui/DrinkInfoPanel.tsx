import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { Flame, BatteryCharging, FlaskConical, Pill, Zap } from 'lucide-react';
import type { DrinkItem } from '../../data/drinks';
import { uk } from '../../i18n/uk';

interface DrinkInfoPanelProps {
  drink: DrinkItem;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DrinkInfoPanel({ drink }: DrinkInfoPanelProps) {
  const prefersReducedMotion = useReducedMotion();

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

  const containerVariants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.1 } },
      }
    : {
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.052,
          },
        },
        exit: {
          opacity: 0,
          y: -12,
          filter: 'blur(5px)',
          transition: {
            duration: 0.15,
            ease: [0.4, 0, 1, 1],
          },
        },
      };

  const badgeVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.28, ease: EASE_OUT_EXPO },
        },
      };

  const titleMaskVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { y: '105%', opacity: 0, filter: 'blur(6px)' },
        visible: {
          y: '0%',
          opacity: 1,
          filter: 'blur(0px)',
          transition: { duration: 0.36, ease: EASE_OUT_EXPO },
        },
      };

  const sloganVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, x: -14 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.3, ease: EASE_OUT_EXPO },
        },
      };

  const descriptionVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.32, ease: EASE_OUT_EXPO },
        },
      };

  const legendVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.34, ease: EASE_OUT_EXPO },
        },
      };

  const specsContainerVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.26,
            ease: EASE_OUT_EXPO,
            staggerChildren: 0.035,
          },
        },
      };

  const specItemVariants: Variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.24, ease: EASE_OUT_EXPO },
        },
      };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={drink.id}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex flex-col gap-5"
      >
        {/* Brand + Name + Slogan */}
        <div>
          <motion.div
            variants={badgeVariants}
            className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: drink.theme.accentColor }}
            />
            <span className="text-xs font-semibold tracking-[0.18em] text-slate-200 uppercase">
              {drink.brand}
              {drink.edition ? ` • ${drink.edition}` : ''}
            </span>
          </motion.div>

          {/* Overflow-hidden mask with vertical padding so Ukrainian glyphs (Ї, Й, Щ, Ц) never clip */}
          <div className="overflow-hidden py-1 -my-1">
            <motion.h1
              variants={titleMaskVariants}
              className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl xl:text-6xl"
            >
              {drink.name}
            </motion.h1>
          </div>

          <motion.p
            variants={sloganVariants}
            className="mt-2 font-display text-sm font-bold tracking-[0.12em] uppercase sm:text-base"
            style={{ color: drink.theme.accentColor }}
          >
            {drink.slogan}
          </motion.p>
        </div>

        {/* Taste profile + description */}
        <motion.div variants={descriptionVariants} className="space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            <span>{uk.drinkInfo.tasteProfileLabel}:</span>
            <span className="text-slate-200 normal-case tracking-normal">
              {drink.tasteProfile}
            </span>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {drink.description}
          </p>
        </motion.div>

        {/* Monster-style Legend Block */}
        <motion.div
          variants={legendVariants}
          className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md sm:p-5"
          style={{
            boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.08), 0 12px 32px -12px ${drink.theme.glowColor}`,
          }}
        >
          <h2 className="font-display mb-2 text-xs font-bold tracking-[0.18em] text-white/90 uppercase">
            {uk.drinkInfo.legendTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300/95">
            {drink.legend}
          </p>
        </motion.div>

        {/* Key Specs Strip with internal left-to-right mini-cascade */}
        <motion.div variants={specsContainerVariants}>
          <h3 className="font-display mb-3 text-xs font-bold tracking-[0.18em] text-slate-400 uppercase">
            {uk.drinkInfo.specsTitle}
          </h3>
          <div className="flex flex-wrap items-stretch gap-y-4">
            {specItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={specItemVariants}
                  className="flex items-stretch"
                >
                  <div className="flex flex-col justify-center pr-4 sm:pr-5">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                      <Icon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: drink.theme.accentColor }}
                      />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {item.value}
                    </div>
                  </div>

                  {idx < specItems.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="animate-spec-divider mr-4 w-[2px] self-stretch rounded-full sm:mr-5"
                      style={{
                        backgroundImage: `linear-gradient(180deg, transparent 0%, ${drink.theme.accentColor} 28%, ${drink.theme.secondaryColor} 72%, transparent 100%)`,
                        boxShadow: `0 0 10px ${drink.theme.glowColor}`,
                        animationDelay: `${idx * 0.45}s`,
                      }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
