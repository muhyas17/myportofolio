import {useRef, useState, type FormEvent} from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useRouter} from '../../context/RouterContext';
import {useSession} from '../../context/SessionContext';
import {useTheme} from '../../context/ThemeContext';
import {OWNER_PROFILE} from '../../data/portfolioData';
import {withBase} from '../../utils/basePath';

const BRAND_LOGO_URL = withBase(
  'assets/aistudio/Retro_Pixel__my__Orbit_Logo_9c7f17e8.png',
);

function playStartupChime() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext})
        .webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const startAt = ctx.currentTime + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startAt);
      gain.gain.setValueAtTime(0.08, startAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.16);
    });
    window.setTimeout(() => {
      void ctx.close();
    }, 650);
  } catch {
    // Ignore restricted audio contexts
  }
}

export function RetroLoginScreen() {
  const {login, visitorName} = useSession();
  const {theme, toggleTheme} = useTheme();
  const {navigate} = useRouter();

  const [nameInput, setNameInput] = useState(visitorName);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.replace(/\s+/g, ' ').trim();

    if (trimmed.length < 2) {
      setValidationError(
        'Masukkan nama panggilan minimal 2 karakter sebelum masuk.',
      );
      inputRef.current?.focus();
      return;
    }

    const ok = login(trimmed);
    if (!ok) {
      setValidationError('Masukkan nama panggilan yang valid (min. 2 karakter).');
      inputRef.current?.focus();
      return;
    }

    setValidationError(null);
    if (chimeEnabled) {
      playStartupChime();
    }
  };

  return (
    <main className="min-h-dvh flex flex-col justify-between gap-4 p-4 sm:p-6">
      {/* Top Utility Controls */}
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-2 shrink-0">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-[#0a0c16] bg-[#121626]/75 font-pixel-hud text-[9px] text-[#f4f1de] shadow-[2px_2px_0px_#0a0c16]">
          <span
            className="w-2 h-2 bg-[var(--accent-sage)] inline-block"
            aria-hidden="true"
          />
          <span>1P READY</span>
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setChimeEnabled((prev) => !prev)}
            aria-label={
              chimeEnabled
                ? 'Matikan nada startup 8-bit'
                : 'Nyalakan nada startup 8-bit'
            }
            title={chimeEnabled ? 'Startup Chime: On' : 'Startup Chime: Off'}
            className="retro-control-btn min-h-[36px] px-2.5 py-1.5 flex items-center gap-1.5 font-gui text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {chimeEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">Chime</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? 'Switch to Charcoal Dark Mode'
                : 'Switch to Sage Light Mode'
            }
            className="retro-control-btn min-h-[36px] px-2.5 sm:px-3 py-1.5 flex items-center gap-1.5 font-gui text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Dark</span>
                <span className="hidden sm:inline">CRT Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Light</span>
                <span className="hidden sm:inline">Cream Light</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Center Retro Classic OS Login Stack */}
      <div className="w-full flex-1 flex items-center justify-center py-2">
        <motion.section
          initial={{opacity: 0, scale: 0.96, y: 10}}
          animate={{opacity: 1, scale: 1, y: 0}}
          transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="w-full max-w-[340px] sm:max-w-[360px] flex flex-col items-center text-center gap-4"
          aria-label="Halaman Login Pengunjung"
        >
          {/* Center Default Web Brand Logo */}
          <div className="w-48 sm:w-56 -my-3 select-none flex items-center justify-center">
            <img
              src={BRAND_LOGO_URL}
              alt="Logo Retro Arcade"
              className="w-full h-auto object-contain drop-shadow-[0_4px_0_rgba(10,12,22,0.85)] [image-rendering:pixelated]"
            />
          </div>

          {/* Display Name & Prompt */}
          <div className="space-y-1">
            <h1 className="font-pixel-display text-2xl sm:text-3xl font-bold text-[#f4f1de] [text-shadow:2px_2px_0px_#0a0c16] leading-tight">
              {OWNER_PROFILE.displayName}
            </h1>
            <p className="font-gui text-[11px] text-[#e5e9f0] [text-shadow:1px_1px_0px_#0a0c16]">
              Masukkan nama Anda untuk masuk
            </p>
          </div>

          {/* Inline Input + Retro Submit Arrow Button */}
          <form onSubmit={handleSubmit} noValidate className="w-full space-y-2.5">
            <div className="flex items-stretch gap-2 w-full">
              <label htmlFor="visitor-name-input" className="sr-only">
                Nama Pengunjung
              </label>
              <input
                ref={inputRef}
                id="visitor-name-input"
                type="text"
                required
                minLength={2}
                maxLength={32}
                value={nameInput}
                onChange={(e) => {
                  const next = e.target.value;
                  setNameInput(next);
                  if (
                    validationError &&
                    next.replace(/\s+/g, ' ').trim().length >= 2
                  ) {
                    setValidationError(null);
                  }
                }}
                placeholder="Nama pengunjung..."
                autoFocus
                aria-invalid={Boolean(validationError)}
                aria-describedby={
                  validationError ? 'visitor-name-error' : undefined
                }
                className="flex-1 min-w-0 retro-bevel-sunken px-3 py-2 min-h-[42px] font-body text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-[var(--accent-yellow)]"
              />
              <button
                type="submit"
                aria-label="Press Start · Masuk ke Workspace"
                title="Masuk"
                className="retro-pixel-btn bg-[var(--accent-sage)] text-[#141826] w-[44px] min-h-[42px] shrink-0 flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {validationError && (
              <p
                id="visitor-name-error"
                role="alert"
                className="border-2 border-[#0a0c16] bg-[var(--accent-pink)] text-[#141826] px-3 py-2 font-body text-xs font-semibold flex items-start gap-2 text-left shadow-[2px_2px_0px_#0a0c16]"
              >
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </p>
            )}
          </form>

          {/* Centered Quick Route Switcher (Retro Switch-User Strip) */}
          <div className="pt-1 flex flex-col items-center gap-2">
            <span className="font-gui text-[10px] text-[#dce2ee] [text-shadow:1px_1px_0px_#0a0c16]">
              Atau langsung buka halaman:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="retro-control-btn min-h-[34px] px-3 py-1 font-gui text-[11px] font-bold"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="retro-control-btn min-h-[34px] px-3 py-1 font-gui text-[11px] font-bold"
              >
                Portfolio
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="retro-control-btn min-h-[34px] px-3 py-1 font-gui text-[11px] font-bold"
              >
                Contact
              </button>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Bottom OS Wordmark (Retro Edition) */}
      <footer className="w-full max-w-6xl mx-auto flex items-center justify-center pb-1 shrink-0">
        <div className="inline-flex items-center gap-2 px-3 py-1">
          <img
            src={BRAND_LOGO_URL}
            alt=""
            aria-hidden="true"
            className="w-7 h-7 object-contain shrink-0 drop-shadow-[2px_2px_0px_#0a0c16] [image-rendering:pixelated]"
          />
          <div className="flex items-baseline gap-1.5 [text-shadow:2px_2px_0px_#0a0c16]">
            <span className="font-pixel-display text-lg sm:text-xl font-bold text-[#f4f1de]">
              Retro Arcade
            </span>
            <span className="font-gui text-[11px] font-bold text-[var(--accent-yellow)]">
              16-Bit OS
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
