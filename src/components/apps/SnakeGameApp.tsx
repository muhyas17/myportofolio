import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type SpeedTier = 'slow' | 'normal' | 'fast';

const SPEED_MS: Record<SpeedTier, {label: string; ms: number}> = {
  slow: {label: 'Santai', ms: 200},
  normal: {label: 'Normal', ms: 150},
  fast: {label: 'Cepat', ms: 105},
};

interface Point {
  x: number;
  y: number;
}

const BOARD_SIZE = 14;
const INITIAL_SNAKE: Point[] = [
  {x: 6, y: 7},
  {x: 5, y: 7},
  {x: 4, y: 7},
];
const BEST_SCORE_KEY = 'rdw-snake-best';

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const available: Point[] = [];
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      if (!occupied.has(`${x},${y}`)) {
        available.push({x, y});
      }
    }
  }
  if (available.length === 0) return {x: 0, y: 0};
  return available[Math.floor(Math.random() * available.length)];
}

function isOpposite(a: Direction, b: Direction): boolean {
  return (
    (a === 'UP' && b === 'DOWN') ||
    (a === 'DOWN' && b === 'UP') ||
    (a === 'LEFT' && b === 'RIGHT') ||
    (a === 'RIGHT' && b === 'LEFT')
  );
}

export function SnakeGameApp({
  isWindowActive,
  isMaximized = false,
}: {
  isWindowActive: boolean;
  isMaximized?: boolean;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [speed, setSpeed] = useState<SpeedTier>('normal');
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({x: 10, y: 7});
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      const saved = Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const dirRef = useRef<Direction>('RIGHT');
  const queuedDirRef = useRef<Direction>('RIGHT');
  const foodRef = useRef<Point>(food);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    foodRef.current = food;
  }, [food]);

  const playBeep = useCallback(
    (freq: number, duration = 0.08) => {
      if (!sfxEnabled) return;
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
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + duration,
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Ignore browser audio failures
      }
    },
    [sfxEnabled],
  );

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  const resetAndStart = useCallback(() => {
    const startSnake = [...INITIAL_SNAKE];
    const nextFood = spawnFood(startSnake);
    setSnake(startSnake);
    foodRef.current = nextFood;
    setFood(nextFood);
    setScore(0);
    dirRef.current = 'RIGHT';
    queuedDirRef.current = 'RIGHT';
    setGameState('PLAYING');
    playBeep(523, 0.08);
  }, [playBeep]);

  const queueDirection = useCallback(
    (next: Direction) => {
      if (gameState !== 'PLAYING') return;
      if (!isOpposite(dirRef.current, next)) {
        queuedDirRef.current = next;
      }
    },
    [gameState],
  );

  useEffect(() => {
    if (!isWindowActive) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (key === ' ' && (gameState === 'PLAYING' || gameState === 'PAUSED')) {
        e.preventDefault();
        setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
        return;
      }

      if (gameState !== 'PLAYING') return;
      if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        queueDirection('UP');
      } else if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        queueDirection('DOWN');
      } else if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        queueDirection('LEFT');
      } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        queueDirection('RIGHT');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, isWindowActive, queueDirection]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const tick = window.setInterval(() => {
      setSnake((prevSnake) => {
        const currentDir = queuedDirRef.current;
        dirRef.current = currentDir;

        const head = prevSnake[0];
        const nextHead: Point = {
          x:
            currentDir === 'LEFT'
              ? head.x - 1
              : currentDir === 'RIGHT'
                ? head.x + 1
                : head.x,
          y:
            currentDir === 'UP'
              ? head.y - 1
              : currentDir === 'DOWN'
                ? head.y + 1
                : head.y,
        };

        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= BOARD_SIZE ||
          nextHead.y < 0 ||
          nextHead.y >= BOARD_SIZE;

        const currentFood = foodRef.current;
        const willEat =
          nextHead.x === currentFood.x && nextHead.y === currentFood.y;
        const bodyToCheck = willEat ? prevSnake : prevSnake.slice(0, -1);
        const hitSelf = bodyToCheck.some(
          (seg) => seg.x === nextHead.x && seg.y === nextHead.y,
        );

        if (hitWall || hitSelf) {
          setGameState('GAME_OVER');
          playBeep(196, 0.2);
          return prevSnake;
        }

        const nextSnake = [nextHead, ...prevSnake];
        if (!willEat) {
          nextSnake.pop();
        } else {
          const nextFood = spawnFood(nextSnake);
          foodRef.current = nextFood;
          setFood(nextFood);
          setScore((s) => {
            const nextScore = s + 10;
            setBestScore((b) => {
              const nextBest = Math.max(b, nextScore);
              try {
                localStorage.setItem(BEST_SCORE_KEY, String(nextBest));
              } catch {
                // Ignore storage errors
              }
              return nextBest;
            });
            return nextScore;
          });
          playBeep(660, 0.07);
        }
        return nextSnake;
      });
    }, SPEED_MS[speed].ms);

    return () => window.clearInterval(tick);
  }, [gameState, playBeep, speed]);

  const arenaBoard = (
    <div
      className={`relative mx-auto w-full aspect-square retro-bevel-sunken p-1 ${
        isMaximized ? 'max-w-[min(60dvh,460px)] p-1.5' : 'max-w-[232px]'
      }`}
    >
      <div
        className="grid w-full h-full bg-[#131626]"
        style={{gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))`}}
        role="img"
        aria-label={`Snake game board, score ${score}`}
      >
        {Array.from({length: BOARD_SIZE * BOARD_SIZE}).map((_, idx) => {
          const x = idx % BOARD_SIZE;
          const y = Math.floor(idx / BOARD_SIZE);
          const snakeIdx = snake.findIndex((p) => p.x === x && p.y === y);
          const isHead = snakeIdx === 0;
          const isBody = snakeIdx > 0;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={idx}
              className={`w-full h-full ${
                isHead
                  ? 'bg-[#5FD3C2] border border-[#131626]'
                  : isBody
                    ? 'bg-[#4AB8D4] border border-[#131626]'
                    : isFood
                      ? 'bg-[#EF798A] border border-[#F4F1DE]'
                      : 'border-[0.5px] border-[#2E344F]/40'
              }`}
            />
          );
        })}
      </div>

      {/* State Overlays */}
      {gameState === 'TITLE_MENU' && (
        <div className="absolute inset-0 bg-[#131626]/92 flex flex-col items-center justify-center p-4 text-center gap-3 text-[#F4F1DE]">
          <p className="font-pixel-hud text-[10px] sm:text-xs text-[#5FD3C2]">
            SNAKE 16-BIT
          </p>
          <div className="flex items-center gap-1.5">
            {(['slow', 'normal', 'fast'] as SpeedTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSpeed(tier)}
                className={`px-2.5 py-1 font-gui text-[11px] font-bold border ${
                  speed === tier
                    ? 'bg-[#5FD3C2] text-[#141826] border-[#F4F1DE]'
                    : 'bg-[#22273D] text-[#F4F1DE] border-[#5FD3C2]/50'
                }`}
              >
                {SPEED_MS[tier].label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetAndStart}
            className="retro-pixel-btn bg-[#F4C95D] text-[#141826] px-4 py-2 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Start Game</span>
          </button>
        </div>
      )}

      {gameState === 'PAUSED' && (
        <div className="absolute inset-0 bg-[#131626]/88 flex flex-col items-center justify-center p-4 text-center gap-3 text-[#F4F1DE]">
          <p className="font-pixel-hud text-[10px] sm:text-xs text-[#F4C95D]">PAUSED</p>
          <button
            type="button"
            onClick={() => setGameState('PLAYING')}
            className="retro-pixel-btn bg-[#5FD3C2] text-[#141826] px-4 py-2 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="absolute inset-0 bg-[#131626]/92 flex flex-col items-center justify-center p-4 text-center gap-2.5 text-[#F4F1DE]">
          <p className="font-pixel-hud text-[10px] sm:text-xs text-[#EF798A]">
            GAME OVER
          </p>
          <p className="font-body text-xs sm:text-sm tabular-nums">
            Final Score: <strong>{score}</strong>
          </p>
          <div className="flex items-center gap-1.5">
            {(['slow', 'normal', 'fast'] as SpeedTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSpeed(tier)}
                className={`px-2 py-0.5 font-gui text-[10px] font-bold border ${
                  speed === tier
                    ? 'bg-[#5FD3C2] text-[#141826] border-[#F4F1DE]'
                    : 'bg-[#22273D] text-[#F4F1DE] border-[#5FD3C2]/50'
                }`}
              >
                {SPEED_MS[tier].label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetAndStart}
            className="retro-pixel-btn bg-[#F4C95D] text-[#141826] px-4 py-2 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );

  const dPad = (
    <div
      className={`grid grid-cols-3 gap-1.5 mx-auto ${
        isMaximized ? 'w-[172px]' : 'w-[144px]'
      }`}
      aria-label="Snake D-Pad Controls"
    >
      <div />
      <button
        type="button"
        onClick={() => queueDirection('UP')}
        aria-label="Move Up"
        className="retro-control-btn h-11 flex items-center justify-center bg-[var(--accent-sage)] text-[#141826]"
      >
        <ArrowUp className="w-4 h-4 stroke-[2.5]" />
      </button>
      <div />

      <button
        type="button"
        onClick={() => queueDirection('LEFT')}
        aria-label="Move Left"
        className="retro-control-btn h-11 flex items-center justify-center bg-[var(--accent-sage)] text-[#141826]"
      >
        <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
      </button>
      <button
        type="button"
        onClick={() => queueDirection('DOWN')}
        aria-label="Move Down"
        className="retro-control-btn h-11 flex items-center justify-center bg-[var(--accent-sage)] text-[#141826]"
      >
        <ArrowDown className="w-4 h-4 stroke-[2.5]" />
      </button>
      <button
        type="button"
        onClick={() => queueDirection('RIGHT')}
        aria-label="Move Right"
        className="retro-control-btn h-11 flex items-center justify-center bg-[var(--accent-sage)] text-[#141826]"
      >
        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
      </button>
    </div>
  );

  if (isMaximized) {
    return (
      <div
        className="flex-1 flex items-center justify-center select-none min-h-full"
        data-no-pet-chase
      >
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-center">
          {/* Arena Stage */}
          <div className="retro-bevel-sunken bg-[var(--surface-panel)]/55 p-4 sm:p-6 flex items-center justify-center">
            {arenaBoard}
          </div>

          {/* Right Arcade Control Cabinet */}
          <aside className="retro-bevel-sunken p-4 space-y-4">
            <div className="space-y-2 pb-3 border-b border-[var(--border-ink)]/20">
              <div className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                ARCADE HUD
              </div>
              <div className="grid grid-cols-2 gap-2 font-pixel-hud text-[10px] tabular-nums">
                <div className="p-2.5 border-2 border-[var(--border-ink)] bg-[var(--surface-panel)]">
                  <div className="text-[8px] text-[var(--text-muted)] mb-1">SCORE</div>
                  <div>{score}</div>
                </div>
                <div className="p-2.5 border-2 border-[var(--border-ink)] bg-[var(--surface-panel)]">
                  <div className="text-[8px] text-[var(--text-muted)] mb-1">BEST</div>
                  <div>{bestScore}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-gui text-xs text-[var(--text-muted)]">
                Kontrol
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSfxEnabled((prev) => !prev)}
                  aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                  className="retro-control-btn h-8 px-2.5 flex items-center gap-1.5 font-gui text-[11px]"
                >
                  {sfxEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>SFX</span>
                </button>
                {gameState === 'PLAYING' && (
                  <button
                    type="button"
                    onClick={() => setGameState('PAUSED')}
                    aria-label="Pause game"
                    className="retro-control-btn h-8 px-2.5 flex items-center gap-1 font-gui text-[11px]"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </button>
                )}
                {gameState === 'PAUSED' && (
                  <button
                    type="button"
                    onClick={() => setGameState('PLAYING')}
                    aria-label="Resume game"
                    className="retro-control-btn h-8 px-2.5 flex items-center gap-1 font-gui text-[11px]"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </button>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--border-ink)]/20 space-y-3">
              {dPad}
              <p className="text-center font-gui text-[10px] text-[var(--text-muted)]">
                WASD / Panah · Space Pause
              </p>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 select-none" data-no-pet-chase>
      {/* HUD Top Bar */}
      <div className="flex items-center justify-between gap-2 retro-bevel-sunken px-2.5 py-1.5">
        <div className="flex items-center gap-3 font-pixel-hud text-[9px] tabular-nums">
          <span>SCORE:{score}</span>
          <span className="text-[var(--text-muted)]">BEST:{bestScore}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSfxEnabled((prev) => !prev)}
            aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="retro-control-btn w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center"
          >
            {sfxEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>
          {gameState === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setGameState('PAUSED')}
              aria-label="Pause game"
              title="Pause (Space)"
              className="retro-control-btn w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
          )}
          {gameState === 'PAUSED' && (
            <button
              type="button"
              onClick={() => setGameState('PLAYING')}
              aria-label="Resume game"
              title="Resume (Space)"
              className="retro-control-btn w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center"
            >
              <Play className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Arena Board */}
      {arenaBoard}

      {/* 16-Bit D-Pad Controls (Mobile >= 44px touch targets) */}
      <div className="flex items-center justify-between gap-2 pt-1">{dPad}</div>
    </div>
  );
}
