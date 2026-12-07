import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Volume2, X } from 'lucide-react';
import { SoundPulse } from '../hooks/useWalleCursorSound';

interface WalleSoundOverlayProps {
  pulse: SoundPulse | null;
  isActive: boolean;
  showUnlockPrompt: boolean;
  onActivate: () => void;
  onDismissPrompt: () => void;
}

export function WalleSoundOverlay({
  pulse,
  isActive,
  showUnlockPrompt,
  onActivate,
  onDismissPrompt,
}: WalleSoundOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Subtle Visual Acoustic Ripple at Cursor Position when WALL-E Chirps */}
      {isActive && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          <AnimatePresence>
            {pulse && (
              <motion.span
                key={pulse.id}
                initial={{ opacity: 0.55, scale: 0.35 }}
                animate={{ opacity: 0, scale: 2.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  left: pulse.x - 16,
                  top: pulse.y - 16,
                }}
                className="absolute h-8 w-8 rounded-full border border-sunset-400/70 shadow-[0_0_16px_rgba(232,106,44,0.45)]"
              />
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Non-Intrusive Bottom-Left Audio Unlock Pill (only shown before first click) */}
      <AnimatePresence>
        {showUnlockPrompt && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            data-walle-sound-control="true"
            className="no-print fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full border border-sunset-500/40 bg-obsidian-950/90 py-2 pl-3.5 pr-2 text-xs text-ash-200 shadow-cinematic backdrop-blur-md sm:flex"
          >
            <button
              type="button"
              onClick={onActivate}
              className="group flex items-center gap-2.5 text-left transition-colors hover:text-sunset-300"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sunset-500/20 text-sunset-400">
                <Volume2 className="h-3.5 w-3.5" />
              </span>
              <span className="pr-1 font-medium tracking-wide">
                İmleçte <span className="text-sunset-300">WALL-E sesini</span> etkinleştirmek için tıklayın
              </span>
            </button>
            <button
              type="button"
              onClick={onDismissPrompt}
              aria-label="Ses bildirimini kapat"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ash-400 transition-colors hover:bg-white/10 hover:text-ash-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
