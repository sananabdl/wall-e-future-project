import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';
import { SectionId } from '../types';

interface NavbarProps {
  activeSection: SectionId;
  completedCount: number;
  totalQuestions: number;
  soundEnabled: boolean;
  soundActive: boolean;
  soundSpeaking: boolean;
  onToggleSound: () => void;
  onNavigate: (sectionId: SectionId) => void;
}

export function Navbar({
  activeSection,
  completedCount,
  totalQuestions,
  soundEnabled,
  soundActive,
  soundSpeaking,
  onToggleSound,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-obsidian-950/95 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-obsidian-950/80 via-obsidian-950/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#ana-sayfa"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('ana-sayfa');
          }}
          className="group flex min-w-0 items-center gap-2.5 focus-visible:rounded sm:gap-3"
          aria-label="WALL-E Digital Reflection Ana Sayfa"
        >
          <span className="flex h-2.5 w-2.5 shrink-0 items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-sunset-500 transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span className="flex min-w-0 items-baseline gap-1.5 sm:gap-2">
            <span className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-[0.18em] text-ash-100 sm:text-xl sm:tracking-[0.22em]">
              WALL-E
            </span>
            <span className="shrink-0 text-ash-500">/</span>
            <span className="truncate whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-ash-300 transition-colors group-hover:text-sunset-300 sm:text-[11px] sm:tracking-[0.22em]">
              DIGITAL REFLECTION
            </span>
          </span>
        </a>

        {/* Desktop Navigation + WALL-E Cursor Sound Control */}
        <div className="hidden items-center gap-4 lg:flex">
          <nav aria-label="Ana gezinme" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const isEval = item.id === 'degerlendirme';

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors duration-300 ${
                    isActive
                      ? 'text-ash-100'
                      : 'text-ash-300 hover:text-ash-100'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{item.label}</span>
                    {isEval && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none transition-colors ${
                          completedCount === totalQuestions
                            ? 'bg-organic-500/20 text-organic-300'
                            : completedCount > 0
                              ? 'bg-sunset-500/20 text-sunset-300'
                              : 'bg-white/[0.06] text-ash-400'
                        }`}
                        title={`Değerlendirme ilerlemesi: ${completedCount}/${totalQuestions}`}
                      >
                        {completedCount}/{totalQuestions}
                      </span>
                    )}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-sunset-500"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* WALL-E Cursor Sound Toggle */}
          <button
            type="button"
            data-walle-sound-control="true"
            onClick={onToggleSound}
            aria-pressed={soundActive}
            aria-label={
              soundActive
                ? 'WALL-E imleç sesini kapat'
                : 'WALL-E imleç sesini aç'
            }
            title={
              soundActive
                ? 'WALL-E İmleç Sesi Açık (Kapatmak için tıklayın)'
                : soundEnabled
                  ? 'WALL-E İmleç Sesini Etkinleştir'
                  : 'WALL-E İmleç Sesi Kapalı (Açmak için tıklayın)'
            }
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
              soundActive
                ? 'border-sunset-500/50 bg-sunset-500/15 text-sunset-300'
                : 'border-white/15 bg-obsidian-900/70 text-ash-300 hover:border-sunset-500/40 hover:text-sunset-300'
            }`}
          >
            {soundActive ? (
              <Volume2 className="h-3.5 w-3.5 text-sunset-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-ash-400" />
            )}
            <span>WALL-E SESİ</span>
            {soundActive && (
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span
                  className={`w-[2px] rounded-full bg-sunset-400 transition-all duration-150 ${
                    soundSpeaking ? 'h-3' : 'h-1'
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-sunset-300 transition-all duration-150 ${
                    soundSpeaking ? 'h-2' : 'h-1.5'
                  }`}
                />
                <span
                  className={`w-[2px] rounded-full bg-sunset-400 transition-all duration-150 ${
                    soundSpeaking ? 'h-2.5' : 'h-1'
                  }`}
                />
              </span>
            )}
          </button>
        </div>

        {/* Mobile Controls (Sound Toggle + Hamburger) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            data-walle-sound-control="true"
            onClick={onToggleSound}
            aria-pressed={soundActive}
            aria-label={
              soundActive
                ? 'WALL-E imleç sesini kapat'
                : 'WALL-E imleç sesini aç'
            }
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
              soundActive
                ? 'border-sunset-500/50 bg-sunset-500/15 text-sunset-300'
                : 'border-white/10 bg-obsidian-900/70 text-ash-300 hover:border-sunset-500/50 hover:text-sunset-300'
            }`}
          >
            {soundActive ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-obsidian-900/70 text-ash-100 transition-colors hover:border-sunset-500/50 hover:text-sunset-300"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobil gezinme"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-obsidian-950/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                const isEval = item.id === 'degerlendirme';

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-white/[0.05] py-4 text-base font-medium transition-colors ${
                      isActive ? 'text-sunset-400' : 'text-ash-200 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-ash-500">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {isEval && (
                      <span className="rounded-full border border-white/10 bg-obsidian-800 px-2.5 py-1 font-mono text-xs text-sunset-300">
                        {completedCount}/{totalQuestions}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
