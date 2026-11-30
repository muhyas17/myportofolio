import {useCallback, useEffect, useRef, useState, type RefObject} from 'react';
import {
  ArrowUp,
  Compass,
  Cookie,
  Heart,
  Sparkles,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useRouter} from '../../context/RouterContext';
import {useSession} from '../../context/SessionContext';
import type {RoutePath} from '../../types/portfolio';

type PetMood = 'idle' | 'happy' | 'snack' | 'bonk';
type BonkEdge = 'top' | 'bottom' | null;

function buildRouteGuide(
  path: RoutePath,
  visitorName: string,
  hasVisitorName: boolean,
): string {
  const nameSuffix = hasVisitorName ? `, ${visitorName}` : '';
  switch (path) {
    case '/':
      return `Selamat datang${nameSuffix}! Ketuk tombol aplikasi atau menu Start untuk lihat profil, proyek, dan mini-app.`;
    case '/about':
      return `Ini halaman Tentang Saya${nameSuffix}: ada riwayat SMK, pengalaman PKL, keahlian, dan sertifikat.`;
    case '/portfolio':
      return `Ini koleksi karya pilihan${nameSuffix}. Klik salah satu proyek untuk baca detail pengerjaannya.`;
    case '/contact':
      return `Mau kirim pesan atau ajak kolaborasi${nameSuffix}? Pakai formulir RetroMail ini ya.`;
  }
}

const WORKSPACE_TIPS = [
  'Tips: Gerakkan kursor di layar—mata dan badan NekoBit bakal ikut menoleh.',
  'Tips: Kalau kamu scroll cepat, NekoBit bisa ikut memantul di dalam kotaknya!',
  'Tips: Buka menu Start di pojok kiri bawah buat akses cepat semua halaman, mini-app, atau ganti nama.',
  'Tips: Di Pixel Paint ada fitur Pipet warna dan Ctrl+Z untuk Undo.',
  'Tips: Skor tertinggi Snake 16-Bit tersimpan otomatis di browser kamu.',
];

function NekoBitSprite({
  mood,
  eyeOffset,
  bodyShift,
  facingLeft,
  bonkEdge,
  spriteWrapRef,
}: {
  mood: PetMood;
  eyeOffset: {x: number; y: number};
  bodyShift: {x: number; y: number};
  facingLeft: boolean;
  bonkEdge: BonkEdge;
  spriteWrapRef: RefObject<HTMLSpanElement | null>;
}) {
  const localLeanX = bodyShift.x * (facingLeft ? -1 : 1);

  return (
    <span
      className="relative inline-flex items-center justify-center w-12 h-[52px] overflow-hidden"
    >
      {/* Impact sparks when bonking against the top or bottom wall of the cage */}
      {bonkEdge === 'top' && (
        <svg
          viewBox="0 0 24 6"
          className="absolute top-0 inset-x-0 w-full h-1.5 pointer-events-none"
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          <rect x="6" y="1" width="2" height="2" fill="#F4C95D" />
          <rect x="11" y="0" width="2" height="2" fill="#EF798A" />
          <rect x="16" y="1" width="2" height="2" fill="#F4C95D" />
        </svg>
      )}
      {bonkEdge === 'bottom' && (
        <svg
          viewBox="0 0 24 6"
          className="absolute bottom-0 inset-x-0 w-full h-1.5 pointer-events-none"
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          <rect x="6" y="3" width="2" height="2" fill="#F4C95D" />
          <rect x="11" y="4" width="2" height="2" fill="#EF798A" />
          <rect x="16" y="3" width="2" height="2" fill="#F4C95D" />
        </svg>
      )}

      <span
        ref={spriteWrapRef}
        className="inline-flex items-center justify-center will-change-transform"
      >
        <svg
          viewBox="0 0 24 24"
          className={`w-11 h-11 transition-transform duration-150 ${
            facingLeft ? '-scale-x-100' : ''
          }`}
          aria-hidden="true"
          shapeRendering="crispEdges"
        >
          {/* Tail */}
          <rect
            x="20"
            y={mood === 'happy' ? '10.5' : '12'}
            width="2"
            height="5"
            fill="#5FD3C2"
            stroke="#1A1E2E"
            strokeWidth="1"
          />

          {/* Upper body & head subtly shifts toward cursor */}
          <g
            transform={`translate(${(localLeanX * 0.45).toFixed(2)}, ${(bodyShift.y * 0.35).toFixed(2)})`}
          >
            {/* Ears */}
            <rect x="4" y="3" width="3" height="3" fill="#1A1E2E" />
            <rect x="5" y="4" width="2" height="2" fill="#EF798A" />
            <rect x="17" y="3" width="3" height="3" fill="#1A1E2E" />
            <rect x="17" y="4" width="2" height="2" fill="#EF798A" />

            {/* Head & Body */}
            <rect
              x="4"
              y="5"
              width="16"
              height="13"
              fill="#F4F1DE"
              stroke="#1A1E2E"
              strokeWidth="2"
            />

            {/* Cyan collar + arcade coin bell */}
            <rect x="6" y="15" width="12" height="2" fill="#5FD3C2" />
            <rect x="11" y="15" width="2" height="2" fill="#F4C95D" />

            {/* Eyes */}
            {mood === 'bonk' ? (
              <>
                {/* > < dizzy bonked eyes */}
                <rect x="7" y="8" width="1.5" height="1.2" fill="#1A1E2E" />
                <rect x="8.5" y="9.2" width="1.5" height="1.2" fill="#1A1E2E" />
                <rect x="7" y="10.4" width="1.5" height="1.2" fill="#1A1E2E" />

                <rect x="15.5" y="8" width="1.5" height="1.2" fill="#1A1E2E" />
                <rect x="14" y="9.2" width="1.5" height="1.2" fill="#1A1E2E" />
                <rect x="15.5" y="10.4" width="1.5" height="1.2" fill="#1A1E2E" />
              </>
            ) : mood === 'happy' || mood === 'snack' ? (
              <>
                <rect x="7" y="9" width="3" height="1.5" fill="#1A1E2E" />
                <rect x="14" y="9" width="3" height="1.5" fill="#1A1E2E" />
              </>
            ) : (
              <>
                <rect x="7" y="8" width="3" height="3" fill="#FFFFFF" />
                <rect x="14" y="8" width="3" height="3" fill="#FFFFFF" />
                <rect
                  x={7.7 + eyeOffset.x * (facingLeft ? -1 : 1)}
                  y={8.6 + eyeOffset.y}
                  width="1.6"
                  height="1.8"
                  fill="#1A1E2E"
                />
                <rect
                  x={14.7 + eyeOffset.x * (facingLeft ? -1 : 1)}
                  y={8.6 + eyeOffset.y}
                  width="1.6"
                  height="1.8"
                  fill="#1A1E2E"
                />
              </>
            )}

            {/* Cheeks & Nose */}
            <rect x="6" y="11.5" width="2" height="1.5" fill="#EF798A" />
            <rect x="16" y="11.5" width="2" height="1.5" fill="#EF798A" />
            <rect x="11" y="11.5" width="2" height="1.2" fill="#EF798A" />

            {/* Mouth */}
            {mood === 'snack' || mood === 'bonk' ? (
              <rect x="11" y="13.2" width="2" height="1.5" fill="#1A1E2E" />
            ) : (
              <>
                <rect x="10" y="13.2" width="1.5" height="1" fill="#1A1E2E" />
                <rect x="12.5" y="13.2" width="1.5" height="1" fill="#1A1E2E" />
              </>
            )}
          </g>

          {/* Planted Pixel Paws */}
          <rect x="6" y="19" width="3" height="2.5" fill="#1A1E2E" />
          <rect x="15" y="19" width="3" height="2.5" fill="#1A1E2E" />
        </svg>
      </span>
    </span>
  );
}

export function RetroDesktopPet() {
  const {currentPath} = useRouter();
  const {visitorName, hasVisitorName, isPetVisible, setPetVisible} = useSession();

  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState<PetMood>('idle');
  const [message, setMessage] = useState<string>(() =>
    buildRouteGuide(currentPath, visitorName, hasVisitorName),
  );
  const [tipIndex, setTipIndex] = useState(0);
  const [affectionCount, setAffectionCount] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Anchored on the side — eyes & body follow cursor, and scroll inertia pulls NekoBit inside its cage
  const [eyeOffset, setEyeOffset] = useState({x: 0, y: 0});
  const [bodyShift, setBodyShift] = useState({x: 0, y: 0});
  const [facingLeft, setFacingLeft] = useState(true);
  const [bonkEdge, setBonkEdge] = useState<BonkEdge>(null);

  const petButtonRef = useRef<HTMLButtonElement>(null);
  const spriteWrapRef = useRef<HTMLSpanElement>(null);
  const leanRef = useRef({x: 0, y: 0, tilt: 0});
  const physicsRef = useRef({
    y: 0,
    vy: 0,
    squashX: 1,
    squashY: 1,
    cageY: 0,
    bonkTime: 0,
    bonkEdge: null as BonkEdge,
    renderedBonkEdge: null as BonkEdge,
    rafId: 0,
    lastFrame: 0,
    lastScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
  });

  const syncDomTransform = useCallback(() => {
    const phys = physicsRef.current;
    const lean = leanRef.current;
    if (spriteWrapRef.current) {
      const totalX = lean.x;
      const totalY = lean.y + phys.y;
      spriteWrapRef.current.style.transform = `translate3d(${totalX.toFixed(1)}px, ${totalY.toFixed(1)}px, 0) rotate(${lean.tilt.toFixed(1)}deg) scale(${phys.squashX.toFixed(3)}, ${phys.squashY.toFixed(3)})`;
    }
    if (petButtonRef.current) {
      petButtonRef.current.style.transform =
        Math.abs(phys.cageY) < 0.05
          ? ''
          : `translate3d(0, ${phys.cageY.toFixed(1)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    setMessage(buildRouteGuide(currentPath, visitorName, hasVisitorName));
    setMood('idle');
    setShowScrollTop(window.scrollY > 220);
  }, [currentPath, visitorName, hasVisitorName]);

  const startPhysicsLoop = useCallback(() => {
    const phys = physicsRef.current;
    if (phys.rafId) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    phys.lastFrame = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.04, Math.max(0.004, (now - phys.lastFrame) / 1000));
      phys.lastFrame = now;

      // Spring-damper inside the cage
      const stiffness = 95;
      const damping = 8.5;
      phys.vy += (-phys.y * stiffness - phys.vy * damping) * dt;
      phys.y += phys.vy * dt;

      // Cage walls: Top (-7.5px) and Bottom (+7px)
      const TOP_WALL = -7.5;
      const BOTTOM_WALL = 7;

      if (phys.y <= TOP_WALL) {
        phys.y = TOP_WALL;
        if (phys.vy < -28) {
          phys.vy = -phys.vy * 0.48;
          phys.squashX = 1.22;
          phys.squashY = 0.76;
          phys.cageY = -3.5;
          phys.bonkTime = 0.46;
          phys.bonkEdge = 'top';
        } else if (phys.vy < 0) {
          phys.vy = 0;
        }
      } else if (phys.y >= BOTTOM_WALL) {
        phys.y = BOTTOM_WALL;
        if (phys.vy > 28) {
          phys.vy = -phys.vy * 0.48;
          phys.squashX = 1.2;
          phys.squashY = 0.78;
          phys.cageY = 3.5;
          phys.bonkTime = 0.46;
          phys.bonkEdge = 'bottom';
        } else if (phys.vy > 0) {
          phys.vy = 0;
        }
      }

      // Relax squash & cage jolt back to rest
      const relax = 1 - Math.exp(-dt * 12);
      phys.squashX += (1 - phys.squashX) * relax;
      phys.squashY += (1 - phys.squashY) * relax;
      phys.cageY += (0 - phys.cageY) * relax;

      if (phys.bonkTime > 0) {
        phys.bonkTime = Math.max(0, phys.bonkTime - dt);
        if (phys.bonkTime === 0) {
          phys.bonkEdge = null;
        }
      }

      if (phys.renderedBonkEdge !== phys.bonkEdge) {
        phys.renderedBonkEdge = phys.bonkEdge;
        setBonkEdge(phys.bonkEdge);
      }

      syncDomTransform();

      const settled =
        Math.abs(phys.y) < 0.06 &&
        Math.abs(phys.vy) < 0.18 &&
        Math.abs(phys.cageY) < 0.06 &&
        Math.abs(phys.squashX - 1) < 0.005 &&
        phys.bonkTime <= 0;

      if (settled) {
        phys.y = 0;
        phys.vy = 0;
        phys.squashX = 1;
        phys.squashY = 1;
        phys.cageY = 0;
        phys.bonkEdge = null;
        if (phys.renderedBonkEdge !== null) {
          phys.renderedBonkEdge = null;
          setBonkEdge(null);
        }
        phys.rafId = 0;
        syncDomTransform();
      } else {
        phys.rafId = requestAnimationFrame(step);
      }
    };

    phys.rafId = requestAnimationFrame(step);
  }, [syncDomTransform]);

  // Track page + container scroll and wheel inertia for "Back to Top" & NekoBit cage physics
  useEffect(() => {
    const phys = physicsRef.current;
    phys.lastScrollY = window.scrollY;
    setShowScrollTop(window.scrollY > 220);

    const targetScrollMap = new WeakMap<EventTarget, number>();
    let lastRealScrollAt = 0;
    let lastImpulseAt = 0;
    let lastWheelAt = 0;

    const applyScrollImpulse = (deltaY: number, isWheelFallback = false) => {
      if (!isPetVisible || Math.abs(deltaY) < 2) return;

      const now = performance.now();
      const dtSec = Math.max(0.016, (now - lastImpulseAt) / 1000);
      lastImpulseAt = now;
      const scrollSpeed = Math.abs(deltaY) / dtSec;

      // Normal/gentle scroll softly floats NekoBit inside the cage (capped at ±55 px/s -> ~4.5px lift, no bonk).
      // Only fast scrolling (>55px jump or >1200 px/s velocity) builds enough inertia to bonk the wall.
      const isFastScroll = Math.abs(deltaY) > 55 || scrollSpeed > 1200;
      const factor = isFastScroll ? 1.1 : 0.65;
      const cap = isFastScroll ? 175 : 55;
      const impulse = Math.max(-135, Math.min(130, deltaY * factor));

      phys.vy = Math.max(-cap, Math.min(cap, phys.vy + impulse));
      if (isFastScroll && Math.abs(phys.vy) > 72 && !isWheelFallback) {
        phys.squashX = 0.91;
        phys.squashY = 1.1;
      }
      startPhysicsLoop();
    };

    const onWindowScroll = () => {
      lastRealScrollAt = performance.now();
      const currentY = window.scrollY;
      setShowScrollTop(currentY > 220);

      const deltaY = currentY - phys.lastScrollY;
      phys.lastScrollY = currentY;
      applyScrollImpulse(deltaY);
    };

    const onCaptureScroll = (e: Event) => {
      const target = e.target;
      if (!target || target === document || target === window) return;
      if (!(target instanceof HTMLElement)) return;
      lastRealScrollAt = performance.now();
      const prev = targetScrollMap.get(target) ?? target.scrollTop;
      const deltaY = target.scrollTop - prev;
      targetScrollMap.set(target, target.scrollTop);
      applyScrollImpulse(deltaY);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      const now = performance.now();
      // Only act as fallback when the page/container itself didn't scroll (e.g. locked desktop view)
      if (now - lastRealScrollAt < 80 || now - lastWheelAt < 80) return;
      lastWheelAt = now;
      applyScrollImpulse(e.deltaY * 0.75, true);
    };

    window.addEventListener('scroll', onWindowScroll, {passive: true});
    document.addEventListener('scroll', onCaptureScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener('wheel', onWheel, {passive: true});

    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      document.removeEventListener('scroll', onCaptureScroll, {capture: true});
      window.removeEventListener('wheel', onWheel);
      if (phys.rafId) {
        cancelAnimationFrame(phys.rafId);
        phys.rafId = 0;
      }
    };
  }, [isPetVisible, startPhysicsLoop]);

  useEffect(() => {
    if (!isPetVisible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const clampVal = (v: number, min: number, max: number) =>
      Math.min(max, Math.max(min, v));

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = petButtonRef.current?.getBoundingClientRect();
      const petCenterX = rect
        ? rect.left + rect.width / 2
        : window.innerWidth - 56;
      const petCenterY = rect
        ? rect.top + rect.height / 2
        : window.innerHeight - 86;

      const dx = e.clientX - petCenterX;
      const dy = e.clientY - petCenterY;

      setFacingLeft(dx < -16);
      setEyeOffset({
        x: clampVal(dx / 180, -0.75, 0.75),
        y: clampVal(dy / 180, -0.65, 0.65),
      });

      if (!prefersReduced) {
        const nx = clampVal(dx / 360, -1, 1);
        const ny = clampVal(dy / 300, -1, 1);
        leanRef.current = {
          x: nx * 2.2,
          y: ny * 1.4,
          tilt: nx * 7,
        };
        setBodyShift({x: nx * 2.2, y: ny * 1.4});
        syncDomTransform();
      }
    };

    window.addEventListener('pointermove', onPointerMove, {passive: true});
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [isPetVisible, syncDomTransform]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleScrollToTop = () => {
    if (isPetVisible) {
      const phys = physicsRef.current;
      // Strong tug upward as the page rockets back to top so NekoBit bonks the cage ceiling
      phys.vy = -165;
      phys.squashX = 0.86;
      phys.squashY = 1.16;
      startPhysicsLoop();
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handlePat = () => {
    setMood('happy');
    setAffectionCount((c) => c + 1);
    setMessage(
      hasVisitorName
        ? `Makasih ya, ${visitorName}! NekoBit siap nemenin kamu keliling.`
        : 'Makasih ya! NekoBit siap nemenin kamu keliling.',
    );
  };

  const handleSnack = () => {
    setMood('snack');
    setAffectionCount((c) => c + 1);
    setMessage('Asyik, dapet camilan pixel! NekoBit makin semangat.');
  };

  const handleNextTip = () => {
    setMood('idle');
    setMessage(WORKSPACE_TIPS[tipIndex % WORKSPACE_TIPS.length]);
    setTipIndex((i) => i + 1);
  };

  const activeMood: PetMood = bonkEdge ? 'bonk' : mood;

  return (
    <div className="fixed bottom-14 right-2 sm:right-4 z-[55] flex flex-col items-end gap-2 pointer-events-none">
      {/* Expanded NekoBit Dialog Bubble */}
      {isPetVisible && isOpen && (
        <motion.section
          initial={{opacity: 0, scale: 0.96, y: 6}}
          animate={{opacity: 1, scale: 1, y: 0}}
          transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
          className="w-72 sm:w-80 max-w-[calc(100vw-16px)] overflow-hidden pointer-events-auto border-2 border-[var(--border-ink)] bg-[color-mix(in_srgb,var(--surface-window)_82%,transparent)] backdrop-blur-md text-[var(--text-primary)] shadow-[inset_2px_2px_0px_rgba(255,255,255,0.45),inset_-2px_-2px_0px_rgba(0,0,0,0.18),var(--shadow-window)]"
          aria-label="NekoBit Desktop Pet Guide"
        >
          {/* Classic Title Bar */}
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[var(--accent-pink)] text-[#141826] border-b-2 border-[var(--border-ink)]">
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="font-pixel-display text-sm font-bold truncate">
                NekoBit.exe — Companion
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="font-pixel-hud text-[8px] tabular-nums opacity-85 mr-1">
                ♥ {affectionCount}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize NekoBit guide"
                className="retro-control-btn w-6 h-6 flex items-center justify-center text-xs font-bold"
              >
                _
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setPetVisible(false);
                }}
                aria-label="Hide NekoBit pet"
                title="Sembunyikan NekoBit (aktifkan lagi lewat Start Menu)"
                className="retro-control-btn w-6 h-6 flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-3.5 space-y-3">
            {/* Pet Dialogue */}
            <div className="border-2 border-[var(--border-ink)] bg-[color-mix(in_srgb,var(--surface-inset)_76%,transparent)] shadow-[inset_2px_2px_0px_var(--bevel-dark),inset_-1px_-1px_0px_rgba(255,255,255,0.35)] p-3 space-y-1.5">
              <p className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                NEKOBIT · DESKTOP COMPANION
              </p>
              <p className="font-body text-xs sm:text-[13px] leading-relaxed text-[var(--text-primary)]">
                {message}
              </p>
            </div>

            {/* Pet Care & Behavior Controls */}
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={handlePat}
                className="retro-control-btn min-h-[38px] py-1.5 px-2 font-gui text-[11px] font-semibold flex items-center justify-center gap-1"
              >
                <Heart className="w-3 h-3" />
                <span>Elus</span>
              </button>
              <button
                type="button"
                onClick={handleSnack}
                className="retro-control-btn min-h-[38px] py-1.5 px-2 font-gui text-[11px] font-semibold flex items-center justify-center gap-1"
              >
                <Cookie className="w-3 h-3" />
                <span>Snack</span>
              </button>
              <button
                type="button"
                onClick={handleNextTip}
                className="retro-control-btn min-h-[38px] py-1.5 px-2 font-gui text-[11px] font-semibold flex items-center justify-center gap-1"
              >
                <Compass className="w-3 h-3" />
                <span>Tips</span>
              </button>
            </div>
          </div>
        </motion.section>
      )}

      {/* Compact Side-by-Side Dock: Back-to-Top + Living Pixel Sprite Cage */}
      <div className="flex items-end justify-end gap-2">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{opacity: 0, y: 8, scale: 0.92}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 8, scale: 0.92}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              onClick={handleScrollToTop}
              aria-label="Naik ke atas halaman"
              title="Naik ke atas"
              className="pointer-events-auto retro-pixel-btn bg-[var(--accent-yellow)] text-[#141826] min-h-[36px] px-2.5 sm:px-3 py-1.5 flex items-center gap-1.5 font-gui text-[11px] font-bold whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Ke Atas</span>
            </motion.button>
          )}
        </AnimatePresence>

        {isPetVisible && (
          <button
            ref={petButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={
              isOpen ? 'Tutup dialog NekoBit' : 'Buka dialog NekoBit Desktop Pet'
            }
            title="NekoBit — Klik untuk interaksi & tips"
            className={`pointer-events-auto px-1.5 sm:px-2 py-0.5 sm:py-1 flex items-center gap-1.5 text-[var(--text-primary)] border-2 border-[var(--border-ink)] bg-[color-mix(in_srgb,var(--surface-window)_44%,transparent)] backdrop-blur-md shadow-[inset_1.5px_1.5px_0px_rgba(255,255,255,0.45),inset_-1.5px_-1.5px_0px_rgba(0,0,0,0.18),3px_3px_0px_rgba(18,22,36,0.38)] transition-all hover:bg-[color-mix(in_srgb,var(--surface-window)_64%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-ink)] will-change-transform ${
              isOpen ? 'ring-2 ring-[var(--border-ink)]' : ''
            }`}
          >
            <NekoBitSprite
              mood={activeMood}
              eyeOffset={eyeOffset}
              bodyShift={bodyShift}
              facingLeft={facingLeft}
              bonkEdge={bonkEdge}
              spriteWrapRef={spriteWrapRef}
            />
            <div className="hidden sm:flex flex-col items-start pr-1 text-left">
              <span className="font-pixel-display text-xs font-bold leading-none">
                NekoBit
              </span>
              <span className="font-gui text-[10px] text-[var(--text-muted)] leading-tight">
                {bonkEdge ? 'Duk!!' : isOpen ? 'Tutup' : 'Pemandu'}
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
