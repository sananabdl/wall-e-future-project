import { motion, useReducedMotion } from 'framer-motion';
import { ASSETS } from '../assets';
import { ANALYSIS_CARDS } from '../data/content';

const ACCENT_STYLES = {
  sunset: {
    bar: 'bg-sunset-500',
    badge: 'text-sunset-400',
    borderHover: 'group-hover:border-sunset-500/45',
    numberGlow: 'group-hover:text-sunset-400/90',
  },
  orbital: {
    bar: 'bg-orbital-400',
    badge: 'text-orbital-300',
    borderHover: 'group-hover:border-orbital-400/45',
    numberGlow: 'group-hover:text-orbital-300/90',
  },
  organic: {
    bar: 'bg-organic-400',
    badge: 'text-organic-300',
    borderHover: 'group-hover:border-organic-400/45',
    numberGlow: 'group-hover:text-organic-300/90',
  },
};

export function FilmAnalysisSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="film-analizi"
      className="no-print relative bg-obsidian-900 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-sunset-400">
              <span className="h-px w-8 bg-sunset-500" />
              <span>01 // FİLM ANALİZİ</span>
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.04em] text-ash-100 sm:text-6xl">
              YALNIZCA BİR FİLM DEĞİL,
              <span className="block text-ash-300">BİR UYARI.</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-ash-300 sm:text-base">
              2008 yapımı WALL-E, uzak bir bilimkurgu fantezisi kurmak yerine
              bugünün tüketim reflekslerini, ekran bağımlılığını ve ekolojik
              kayıtsızlığını sessiz bir sinematik büyüteç altına alır.
            </p>
          </div>
        </motion.div>

        {/* Three Large Editorial Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {ANALYSIS_CARDS.map((card, index) => {
            const accent = ACCENT_STYLES[card.accent];
            const imageSrc = ASSETS[card.imageKey];

            return (
              <motion.article
                key={card.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-sm border border-white/[0.08] bg-obsidian-950 p-7 shadow-cinematic transition-colors duration-500 sm:min-h-[540px] lg:min-h-[580px] lg:p-8 ${accent.borderHover}`}
              >
                {/* Cinematic Background Image with Subtle Hover Zoom */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={`${card.title} — WALL-E (2008) film sahnesi`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      card.imageKey === 'cardWaste'
                        ? 'object-[72%_center]'
                        : card.imageKey === 'cardHope'
                          ? 'object-[46%_40%]'
                          : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/75 to-obsidian-950/30 transition-opacity duration-500 group-hover:opacity-90" />
                </div>

                {/* Top Sculptural Number & Subtitle */}
                <div className="relative z-10 flex items-start justify-between">
                  <span
                    className={`font-display text-6xl font-semibold leading-none tracking-tight text-white/25 transition-colors duration-500 sm:text-7xl ${accent.numberGlow}`}
                  >
                    {card.number}
                  </span>
                  <span
                    className={`rounded-sm border border-white/10 bg-obsidian-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm ${accent.badge}`}
                  >
                    KART {card.number}
                  </span>
                </div>

                {/* Bottom Editorial Copy */}
                <div className="relative z-10 mt-auto pt-24">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash-300">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold uppercase tracking-[0.06em] text-ash-100 sm:text-[2rem]">
                    {card.title}
                  </h3>

                  <div className="mt-4 h-[2px] w-10 overflow-hidden bg-white/15 transition-all duration-500 group-hover:w-20">
                    <div className={`h-full w-full ${accent.bar}`} />
                  </div>

                  <p className="mt-5 text-[15px] font-medium leading-relaxed text-ash-100">
                    {card.description}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-ash-300/90">
                    {card.footnote}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
