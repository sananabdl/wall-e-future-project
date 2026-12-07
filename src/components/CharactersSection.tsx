import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, HeartHandshake } from 'lucide-react';
import { ASSETS } from '../assets';
import { CHARACTERS, COMPARISON_PILLARS } from '../data/content';

export function CharactersSection() {
  const [hoveredId, setHoveredId] = useState<'walle' | 'eve' | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="karakterler"
      className="no-print relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-sunset-400">
              <span className="h-px w-8 bg-sunset-500" />
              <span>02 // KARAKTER ANALİZİ</span>
            </div>
            <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.04em] text-ash-100 sm:text-6xl">
              WALL-E <span className="font-serif italic text-ash-400">&amp;</span> EVE
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-ash-300 sm:text-base">
            Biri toz ve pas içinde insanlığın bıraktığı hafızayı toplayan eski
            bir yeryüzü birimi; diğeri pürüzsüz bir yörünge zekâsı. İki zıt
            tasarım dili, teknolojinin iki farklı yüzünü temsil eder.
          </p>
        </motion.div>
      </div>

      {/* Immersive Split-Screen Presentation */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-sm border border-white/[0.08] lg:grid-cols-2">
          {CHARACTERS.map((char) => {
            const isWalle = char.id === 'walle';
            const isHovered = hoveredId === char.id;
            const isOtherHovered = hoveredId !== null && hoveredId !== char.id;
            const imgSrc = ASSETS[char.imageKey];

            return (
              <motion.article
                key={char.id}
                onMouseEnter={() => setHoveredId(char.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.85, delay: isWalle ? 0 : 0.14 }}
                className={`group relative flex flex-col overflow-hidden bg-obsidian-950 transition-all duration-700 ${
                  isWalle
                    ? 'border-b border-white/[0.08] lg:border-b-0 lg:border-r'
                    : ''
                } ${isOtherHovered ? 'lg:opacity-75' : 'opacity-100'}`}
              >
                {/* Unobstructed Portrait Showcase Frame */}
                <div className="relative h-[340px] w-full overflow-hidden bg-obsidian-950 sm:h-[420px]">
                  <img
                    src={imgSrc}
                    alt={`${char.name} — WALL-E (2008) orijinal film sahnesi`}
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-1000 ease-out ${
                      isWalle ? 'object-[center_35%]' : 'object-[26%_35%]'
                    } ${isHovered ? 'scale-[1.06]' : 'scale-100'}`}
                  />
                  {/* Soft top & bottom seam gradients leaving the robot completely unobstructed */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-obsidian-950/80 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian-950 via-obsidian-950/45 to-transparent"
                  />

                  {/* Top Identity Bar */}
                  <div className="absolute inset-x-6 top-6 z-10 flex items-center justify-between gap-4 sm:inset-x-8">
                    <span
                      className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-md ${
                        isWalle
                          ? 'border-sunset-500/40 bg-obsidian-950/80 text-sunset-300'
                          : 'border-orbital-400/40 bg-obsidian-950/80 text-orbital-300'
                      }`}
                    >
                      {isWalle ? (
                        <HeartHandshake className="h-3.5 w-3.5" />
                      ) : (
                        <Cpu className="h-3.5 w-3.5" />
                      )}
                      <span>{char.classification}</span>
                    </span>
                    <span className="rounded-sm bg-obsidian-950/70 px-2 py-1 font-mono text-[11px] text-ash-300 backdrop-blur-sm">
                      {isWalle ? 'UNIT // 01' : 'UNIT // 02'}
                    </span>
                  </div>
                </div>

                {/* Seamless Obsidian Dossier Panel Below Artwork */}
                <div className="relative flex flex-1 flex-col justify-between p-8 sm:p-10 lg:p-11">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                      isHovered ? 'opacity-100' : 'opacity-45'
                    } ${
                      isWalle
                        ? 'bg-[radial-gradient(circle_at_15%_100%,rgba(232,106,44,0.14),transparent_62%)]'
                        : 'bg-[radial-gradient(circle_at_85%_100%,rgba(126,200,234,0.12),transparent_62%)]'
                    }`}
                  />

                  <div className="relative z-10">
                    <h3 className="font-display text-5xl font-semibold tracking-[0.14em] text-ash-100 sm:text-6xl">
                      {char.name}
                    </h3>
                    <p
                      className={`mt-2 font-serif text-xl italic sm:text-2xl ${
                        isWalle ? 'text-sunset-300' : 'text-orbital-300'
                      }`}
                    >
                      {char.tagline}
                    </p>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-ash-200 sm:text-[15px]">
                      {char.summary}
                    </p>
                  </div>

                  {/* Thematic Keywords */}
                  <div className="relative z-10 mt-7 flex flex-wrap gap-2">
                    {char.themes.map((theme) => (
                      <span
                        key={theme}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 ${
                          isWalle
                            ? 'border-sunset-500/30 bg-sunset-900/30 text-sunset-300 group-hover:border-sunset-400/60'
                            : 'border-orbital-400/30 bg-orbital-500/10 text-orbital-300 group-hover:border-orbital-300/60'
                        }`}
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-4 text-right font-mono text-[10px] tracking-[0.14em] text-ash-500">
          * Görseller Disney·Pixar yapımı WALL-E (2008) filminden akademik inceleme amaçlı orijinal sahnelerdir.
        </p>

        {/* Comparison Editorial Section */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.85 }}
          className="mt-24 rounded-sm border border-white/[0.08] bg-obsidian-900/80 p-8 sm:p-12 lg:p-14"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-sunset-400">
                KARŞILAŞTIRMALI OKUMA
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold uppercase leading-[1.06] tracking-[0.04em] text-ash-100 sm:text-5xl">
                İKİ FARKLI YAKLAŞIM,
                <span className="block text-ash-300">ORTAK BİR GELECEK.</span>
              </h3>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ash-300 sm:text-base">
                WALL-E’nin duyarlı gözlemi ile EVE’in otonom karar mimarisi bir
                araya geldiğinde film önemli bir soruyu açığa çıkarır: İleri
                teknoloji ancak insani değerler ve etik sorumlulukla buluştuğunda
                yaşamı koruyabilir.
              </p>
            </div>
          </div>

          <div className="editorial-rule my-10" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {COMPARISON_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={`rounded-sm border border-white/[0.06] bg-obsidian-950/75 p-6 transition-colors duration-300 hover:border-white/[0.16] ${
                  idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sunset-400">
                  {pillar.label}
                </p>
                <h4 className="mt-3 text-base font-semibold text-ash-100">
                  {pillar.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ash-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
