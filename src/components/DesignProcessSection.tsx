import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Clapperboard,
  Code2,
  Film,
  Globe,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { PROCESS_STAGES } from '../data/content';
import { ProcessStageData } from '../types';

const STAGE_ICONS: Record<ProcessStageData['iconName'], typeof Film> = {
  film: Film,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  code: Code2,
  globe: Globe,
  clapperboard: Clapperboard,
};

export function DesignProcessSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="tasarim-yaklasimi"
      className="no-print relative border-t border-white/[0.06] bg-obsidian-900 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85 }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-sunset-400">
              <span className="h-px w-8 bg-sunset-500" />
              <span>03 // TASARIM YAKLAŞIMI</span>
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.04em] text-ash-100 sm:text-6xl">
              FİKİRLERDEN
              <span className="block text-ash-300">DİJİTAL ÜRETİME.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ash-300 sm:text-base">
              Film çözümlemesinden etkileşimli arayüzlere ve farkındalık
              videosuna uzanan çok katmanlı üretim süreci; analitik gözlem ile
              özgün tasarım kararlarını bir araya getirir. Kendi üretim
              deneyiminizi bir sonraki değerlendirme bölümünde detaylandırabilirsiniz.
            </p>
          </div>
        </motion.div>

        {/* Desktop Horizontal Timeline Track */}
        <div className="relative mt-16 hidden lg:block">
          {/* Background connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-7 h-px bg-white/[0.1]"
          />
          {/* Highlighted progress line up to active stage */}
          <motion.div
            aria-hidden="true"
            className="absolute left-8 top-7 h-[2px] bg-gradient-to-r from-sunset-500 via-sunset-400 to-organic-400"
            animate={{
              width: `${(activeIndex / (PROCESS_STAGES.length - 1)) * 90}%`,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="grid grid-cols-6 gap-5">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.iconName];
              const isActive = activeIndex === idx;
              const isPassed = idx <= activeIndex;

              return (
                <motion.button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="group relative flex flex-col items-start text-left focus-visible:rounded-sm"
                >
                  {/* Node Circle */}
                  <div
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'scale-105 border-sunset-400 bg-obsidian-950 text-sunset-300 shadow-amberGlow'
                        : isPassed
                          ? 'border-sunset-500/50 bg-obsidian-950 text-sunset-400'
                          : 'border-white/15 bg-obsidian-950 text-ash-400 group-hover:border-white/30 group-hover:text-ash-200'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card Body */}
                  <div
                    className={`mt-6 flex h-full w-full flex-col rounded-sm border p-5 transition-all duration-300 ${
                      isActive
                        ? 'border-sunset-500/45 bg-obsidian-950 shadow-cinematic'
                        : 'border-white/[0.07] bg-obsidian-950/60 group-hover:border-white/[0.15]'
                    }`}
                  >
                    <span className="font-mono text-xs font-medium tracking-[0.22em] text-sunset-400">
                      {stage.step}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold uppercase leading-tight tracking-[0.05em] text-ash-100">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-ash-300">
                      {stage.summary}
                    </p>
                    <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ash-400">
                      {stage.focus}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-12 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-sunset-500/70 via-white/15 to-organic-400/70"
          />
          <ol className="space-y-6">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.iconName];

              return (
                <motion.li
                  key={stage.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  className="relative pl-16"
                >
                  <div className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border border-sunset-500/45 bg-obsidian-950 text-sunset-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="rounded-sm border border-white/[0.08] bg-obsidian-950/85 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs tracking-[0.22em] text-sunset-400">
                        {stage.step} — AŞAMA
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ash-400">
                        {stage.focus}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.05em] text-ash-100">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ash-300">
                      {stage.summary}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
