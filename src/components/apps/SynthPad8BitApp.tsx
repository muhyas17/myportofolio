import {useCallback, useEffect, useRef, useState} from 'react';
import {Play, Square} from 'lucide-react';

interface NotePadDef {
  label: string;
  keyHint: string;
  freq: number;
  accent: string;
}

const NOTE_PADS: NotePadDef[] = [
  {label: 'C4', keyHint: 'A', freq: 261.63, accent: 'bg-[var(--accent-sage)]'},
  {label: 'D4', keyHint: 'S', freq: 293.66, accent: 'bg-[var(--accent-teal)]'},
  {label: 'E4', keyHint: 'D', freq: 329.63, accent: 'bg-[var(--accent-yellow)]'},
  {label: 'G4', keyHint: 'F', freq: 392.0, accent: 'bg-[var(--accent-pink)]'},
  {label: 'A4', keyHint: 'G', freq: 440.0, accent: 'bg-[var(--accent-lavender)]'},
  {label: 'C5', keyHint: 'H', freq: 523.25, accent: 'bg-[var(--accent-blue)]'},
  {label: 'D5', keyHint: 'J', freq: 587.33, accent: 'bg-[var(--accent-sage)]'},
  {label: 'E5', keyHint: 'K', freq: 659.25, accent: 'bg-[var(--accent-yellow)]'},
];

const PATTERNS: {id: string; name: string; notes: number[]}[] = [
  {id: 'arp', name: 'Sage Arp', notes: [0, 2, 3, 5, 3, 2, 1, 4]},
  {id: 'chiptune', name: 'Arcade Step', notes: [0, 0, 3, 5, 4, 3, 2, 1]},
];

export function SynthPad8BitApp({
  isWindowActive = true,
  isMaximized = false,
}: {
  isWindowActive?: boolean;
  isMaximized?: boolean;
}) {
  const [waveform, setWaveform] = useState<'square' | 'triangle'>('square');
  const [volume, setVolume] = useState(0.14);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [activeLoopId, setActiveLoopId] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const loopTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef(0);
  const activeLoopIdRef = useRef<string | null>(null);

  useEffect(() => {
    activeLoopIdRef.current = activeLoopId;
  }, [activeLoopId]);

  const playFrequency = useCallback(
    (freq: number, duration = 0.22) => {
      try {
        const Ctx =
          window.AudioContext ||
          (window as unknown as {webkitAudioContext: typeof AudioContext})
            .webkitAudioContext;
        if (!Ctx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new Ctx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = waveform;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + duration,
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Ignore restricted Web Audio contexts
      }
    },
    [waveform, volume],
  );

  const stopLoop = useCallback(() => {
    if (loopTimerRef.current !== null) {
      window.clearInterval(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    setActiveLoopId(null);
    setActivePad(null);
  }, []);

  const handlePadPress = useCallback(
    (index: number) => {
      setActivePad(index);
      playFrequency(NOTE_PADS[index].freq, 0.25);
      window.setTimeout(() => {
        setActivePad((curr) =>
          curr === index && !activeLoopIdRef.current ? null : curr,
        );
      }, 180);
    },
    [playFrequency],
  );

  useEffect(() => {
    if (!isWindowActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      const pressed = e.key.toUpperCase();
      const idx = NOTE_PADS.findIndex((p) => p.keyHint === pressed);
      if (idx !== -1) {
        handlePadPress(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWindowActive, handlePadPress]);

  useEffect(() => {
    if (!activeLoopId) return;
    const pattern = PATTERNS.find((p) => p.id === activeLoopId);
    if (!pattern) return;

    stepIndexRef.current = 0;
    const runStep = () => {
      const padIndex = pattern.notes[stepIndexRef.current % pattern.notes.length];
      setActivePad(padIndex);
      playFrequency(NOTE_PADS[padIndex].freq, 0.19);
      stepIndexRef.current += 1;
    };

    runStep();
    loopTimerRef.current = window.setInterval(runStep, 230);

    return () => {
      if (loopTimerRef.current !== null) {
        window.clearInterval(loopTimerRef.current);
        loopTimerRef.current = null;
      }
    };
  }, [activeLoopId, playFrequency]);

  useEffect(() => {
    return () => {
      stopLoop();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [stopLoop]);

  return (
    <div
      className={`select-none ${
        isMaximized
          ? 'flex-1 flex flex-col justify-center max-w-4xl w-full mx-auto py-4 gap-5'
          : 'space-y-3'
      }`}
      data-no-pet-chase
    >
      {/* Synth Controls */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 retro-bevel-sunken ${
          isMaximized ? 'p-3.5' : 'p-2'
        }`}
      >
        <div className="flex items-center gap-1.5">
          {(['square', 'triangle'] as const).map((wave) => (
            <button
              key={wave}
              type="button"
              onClick={() => setWaveform(wave)}
              className={`px-3 py-1.5 font-gui text-xs font-semibold border-2 capitalize ${
                waveform === wave
                  ? 'bg-[var(--accent-yellow)] text-[#252B27] border-[var(--border-ink)]'
                  : 'retro-control-btn'
              }`}
            >
              {wave}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 font-gui text-xs">
          <span className="text-[var(--text-muted)]">Vol</span>
          <input
            type="range"
            min={0.04}
            max={0.28}
            step={0.02}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Synth volume"
            className={`${isMaximized ? 'w-32 sm:w-40' : 'w-20 sm:w-24'} accent-[#63AFA5]`}
          />
        </label>
      </div>

      {/* 8-Pad Grid (Supports keyboard A-K when active) */}
      <div
        className={`grid grid-cols-4 ${isMaximized ? 'gap-3 sm:gap-4' : 'gap-2'}`}
        role="group"
        aria-label="8-Bit Synth Note Pads"
      >
        {NOTE_PADS.map((pad, idx) => {
          const isLit = activePad === idx;
          return (
            <button
              key={pad.label}
              type="button"
              onClick={() => handlePadPress(idx)}
              className={`${
                isMaximized ? 'h-24 md:h-28 text-xs' : 'h-14 text-[10px]'
              } border-2 border-[var(--border-ink)] font-pixel-hud text-[#252B27] flex flex-col items-center justify-center gap-1.5 transition-transform ${
                pad.accent
              } ${
                isLit
                  ? 'translate-y-0.5 brightness-110 ring-2 ring-[var(--border-ink)]'
                  : 'shadow-[2px_2px_0px_var(--border-ink)]'
              }`}
            >
              <span>{pad.label}</span>
              <span className="font-gui text-[10px] opacity-75 hidden sm:inline">
                [{pad.keyHint}]
              </span>
            </button>
          );
        })}
      </div>

      {/* Pattern Loop Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {PATTERNS.map((p) => {
            const running = activeLoopId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveLoopId(running ? null : p.id)}
                className={`px-3 py-2 font-gui text-xs font-semibold border-2 inline-flex items-center gap-1.5 ${
                  running
                    ? 'bg-[var(--accent-sage)] text-[#252B27] border-[var(--border-ink)]'
                    : 'retro-control-btn'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={stopLoop}
          disabled={!activeLoopId}
          aria-label="Stop synth loop"
          className="retro-control-btn px-3 py-2 font-gui text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
        >
          <Square className="w-3.5 h-3.5 fill-current" />
          <span>Stop</span>
        </button>
      </div>
    </div>
  );
}
