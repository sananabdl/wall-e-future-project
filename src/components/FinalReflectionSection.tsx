import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { ASSETS } from '../assets';

interface FinalReflectionSectionProps {
  onReviewThoughts: () => void;
}

export function FinalReflectionSection({
  onReviewThoughts,
}: FinalReflectionSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="sonuc"
      className="no-print relative flex min-h-[88vh] items-center justify-center overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-28 sm:py-36"
    >
      {/* Full-bleed Dark Landscape with Emerging Small Green Plant */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={ASSETS.finalPlant}
          alt="WALL-E ve EVE'in eski bot içindeki yeşil bitki filiziyle umut dolu anı — WALL-E (2008)"
          loading="lazy"
          initial={prefersReducedMotion ? false : { scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-center brightness-[0.52] contrast-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-obsidian-950/65"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-obsidian-950/95 via-obsidian-950/55 to-obsidian-950/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,7,9,0.78)_0%,rgba(6,7,9,0.35)_60%,rgba(6,7,9,0.92)_100%)]"
        />
      </div>

      {/* Centered Monumental Closing Statement */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-organic-500/40 bg-obsidian-950/85 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.26em] text-organic-300 backdrop-blur-md">
            <Sprout className="h-3.5 w-3.5" />
            <span>05 // SONUÇ VE FARKINDALIK</span>
          </span>

          <h2 className="mt-8 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.05em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:text-6xl lg:text-[4.5rem]">
            GELECEK, BUGÜN VERDİĞİMİZ
            <span className="block text-organic-300 drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]">
              KARARLARLA ŞEKİLLENİR.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl font-serif text-xl italic leading-relaxed text-ash-100 drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] sm:text-2xl lg:text-[1.65rem]">
            “Teknoloji bir araçtır. Onu nasıl kullandığımız ise geleceğimizi
            belirler.”
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={onReviewThoughts}
              className="group inline-flex items-center gap-3 rounded-sm border border-organic-400/60 bg-obsidian-950/80 px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-organic-300 shadow-greenGlow backdrop-blur-sm transition-all duration-300 hover:border-organic-300 hover:bg-organic-500 hover:text-obsidian-950"
            >
              <span>DÜŞÜNCELERİMİ GÖZDEN GEÇİR</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
