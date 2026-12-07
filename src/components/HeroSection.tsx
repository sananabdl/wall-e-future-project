import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ClipboardEdit,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SectionId } from '../types';
import { DustParticles } from './DustParticles';

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const HERO_VIDEO_SRC = '/videos/wall-e-hero.mp4';
const VIDEO_START_OFFSET_SEC = 25;
const VIDEO_LOOP_END_SEC = 132;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.2]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const seekToCinemaStart = () => {
      if (video.duration > VIDEO_START_OFFSET_SEC + 10) {
        video.currentTime = VIDEO_START_OFFSET_SEC;
      }
    };

    const handleLoadedMetadata = () => {
      seekToCinemaStart();
      if (!prefersReducedMotion) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        video.pause();
        setIsPlaying(false);
      }
    };

    const handleTimeUpdate = () => {
      if (
        video.duration > VIDEO_LOOP_END_SEC &&
        video.currentTime >= VIDEO_LOOP_END_SEC
      ) {
        video.currentTime = VIDEO_START_OFFSET_SEC;
      }
    };

    const handleEnded = () => {
      seekToCinemaStart();
      void video.play();
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [prefersReducedMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setIsPlaying(true));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().then(() => setIsPlaying(true));
    }
  };

  return (
    <section id="ana-sayfa" className="no-print relative">
      {/* FULL-SCREEN CINEMATIC VIDEO HERO */}
      <div
        ref={heroRef}
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-obsidian-950"
      >
        {/* Full-bleed Looping Official WALL-E Film Video Background */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <video
            ref={videoRef}
            src={HERO_VIDEO_SRC}
            autoPlay={!prefersReducedMotion}
            muted={isMuted}
            playsInline
            preload="auto"
            aria-label="WALL-E (2008) orijinal sinema fragmanı arka plan videosu"
            className="h-full w-full object-cover object-center brightness-[0.72]"
          />
        </motion.div>

        {/* Atmospheric Dust Motes */}
        <DustParticles />

        {/* Multi-layered Cinematic Lighting & Contrast Vignette for Crisp Typography over Video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-obsidian-950/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian-950/80 via-obsidian-950/50 to-obsidian-950/95 sm:bg-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-obsidian-950/90 via-obsidian-950/65 to-obsidian-950/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-obsidian-950 via-transparent to-obsidian-950/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_75%_50%,rgba(232,106,44,0.14),transparent_58%)]"
        />

        {/* Hero Editorial Content */}
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
          className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-28 pt-32 sm:px-8 lg:px-10"
        >
          <div className="max-w-3xl">
            {/* Subtle Film Telemetry Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-sunset-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            >
              <span className="h-[1px] w-8 bg-sunset-500" />
              <span>FİLM ANALİZİ VE FARKINDALIK DENEYİMİ</span>
            </motion.div>

            {/* Main Cinema Title */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-7xl font-semibold leading-[0.9] tracking-[0.18em] text-ash-100 drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-8xl lg:text-[7.5rem]"
            >
              WALL-E
            </motion.h1>

            {/* Secondary Title */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.38em] text-sunset-300 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-sm"
            >
              A FUTURE WORTH SAVING
            </motion.p>

            {/* Poetic Turkish Three-Line Headline */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 border-l-2 border-sunset-500/80 pl-5 sm:pl-7"
            >
              <p className="font-serif text-3xl font-normal leading-[1.22] text-ash-100 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-[2.75rem]">
                Bir gezegen.
                <br />
                Bir gelecek.
                <br />
                <span className="italic text-sunset-300">Bir seçim.</span>
              </p>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-7 max-w-xl text-base font-light leading-relaxed text-ash-100/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg"
            >
              Teknolojinin insanlığı nereye götürdüğünü ve geleceği kurtarmak için
              neleri değiştirmemiz gerektiğini keşfet.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => onNavigate('film-analizi')}
                className="group inline-flex items-center justify-center gap-3 rounded-sm bg-sunset-500 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian-950 shadow-amberGlow transition-all duration-300 hover:bg-sunset-400 focus-visible:ring-2 focus-visible:ring-sunset-300"
              >
                <span>KEŞFE BAŞLA</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('degerlendirme')}
                className="group inline-flex items-center justify-center gap-3 rounded-sm border border-white/25 bg-obsidian-950/65 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ash-100 backdrop-blur-sm transition-all duration-300 hover:border-sunset-400/70 hover:bg-obsidian-900/90 hover:text-sunset-300"
              >
                <ClipboardEdit className="h-4 w-4 text-sunset-400 transition-transform duration-300 group-hover:scale-110" />
                <span>DEĞERLENDİRMEYE GEÇ</span>
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Minimal Cinema Video Controls (Bottom Right) */}
        <div className="absolute bottom-7 right-6 z-20 flex items-center gap-2 sm:right-8 lg:right-10">
          <span className="hidden rounded-sm border border-white/10 bg-obsidian-950/70 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ash-300 backdrop-blur-md md:inline-block">
            WALL·E (2008) FRAGMAN
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Arka plan videosunu duraklat' : 'Arka plan videosunu oynat'}
            title={isPlaying ? 'Duraklat' : 'Oynat'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-obsidian-950/75 text-ash-100 backdrop-blur-md transition-colors hover:border-sunset-400/70 hover:text-sunset-300"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Video sesini aç' : 'Video sesini kapat'}
            title={isMuted ? 'Sesi Aç' : 'Sesi Kapat'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/20 bg-obsidian-950/75 text-ash-100 backdrop-blur-md transition-colors hover:border-sunset-400/70 hover:text-sunset-300"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4 text-sunset-400" />
            )}
          </button>
        </div>

        {/* Minimal Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => onNavigate('film-analizi')}
          aria-label="Film Analizi bölümüne kaydır"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="group absolute bottom-7 left-6 z-20 flex flex-col items-center gap-2 text-ash-300/85 transition-colors hover:text-sunset-300 sm:left-1/2 sm:-translate-x-1/2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
            KAYDIR
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-5 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/50 backdrop-blur-sm"
          >
            <ArrowDown className="h-3 w-3 text-sunset-400" />
          </motion.span>
        </motion.button>
      </div>

      {/* EDITORIAL OPENING MANIFESTO BAND */}
      <div className="relative border-y border-white/[0.06] bg-obsidian-950 py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sunset-500/40 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-10 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-sunset-400">
                PROLOG // GELECEĞE DAİR BİR SORGULAMA
              </p>
              <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.04em] text-ash-100 sm:text-6xl lg:text-[4.25rem]">
                GELECEĞİ KURTARMAK
                <span className="block text-sunset-400">
                  HÂLÂ BİZİM ELİMİZDE.
                </span>
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-5 lg:pb-1">
              <p className="font-serif text-xl italic leading-relaxed text-ash-100 sm:text-2xl">
                “Bir robotun gözünden insanlık, teknoloji ve yaşanabilir bir dünya
                üzerine düşünsel bir yolculuk.”
              </p>
              <div className="h-px w-14 bg-sunset-500/60" />
              <p className="text-sm leading-relaxed text-ash-300 sm:text-base">
                WALL-E yalnızca bir animasyon filmi değil; insanlığın
                teknolojiyle, doğayla ve kendi geleceğiyle kurduğu ilişkiye dair
                güçlü bir sorgulama.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
