import {
  createElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

export type ShuffleEffect = 'slide' | 'flip' | 'blur';
export type ShuffleDirection = 'left' | 'right' | 'up' | 'down';
export type ShuffleAnimationMode = 'evenodd' | 'sequence' | 'center' | 'random';
export type ShuffleTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

export interface ShuffleProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  tag?: ShuffleTag;
  textAlign?: CSSProperties['textAlign'];
  effect?: ShuffleEffect;
  shuffleDirection?: ShuffleDirection;
  duration?: number;
  maxDelay?: number;
  stagger?: number;
  shuffleTimes?: number;
  animationMode?: ShuffleAnimationMode;
  scrambleCharset?: string;
  loop?: boolean;
  loopDelay?: number;
  triggerOnHover?: boolean;
  respectReducedMotion?: boolean;
  color?: string;
  accentColor?: string;
  triggerKey?: string | number;
  onShuffleComplete?: () => void;
}

const DEFAULT_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function pickGlyph(charset: string, fallback: string): string {
  if (!charset) return fallback;
  return charset.charAt(Math.floor(Math.random() * charset.length)) || fallback;
}

function computeDelayMs(
  index: number,
  total: number,
  mode: ShuffleAnimationMode,
  staggerSec: number,
  maxDelaySec: number,
  durationSec: number,
): number {
  if (mode === 'evenodd') {
    const oddCount = Math.floor(total / 2);
    const evenStart = oddCount
      ? (durationSec + Math.max(0, oddCount - 1) * staggerSec) * 0.55
      : 0;
    const sec =
      index % 2 === 1
        ? Math.floor(index / 2) * staggerSec
        : evenStart + Math.floor(index / 2) * staggerSec;
    return Math.round(sec * 1000);
  }
  if (mode === 'center') {
    const center = (total - 1) / 2;
    return Math.round(Math.abs(index - center) * staggerSec * 1000);
  }
  if (mode === 'sequence') {
    return Math.round(index * staggerSec * 1000);
  }
  return Math.round(Math.random() * maxDelaySec * 1000);
}

export function Shuffle({
  text,
  className = '',
  style = {},
  tag = 'p',
  textAlign = 'center',
  effect = 'slide',
  shuffleDirection = 'down',
  duration = 0.75,
  maxDelay = 0.35,
  stagger = 0.035,
  shuffleTimes = 3,
  animationMode = 'random',
  scrambleCharset = DEFAULT_CHARSET,
  loop = false,
  loopDelay = 6,
  triggerOnHover = false,
  respectReducedMotion = true,
  color,
  accentColor,
  triggerKey,
  onShuffleComplete,
}: ShuffleProps) {
  const chars = useMemo(() => Array.from(text), [text]);
  const stripRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const animationsRef = useRef<Animation[]>([]);
  const [runId, setRunId] = useState(0);
  const [isMobileTier, setIsMobileTier] = useState(false);

  const effectiveRolls = useMemo(() => {
    const base = Math.max(1, Math.floor(shuffleTimes));
    return isMobileTier ? Math.min(2, base) : base;
  }, [shuffleTimes, isMobileTier]);

  const prevTriggerKeyRef = useRef(triggerKey);

  // Precompute deterministic glyph strips per cycle so no DOM rebuilds occur mid-animation
  const strips = useMemo(() => {
    return chars.map((ch) => {
      if (ch === ' ') return ['\u00A0'];
      if (effect === 'flip') return [ch];
      const mids: string[] = [];
      for (let i = 0; i < effectiveRolls; i += 1) {
        mids.push(pickGlyph(scrambleCharset, ch));
      }
      return [ch, ...mids, ch];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chars, effect, effectiveRolls, scrambleCharset, runId]);

  useEffect(() => {
    const syncTier = () => {
      const mobile =
        window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth < 768;
      setIsMobileTier(mobile);
    };
    syncTier();
    window.addEventListener('resize', syncTier, {passive: true});
    return () => window.removeEventListener('resize', syncTier);
  }, []);

  const replay = useCallback(() => {
    setRunId((n) => n + 1);
  }, []);

  // Trigger replay when external triggerKey changes after mount (e.g., route/theme switch)
  useEffect(() => {
    if (prevTriggerKeyRef.current !== triggerKey) {
      prevTriggerKeyRef.current = triggerKey;
      setRunId((n) => n + 1);
    }
  }, [triggerKey]);

  // Lightweight calm loop that pauses automatically when tab is hidden
  useEffect(() => {
    if (!loop) return;
    const ms = Math.max(1800, Math.round((duration + maxDelay + loopDelay) * 1000));
    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setRunId((n) => n + 1);
    }, ms);
    return () => window.clearInterval(timer);
  }, [loop, loopDelay, duration, maxDelay]);

  useEffect(() => {
    animationsRef.current.forEach((anim) => anim.cancel());
    animationsRef.current = [];

    const reduced =
      respectReducedMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      onShuffleComplete?.();
      return;
    }

    const isVertical = shuffleDirection === 'up' || shuffleDirection === 'down';
    const forward = shuffleDirection === 'right' || shuffleDirection === 'down';
    const durMs = Math.max(220, Math.round((isMobileTier ? duration * 0.85 : duration) * 1000));
    const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

    const activeEntries: Array<{node: HTMLSpanElement; origIdx: number; orderIdx: number}> = [];
    stripRefs.current.forEach((node, origIdx) => {
      if (node && chars[origIdx] !== ' ') {
        activeEntries.push({node, origIdx, orderIdx: activeEntries.length});
      }
    });

    if (activeEntries.length === 0) {
      onShuffleComplete?.();
      return;
    }

    let finishedCount = 0;

    activeEntries.forEach(({node, origIdx, orderIdx}) => {
      const count = strips[origIdx]?.length ?? 1;
      if ((effect !== 'flip' && count <= 1) || typeof node.animate !== 'function') {
        finishedCount += 1;
        return;
      }

      const delay = computeDelayMs(
        orderIdx,
        activeEntries.length,
        animationMode,
        stagger,
        maxDelay,
        duration,
      );

      let keyframes: Keyframe[];
      if (effect === 'flip') {
        const rotProp = isVertical ? 'rotateX' : 'rotateY';
        const deg = forward ? -360 : 360;
        keyframes = [
          {transform: `${rotProp}(${deg}deg)`, opacity: 0.45},
          {transform: `${rotProp}(0deg)`, opacity: 1},
        ];
      } else {
        const shiftPct = ((count - 1) / count) * 100;
        const fromPct = forward ? -shiftPct : 0;
        const toPct = forward ? 0 : -shiftPct;
        const fromTransform = isVertical
          ? `translate3d(0, ${fromPct.toFixed(3)}%, 0)`
          : `translate3d(${fromPct.toFixed(3)}%, 0, 0)`;
        const toTransform = isVertical
          ? `translate3d(0, ${toPct.toFixed(3)}%, 0)`
          : `translate3d(${toPct.toFixed(3)}%, 0, 0)`;

        keyframes = [
          {
            transform: fromTransform,
            opacity: effect === 'blur' ? 0.5 : 0.85,
          },
          {
            transform: toTransform,
            opacity: 1,
          },
        ];
      }

      const anim = node.animate(keyframes, {
        duration: durMs,
        delay,
        easing,
        fill: 'both',
      });

      anim.onfinish = () => {
        finishedCount += 1;
        if (finishedCount >= activeEntries.length) {
          onShuffleComplete?.();
        }
      };

      animationsRef.current.push(anim);
    });

    return () => {
      animationsRef.current.forEach((anim) => anim.cancel());
      animationsRef.current = [];
    };
  }, [
    chars,
    strips,
    effect,
    shuffleDirection,
    duration,
    maxDelay,
    stagger,
    animationMode,
    respectReducedMotion,
    isMobileTier,
    onShuffleComplete,
    runId,
  ]);

  const isVertical = shuffleDirection === 'up' || shuffleDirection === 'down';

  const containerStyle = useMemo<CSSProperties>(
    () => ({
      textAlign,
      ...(color ? {color} : {}),
      ...style,
    }),
    [textAlign, color, style],
  );

  const children = chars.map((ch, idx) => {
    if (ch === ' ') {
      return (
        <span key={`space-${idx}`} className="shuffle-space" aria-hidden="true">
          {'\u00A0'}
        </span>
      );
    }

    const reel = strips[idx] ?? [ch];
    const lastIdx = reel.length - 1;

    return (
      <span
        key={`cell-${idx}`}
        className={`shuffle-cell ${
          isVertical ? 'shuffle-cell--vertical' : 'shuffle-cell--horizontal'
        }`}
        style={
          effect === 'flip'
            ? {overflow: 'visible', perspective: '4em'}
            : undefined
        }
      >
        <span
          ref={(el) => {
            stripRefs.current[idx] = el;
          }}
          className={`shuffle-strip ${
            isVertical ? 'shuffle-strip--vertical' : 'shuffle-strip--horizontal'
          }`}
        >
          {reel.map((glyph, gIdx) => {
            const isInterim = gIdx > 0 && gIdx < lastIdx;
            return (
              <span
                key={gIdx}
                className={`shuffle-glyph ${isInterim ? 'shuffle-glyph--interim' : ''}`}
                style={
                  isInterim && accentColor ? {color: accentColor} : undefined
                }
              >
                {glyph}
              </span>
            );
          })}
        </span>
      </span>
    );
  });

  return createElement(
    tag,
    {
      className: `shuffle-parent is-ready ${className}`,
      style: containerStyle,
      onMouseEnter: triggerOnHover ? replay : undefined,
      'aria-label': text,
    },
    children,
  );
}

export default Shuffle;
