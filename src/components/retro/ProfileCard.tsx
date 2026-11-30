import {memo, useEffect, useRef, type CSSProperties} from 'react';
import {Mail} from 'lucide-react';

export interface ProfileCardProps {
  avatarUrl?: string;
  iconUrl?: string;
  miniAvatarUrl?: string;
  name?: string;
  title?: string;
  handle?: string;
  status?: string;
  statusColor?: string;
  contactText?: string;
  showUserInfo?: boolean;
  onContactClick?: () => void;
  theme?: 'dark' | 'light';
  backdropColor?: string;
  radius?: number;
  holo?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  parallax?: number;
  enableMobileTilt?: boolean;
  mobileTiltSensitivity?: number;
  intro?: boolean;
  className?: string;
}

const THEMES: Record<'dark' | 'light', Record<string, string>> = {
  dark: {
    '--pc-frame': 'linear-gradient(180deg, #272d47 0%, #1d2236 100%)',
    '--pc-frame-edge': '#0a0c16',
    '--pc-frame-highlight': '#434b70',
    '--pc-frame-bevel-dark': '#0e101d',
    '--pc-frame-shadow': '4px 4px 0px rgba(5, 7, 14, 0.8)',
    '--pc-tile': 'linear-gradient(180deg, #2a314c 0%, #171a2b 100%)',
    '--pc-tile-edge': '#0a0c16',
    '--pc-tile-highlight': '#434b70',
    '--pc-tile-shadow': 'inset 2px 2px 0px #0e101d',
    '--pc-ink': '#f4f1de',
    '--pc-muted': '#aeb6d1',
    '--pc-hover': 'brightness(1.08)',
    '--pc-press': 'brightness(0.88)',
    '--pc-shade': 'rgba(5, 7, 14, 0.38)',
  },
  light: {
    '--pc-frame': 'linear-gradient(180deg, #ede9d7 0%, #dcd8c8 100%)',
    '--pc-frame-edge': '#1a1e2e',
    '--pc-frame-highlight': '#ffffff',
    '--pc-frame-bevel-dark': '#88867a',
    '--pc-frame-shadow': '4px 4px 0px rgba(18, 22, 36, 0.44)',
    '--pc-tile': 'linear-gradient(180deg, #fbf8ec 0%, #e5e1d1 100%)',
    '--pc-tile-edge': '#1a1e2e',
    '--pc-tile-highlight': '#ffffff',
    '--pc-tile-shadow': 'inset 2px 2px 0px #88867a',
    '--pc-ink': '#1a1e2e',
    '--pc-muted': '#4b5068',
    '--pc-hover': 'brightness(0.97)',
    '--pc-press': 'brightness(0.92)',
    '--pc-shade': 'rgba(26, 30, 46, 0.18)',
  },
};

const FOILS: Record<'dark' | 'light', Record<string, string>> = {
  dark: {
    '--pc-blend': 'color-dodge',
    '--pc-holo-filter': 'hue-rotate(0deg)',
    '--pc-sheen': 'rgba(95, 211, 194, 0.2)',
  },
  light: {
    '--pc-blend': 'soft-light',
    '--pc-holo-filter': 'saturate(1.25)',
    '--pc-sheen': 'rgba(255, 255, 255, 0.22)',
  },
};

// Subtle retro pixel code/sparkle tile used by default when iconUrl is omitted
const RETRO_PIXEL_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' shape-rendering='crispEdges'><rect x='8' y='10' width='4' height='4' fill='white' fill-opacity='0.55'/><rect x='12' y='6' width='4' height='4' fill='white' fill-opacity='0.35'/><rect x='12' y='14' width='4' height='4' fill='white' fill-opacity='0.35'/><rect x='16' y='10' width='4' height='4' fill='white' fill-opacity='0.55'/><rect x='42' y='28' width='4' height='4' fill='white' fill-opacity='0.45'/><rect x='46' y='24' width='4' height='12' fill='white' fill-opacity='0.6'/><rect x='42' y='28' width='12' height='4' fill='white' fill-opacity='0.6'/><rect x='18' y='46' width='4' height='4' fill='white' fill-opacity='0.4'/><rect x='22' y='50' width='4' height='4' fill='white' fill-opacity='0.4'/><rect x='26' y='46' width='4' height='4' fill='white' fill-opacity='0.4'/></svg>",
)}")`;

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>",
)}")`;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const isDarkColor = (color: string): boolean | null => {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());
  if (!match) return null;
  const hex =
    match[1].length === 3
      ? match[1].replace(/./g, (digit) => digit + digit)
      : match[1];
  const [r, g, b] = [0, 2, 4].map(
    (index) => parseInt(hex.slice(index, index + 2), 16) / 255,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.5;
};

interface EngineHandle {
  aim: (nx: number, ny: number, on?: boolean) => void;
  release: () => void;
  write: () => void;
}

function ProfileCardBase({
  avatarUrl = '',
  iconUrl,
  miniAvatarUrl,
  name = '',
  title = '',
  handle = '',
  status = 'Online',
  statusColor = '#5fd3c2',
  contactText = 'Contact',
  showUserInfo = false,
  onContactClick,
  theme = 'dark',
  backdropColor,
  radius = 8,
  holo = 0.78,
  glare = 0.48,
  enableTilt = true,
  tiltStrength = 11,
  parallax = 7,
  enableMobileTilt = false,
  mobileTiltSensitivity = 5,
  intro = true,
  className = '',
}: ProfileCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<EngineHandle | null>(null);
  const settings = {
    enableTilt,
    tiltStrength,
    parallax,
    mobileTiltSensitivity,
    intro,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = {width: root.offsetWidth, height: root.offsetHeight};
    const x = {p: 0, v: 0, target: 0};
    const y = {p: 0, v: 0, target: 0};
    const light = {p: 0, target: 0};
    let raf = 0;
    let last = 0;
    let slowUntil = 0;
    let touchId: number | null = null;

    const write = () => {
      const {
        enableTilt: tiltOn,
        tiltStrength: strength,
        parallax: depth,
      } = settingsRef.current;
      const angle = tiltOn && !reduced ? strength : 0;
      const tilt = Math.min(1, Math.hypot(x.p, y.p));
      const style = root.style;
      style.setProperty(
        '--pc-light-x',
        `${((x.p + 1) * 0.5 * size.width).toFixed(1)}px`,
      );
      style.setProperty(
        '--pc-light-y',
        `${((y.p + 1) * 0.5 * size.height).toFixed(1)}px`,
      );
      style.setProperty(
        '--pc-pointer-x',
        `${((x.p + 1) * 50).toFixed(2)}%`,
      );
      style.setProperty(
        '--pc-pointer-y',
        `${((y.p + 1) * 50).toFixed(2)}%`,
      );
      style.setProperty('--pc-band-x', `${(50 + x.p * 15).toFixed(2)}%`);
      style.setProperty('--pc-band-y', `${(50 + y.p * 15).toFixed(2)}%`);
      style.setProperty('--pc-rotate-x', `${(y.p * angle).toFixed(3)}deg`);
      style.setProperty('--pc-rotate-y', `${(-x.p * angle).toFixed(3)}deg`);
      style.setProperty(
        '--pc-shift-x',
        `${(x.p * (reduced ? 0 : depth)).toFixed(2)}px`,
      );
      style.setProperty(
        '--pc-shift-y',
        `${(y.p * (reduced ? 0 : depth)).toFixed(2)}px`,
      );
      style.setProperty('--pc-reach', tilt.toFixed(4));
      style.setProperty('--pc-tilt', (tilt * light.p).toFixed(4));
      style.setProperty('--pc-active', light.p.toFixed(4));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const slow = now < slowUntil;
      const stiffness = slow ? 24 : 120;
      const damping = slow ? 9 : 16;
      const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        for (const axis of [x, y]) {
          axis.v +=
            (stiffness * (axis.target - axis.p) - damping * axis.v) * h;
          axis.p += axis.v * h;
        }
      }
      const tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      const moving =
        Math.abs(x.target - x.p) > 0.0005 ||
        Math.abs(y.target - y.p) > 0.0005 ||
        Math.abs(x.v) > 0.0005 ||
        Math.abs(y.v) > 0.0005 ||
        Math.abs(light.target - light.p) > 0.002;
      if (moving) {
        raf = requestAnimationFrame(frame);
      } else {
        x.p = x.target;
        y.p = y.target;
        light.p = light.target;
        write();
        raf = 0;
      }
    };

    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const aim = (nx: number, ny: number, on = true) => {
      x.target = clamp(nx, -1, 1);
      y.target = clamp(ny, -1, 1);
      light.target = on ? 1 : 0;
      slowUntil = 0;
      wake();
    };

    const aimAt = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      aim(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        ((event.clientY - rect.top) / rect.height) * 2 - 1,
      );
    };

    const release = () => aim(0, 0, false);

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') aimAt(event);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' || event.pointerId === touchId) {
        aimAt(event);
      }
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') release();
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      touchId = event.pointerId;
      aimAt(event);
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== touchId) return;
      touchId = null;
      release();
    };

    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);

    const observer = new ResizeObserver(() => {
      size.width = root.offsetWidth;
      size.height = root.offsetHeight;
      write();
    });
    observer.observe(root);

    engineRef.current = {aim, release, write};

    if (settingsRef.current.intro && !reduced) {
      x.p = 0.62;
      y.p = -0.55;
      light.p = 1;
      slowUntil = performance.now() + 1400;
      write();
      wake();
    } else {
      write();
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      root.removeEventListener('pointerenter', onEnter);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.write();
  }, [enableTilt, tiltStrength, parallax]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !enableMobileTilt) return;

    let listening = false;
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta == null || event.gamma == null) return;
      const sensitivity = settingsRef.current.mobileTiltSensitivity;
      engineRef.current?.aim(
        (event.gamma * sensitivity) / 150,
        ((event.beta - 20) * sensitivity) / 150,
      );
    };
    const listen = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('deviceorientation', onOrientation);
    };
    const onClick = () => {
      const Motion = window.DeviceOrientationEvent as
        | (typeof DeviceOrientationEvent & {
            requestPermission?: () => Promise<'granted' | 'denied'>;
          })
        | undefined;
      if (Motion && typeof Motion.requestPermission === 'function') {
        Motion.requestPermission()
          .then((state) => {
            if (state === 'granted') listen();
          })
          .catch(() => {});
      } else {
        listen();
      }
    };

    root.addEventListener('click', onClick);
    return () => {
      root.removeEventListener('click', onClick);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [enableMobileTilt]);

  const palette = theme === 'light' ? 'light' : 'dark';
  const foil = backdropColor
    ? (isDarkColor(backdropColor) ?? palette === 'dark')
      ? 'dark'
      : 'light'
    : palette;
  const backdrop = backdropColor
    ? `linear-gradient(180deg, color-mix(in srgb, ${backdropColor}, #ffffff 12%) 0%, color-mix(in srgb, ${backdropColor}, #000000 18%) 100%)`
    : 'var(--pc-tile)';

  const cleanHandle = handle.replace(/^@/, '');

  return (
    <div
      ref={rootRef}
      className={`profile-card ${className}`.trim()}
      style={
        {
          ...THEMES[palette],
          ...FOILS[foil],
          '--pc-radius': `${Math.max(0, radius)}px`,
          '--pc-backdrop': backdrop,
          '--pc-holo': clamp(holo, 0, 1),
          '--pc-glare': clamp(glare, 0, 1),
          '--pc-parallax': `${Math.max(0, parallax)}px`,
          '--pc-status': statusColor,
          '--pc-grain': GRAIN,
          '--pc-pattern': iconUrl ? `url("${iconUrl}")` : RETRO_PIXEL_PATTERN,
          '--pc-pattern-size': iconUrl ? '180% auto' : '96px 96px',
          '--pc-holo-gain': iconUrl ? 1.15 : 0.9,
          '--pc-holo-detail': foil === 'dark' ? 0.65 : 0.28,
        } as CSSProperties
      }
    >
      <div className="profile-card__body">
        <div className="profile-card__tile">
          {avatarUrl && (
            <img
              className="profile-card__photo"
              src={avatarUrl}
              alt={name || 'Profil kreator'}
              loading="lazy"
              draggable={false}
            />
          )}
          <span className="profile-card__scanlines" aria-hidden="true" />
          <span className="profile-card__sheen" aria-hidden="true" />
          <span className="profile-card__holo" aria-hidden="true">
            <span className="profile-card__holo-glow" />
            <span className="profile-card__holo-shift" />
          </span>
          {(name || title) && (
            <>
              <span className="profile-card__scrim" aria-hidden="true" />
              <div className="profile-card__info">
                {name && <h3 className="profile-card__name font-pixel-display">{name}</h3>}
                {title && <p className="profile-card__title font-gui">{title}</p>}
              </div>
            </>
          )}
          <span className="profile-card__tile-rim" aria-hidden="true" />
        </div>

        {showUserInfo && (
          <div className="profile-card__footer">
            {miniAvatarUrl && (
              <span className="profile-card__avatar">
                <img
                  src={miniAvatarUrl}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              </span>
            )}
            <div className="profile-card__meta">
              {cleanHandle && (
                <span className="profile-card__handle font-gui">
                  @{cleanHandle}
                </span>
              )}
              {status && (
                <span className="profile-card__status font-body">{status}</span>
              )}
            </div>
            {contactText && (
              <button
                type="button"
                className="profile-card__contact font-gui"
                onClick={onContactClick}
                aria-label={name ? `${contactText} ${name}` : contactText}
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{contactText}</span>
              </button>
            )}
          </div>
        )}

        <span className="profile-card__glare" aria-hidden="true" />
        <span className="profile-card__shade" aria-hidden="true" />
        <span className="profile-card__rim" aria-hidden="true" />
      </div>
    </div>
  );
}

export const ProfileCard = memo(ProfileCardBase);
