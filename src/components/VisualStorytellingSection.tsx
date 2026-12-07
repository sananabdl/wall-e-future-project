import { motion, useReducedMotion } from 'framer-motion';
import { ASSETS } from '../assets';
import { STORY_BLOCKS } from '../data/content';

const ATMOSPHERE_STYLE = {
  waste: {
    tagColor: 'text-sunset-400',
    ruleColor: 'bg-sunset-500',
    glow: 'from-sunset-500/15 via-transparent to-transparent',
  },
  tech: {
    tagColor: 'text-orbital-300',
    ruleColor: 'bg-orbital-400',
    glow: 'from-orbital-500/15 via-transparent to-transparent',
  },
  nature: {
    tagColor: 'text-ash-200',
    ruleColor: 'bg-ash-300',
    glow: 'from-ash-300/10 via-transparent to-transparent',
  },
  hope: {
    tagColor: 'text-organic-300',
    ruleColor: 'bg-organic-400',
    glow: 'from-organic-500/20 via-transparent to-transparent',
  },
};

export function VisualStorytellingSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="storytelling-heading"
      className="no-print relative border-t border-white/[0.06] bg-gradient-to-b from-obsidian-950 via-obsidian-900 to-obsidian-950 py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Dramatic Section Opening */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-sunset-400">
            SİNEMATİK GÖRSEL ANLATI
          </p>
          <h2
            id="storytelling-heading"
            className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.05em] text-ash-100 sm:text-6xl lg:text-7xl"
          >
            İNSANLIK DEĞİŞMEZSE,
            <span className="block text-sunset-400">GELECEK DEĞİŞMEZ.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-ash-300 sm:text-base">
            Terk edilmiş bir yeryüzünden yeniden filizlenen tek bir umut izine
            uzanan dört sahne; görsel atmosferin düşüncelerimizi nasıl
            biçimlendirdiğini gözler önüne serer.
          </p>

          {/* Chromatic Progression Bar */}
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ash-400">
            <span className="text-sunset-400">ATIK</span>
            <span className="h-px flex-1 bg-gradient-to-r from-sunset-500 via-orbital-400 to-organic-400" />
            <span className="text-organic-300">UMUT</span>
          </div>
        </motion.div>

        {/* Alternating Image & Text Editorial Chapters */}
        <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-32">
          {STORY_BLOCKS.map((block, index) => {
            const isReversed = index % 2 === 1;
            const style = ATMOSPHERE_STYLE[block.atmosphere];
            const imageSrc = ASSETS[block.imageKey];
            const isHope = block.atmosphere === 'hope';

            return (
              <motion.article
                key={block.chapter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Cinematic Widescreen Image Frame */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`group relative overflow-hidden rounded-sm border bg-obsidian-950 shadow-cinematic ${
                      isHope
                        ? 'border-organic-500/35 shadow-greenGlow'
                        : 'border-white/[0.08]'
                    }`}
                  >
                    <motion.div
                      initial={prefersReducedMotion ? false : { scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                      className="aspect-[16/10] w-full overflow-hidden"
                    >
                      <img
                        src={imageSrc}
                        alt={`${block.tag} — ${block.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      />
                    </motion.div>
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${style.glow}`}
                    />
                    <div className="absolute bottom-4 left-4 rounded-sm border border-white/10 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ash-200 backdrop-blur-sm">
                      {block.chapter}
                    </div>
                  </div>
                </div>

                {/* Editorial Text Column */}
                <div
                  className={`lg:col-span-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.26em] ${style.tagColor}`}
                  >
                    {block.tag}
                  </p>

                  <h3 className="mt-4 font-display text-3xl font-semibold uppercase leading-[1.06] tracking-[0.03em] text-ash-100 sm:text-4xl lg:text-[2.65rem]">
                    {block.title}
                  </h3>

                  <div className={`mt-5 h-[2px] w-12 ${style.ruleColor}`} />

                  <p className="mt-6 font-serif text-xl italic leading-relaxed text-ash-100 sm:text-2xl">
                    {block.lead}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ash-300 sm:text-[15px]">
                    {block.body}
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
