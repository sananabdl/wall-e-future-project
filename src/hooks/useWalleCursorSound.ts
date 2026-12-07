import { useCallback, useEffect, useRef, useState } from 'react';
import { walleAudio, WalleSoundKind } from '../utils/walleAudioEngine';

const PREF_KEY = 'walle_cursor_sound_enabled_v1';

export interface SoundPulse {
  id: number;
  x: number;
  y: number;
  kind: WalleSoundKind;
}

function loadEnabledPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(PREF_KEY);
    if (stored === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function useWalleCursorSound() {
  const [enabled, setEnabled] = useState<boolean>(loadEnabledPref);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [pulse, setPulse] = useState<SoundPulse | null>(null);
  const [promptDismissed, setPromptDismissed] = useState<boolean>(false);

  const lastPointRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const distAccumRef = useRef<number>(0);
  const lastSoundTimeRef = useRef<number>(0);
  const stepCounterRef = useRef<number>(0);
  const speakingTimerRef = useRef<number | null>(null);
  const pulseIdRef = useRef<number>(0);

  const triggerVisualPulse = useCallback(
    (x: number, y: number, kind: WalleSoundKind) => {
      setIsSpeaking(true);
      pulseIdRef.current += 1;
      setPulse({ id: pulseIdRef.current, x, y, kind });

      if (speakingTimerRef.current) {
        window.clearTimeout(speakingTimerRef.current);
      }
      speakingTimerRef.current = window.setTimeout(() => {
        setIsSpeaking(false);
      }, 420);
    },
    []
  );

  const activateAudio = useCallback(
    async (playConfirmation = true) => {
      const ok = await walleAudio.unlock();
      if (ok) {
        setUnlocked(true);
        if (playConfirmation) {
          walleAudio.playWalleMotif(0.5, 0.45);
          triggerVisualPulse(window.innerWidth * 0.5, 80, 'motif');
        }
      }
      return ok;
    },
    [triggerVisualPulse]
  );

  const toggleSound = useCallback(async () => {
    if (!enabled) {
      setEnabled(true);
      try {
        window.localStorage.setItem(PREF_KEY, 'true');
      } catch {
        // ignore
      }
      const ok = await walleAudio.unlock();
      if (ok) {
        setUnlocked(true);
        walleAudio.playSolarChime();
        window.setTimeout(() => walleAudio.playWalleMotif(0.5, 0.5), 260);
        triggerVisualPulse(window.innerWidth * 0.5, 80, 'chime');
      }
      return;
    }

    if (!unlocked) {
      // Enabled by default but awaiting first user gesture -> unlock immediately!
      await activateAudio(true);
      return;
    }

    setEnabled(false);
    try {
      window.localStorage.setItem(PREF_KEY, 'false');
    } catch {
      // ignore
    }
  }, [enabled, unlocked, activateAudio, triggerVisualPulse]);

  // Automatically unlock audio on the user's very first click/tap/keypress when enabled
  useEffect(() => {
    if (!enabled || unlocked) return;

    const handleFirstGesture = async (event: Event) => {
      const target = event.target as HTMLElement | null;
      // Don't double-trigger if user clicked the dedicated toggle button itself
      if (target?.closest('[data-walle-sound-control="true"]')) return;

      const ok = await walleAudio.unlock();
      if (ok) {
        setUnlocked(true);
        walleAudio.playCuriosityChirp(0.5, 0.5);
        lastSoundTimeRef.current = performance.now();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [enabled, unlocked]);

  // Cursor movement -> expressive spatialized WALL-E sounds
  useEffect(() => {
    if (!enabled || !unlocked) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      // Stay quiet while student is actively writing inside form inputs
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'TEXTAREA' || activeTag === 'INPUT') return;

      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;

      const prev = lastPointRef.current;
      if (!prev) {
        lastPointRef.current = { x, y, t: now };
        return;
      }

      const dx = x - prev.x;
      const dy = y - prev.y;
      const dt = Math.max(1, now - prev.t);
      const dist = Math.hypot(dx, dy);

      lastPointRef.current = { x, y, t: now };

      // Ignore tiny jitter
      if (dist < 4) return;

      distAccumRef.current += dist;
      const speedPxPerSec = (dist / dt) * 1000;
      const elapsedSinceSound = now - lastSoundTimeRef.current;

      // Smooth musical pacing: trigger every ~185px of cursor travel with >=520ms cooldown
      if (distAccumRef.current >= 185 && elapsedSinceSound >= 520) {
        distAccumRef.current = 0;
        lastSoundTimeRef.current = now;
        stepCounterRef.current += 1;

        const normX = Math.max(0, Math.min(1, x / Math.max(1, window.innerWidth)));
        const normY = Math.max(0, Math.min(1, y / Math.max(1, window.innerHeight)));

        const kind = walleAudio.playDynamicCursorSound(
          normX,
          normY,
          speedPxPerSec,
          stepCounterRef.current
        );
        triggerVisualPulse(x, y, kind);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [enabled, unlocked, triggerVisualPulse]);

  useEffect(() => {
    return () => {
      if (speakingTimerRef.current) {
        window.clearTimeout(speakingTimerRef.current);
      }
    };
  }, []);

  const dismissPrompt = useCallback(() => {
    setPromptDismissed(true);
  }, []);

  return {
    enabled,
    unlocked,
    isActive: enabled && unlocked,
    isSpeaking,
    pulse,
    showUnlockPrompt: enabled && !unlocked && !promptDismissed,
    toggleSound,
    activateAudio,
    dismissPrompt,
  };
}
