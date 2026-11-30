import {useEffect, useState} from 'react';

interface BatteryManagerLike extends EventTarget {
  charging: boolean;
  level: number;
  addEventListener(
    type: 'levelchange' | 'chargingchange',
    listener: () => void,
  ): void;
  removeEventListener(
    type: 'levelchange' | 'chargingchange',
    listener: () => void,
  ): void;
}

type NavigatorWithBattery = Navigator & {
  getBattery?: () => Promise<BatteryManagerLike>;
};

type HeartState = 'full' | 'half' | 'empty';

function PixelHeart({state}: {state: HeartState}) {
  const fillLeft = state === 'full' || state === 'half';
  const fillRight = state === 'full';

  return (
    <svg
      viewBox="0 0 11 10"
      className="w-3.5 h-3.5 shrink-0"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* Crisp 16-bit heart outline */}
      <path
        d="M2 1h2v1h1v1h1V2h1V1h2v1h1v3H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V2h1V1z"
        fill="#141826"
      />
      {/* Left lobe & half */}
      <path
        d="M2 2h2v1h1v5H4V7H3V6H2V2z"
        fill={fillLeft ? '#EF798A' : '#313752'}
      />
      {/* Right lobe & half */}
      <path
        d="M5 3h1V2h2v4H7v1H6v1H5V3z"
        fill={fillRight ? '#EF798A' : '#313752'}
      />
      {/* Pixel specular shine */}
      {fillLeft && <rect x="2" y="2" width="1" height="1" fill="#FFE4E8" />}
      {fillRight && <rect x="7" y="2" width="1" height="1" fill="#FAD2D8" />}
    </svg>
  );
}

function PixelBolt() {
  return (
    <svg
      viewBox="0 0 8 11"
      className="w-2.5 h-3 shrink-0"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        d="M4 0h3L4 4h3L2 11l1-5H1L4 0z"
        fill="#F4C95D"
        stroke="#141826"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function computeHeartStates(level: number): [HeartState, HeartState, HeartState] {
  const clamped = Math.max(0, Math.min(1, level));
  if (clamped > 0 && clamped <= 0.08) {
    return ['half', 'empty', 'empty'];
  }
  const states: HeartState[] = [];
  for (let i = 0; i < 3; i += 1) {
    const portion = Math.max(0, Math.min(1, clamped * 3 - i));
    if (portion >= 0.75) {
      states.push('full');
    } else if (portion >= 0.25) {
      states.push('half');
    } else {
      states.push('empty');
    }
  }
  return [states[0], states[1], states[2]];
}

export function RetroBatteryHearts() {
  const [supported, setSupported] = useState(true);
  const [level, setLevel] = useState<number>(1);
  const [charging, setCharging] = useState<boolean>(false);

  useEffect(() => {
    const nav = navigator as NavigatorWithBattery;
    if (typeof nav.getBattery !== 'function') {
      setSupported(false);
      return;
    }

    let batteryRef: BatteryManagerLike | null = null;
    let active = true;

    const sync = () => {
      if (!active || !batteryRef) return;
      setLevel(batteryRef.level);
      setCharging(batteryRef.charging);
    };

    nav
      .getBattery()
      .then((battery) => {
        if (!active) return;
        batteryRef = battery;
        sync();
        battery.addEventListener('levelchange', sync);
        battery.addEventListener('chargingchange', sync);
      })
      .catch(() => {
        if (active) setSupported(false);
      });

    return () => {
      active = false;
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', sync);
        batteryRef.removeEventListener('chargingchange', sync);
      }
    };
  }, []);

  const percent = Math.round(level * 100);
  const hearts = computeHeartStates(level);
  const isCritical = supported && !charging && percent <= 15;

  const tooltip = supported
    ? `Baterai perangkat: ${percent}%${charging ? ' (Sedang mengisi)' : ''}`
    : 'Daya perangkat tersambung (Browser tidak mengekspos info baterai)';

  return (
    <div
      title={tooltip}
      aria-label={tooltip}
      className={`hidden sm:flex h-8 px-2 items-center gap-1.5 retro-bevel-sunken shrink-0 select-none ${
        isCritical ? 'animate-pulse' : ''
      }`}
    >
      <div className="flex items-center gap-0.5">
        <PixelHeart state={hearts[0]} />
        <PixelHeart state={hearts[1]} />
        <PixelHeart state={hearts[2]} />
      </div>
      {charging && <PixelBolt />}
      <span className="font-pixel-hud text-[9px] tabular-nums text-[var(--text-primary)]">
        {supported ? `${percent}%` : 'AC'}
      </span>
    </div>
  );
}
