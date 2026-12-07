import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';
import { SectionId } from '../types';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print relative border-t border-white/[0.08] bg-obsidian-950 text-ash-300">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Identity */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-sunset-400">
              Yapay Zekâ ve Tasarım Dersi
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[0.12em] text-ash-100 sm:text-4xl">
              WALL-E — A FUTURE WORTH SAVING
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ash-300 sm:text-base">
              Bir farkındalık projesi. Bir düşünme deneyimi. Daha yaşanabilir bir gelecek.
            </p>
          </div>

          {/* Center Navigation */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash-400">
              BÖLÜMLER
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-block py-0.5 text-ash-300 transition-colors hover:text-sunset-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="flex lg:col-span-2 lg:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-obsidian-900 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ash-100 transition-all duration-300 hover:border-sunset-500/60 hover:bg-sunset-500/10 hover:text-sunset-300"
            >
              <span>Yukarı Çık</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="editorial-rule my-10" />

        <div className="flex flex-col gap-3 text-xs leading-relaxed text-ash-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Eğitim ve Film Analizi Beyanı: Bu etkileşimli platform, “WALL-E Film Analizi ve
            Yapay Zekâ Destekli Tasarım Üretimleri” dersi kapsamında akademik inceleme ve sosyal
            farkındalık amacıyla tasarlanmıştır. Film kareleri ve fragman kesitleri Disney·Pixar
            (2008) WALL-E yapımına aittir.
          </p>
          <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-ash-500">
            YEREL &amp; GİZLİLİK ODAKLI
          </p>
        </div>
      </div>
    </footer>
  );
}
