import { useRef, useCallback } from "react";

/**
 * useSound
 * Genera efectos de sonido cortos con la Web Audio API en lugar de
 * archivos .mp3, así no se necesitan assets de audio externos y la app
 * funciona 100% offline / sin backend.
 */
export default function useSound() {
  const ctxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) ctxRef.current = new AudioContext();
    }
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (frequency, duration = 0.15, type = "sine", delay = 0, volume = 0.18) => {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = frequency;
      gain.gain.value = volume;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const start = ctx.currentTime + delay;
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.start(start);
      osc.stop(start + duration);
    },
    [getCtx],
  );

  return {
    playCorrect: useCallback(() => {
      tone(523.25, 0.12, "triangle", 0);
      tone(659.25, 0.15, "triangle", 0.1);
      tone(783.99, 0.18, "triangle", 0.2);
    }, [tone]),
    playError: useCallback(() => {
      tone(200, 0.18, "sawtooth", 0);
      tone(150, 0.22, "sawtooth", 0.12);
    }, [tone]),
    playClick: useCallback(() => tone(440, 0.08, "square", 0, 0.1), [tone]),
    playWin: useCallback(() => {
      [523.25, 587.33, 659.25, 698.46, 783.99].forEach((f, i) =>
        tone(f, 0.2, "triangle", i * 0.12),
      );
    }, [tone]),
    playFlip: useCallback(() => tone(330, 0.08, "sine", 0, 0.12), [tone]),
  };
}
