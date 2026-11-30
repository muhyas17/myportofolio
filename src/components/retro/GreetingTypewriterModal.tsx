import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, FolderOpen, User, X} from 'lucide-react';
import {motion} from 'motion/react';
import {useRouter} from '../../context/RouterContext';
import {useSession} from '../../context/SessionContext';
import {OWNER_PROFILE} from '../../data/portfolioData';
import {ImageWithFallback} from './ImageWithFallback';
import {PixelComputerIcon} from './PixelIcons';

export function GreetingTypewriterModal() {
  const {visitorName, hasPendingGreeting, dismissGreetingPopup} = useSession();
  const {navigate} = useRouter();

  const fullGreetingText = useMemo(() => {
    const cleanName = visitorName.trim() || 'Teman';
    return (
      `Halo ${cleanName}, selamat datang di portofolio kami!\n` +
      `Kamu bisa melihat-lihat profil, pengalaman PKL, karya pilihan, hingga mencoba mini-app retro di ruang kerja ini.`
    );
  }, [visitorName]);

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!hasPendingGreeting) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedCount(fullGreetingText.length);
      return;
    }

    setTypedCount(0);
    const interval = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullGreetingText.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 24);

    return () => window.clearInterval(interval);
  }, [hasPendingGreeting, fullGreetingText]);

  useEffect(() => {
    if (!hasPendingGreeting) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissGreetingPopup();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasPendingGreeting, dismissGreetingPopup]);

  if (!hasPendingGreeting) {
    return null;
  }

  const isTypingFinished = typedCount >= fullGreetingText.length;
  const displayedText = fullGreetingText.slice(0, typedCount);

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#191E1B]/70 flex items-center justify-center p-3 sm:p-4 pb-16"
      role="dialog"
      aria-modal="true"
      aria-label="Sambutan dan Perkenalan Ruang Kerja"
      onClick={dismissGreetingPopup}
    >
      <motion.section
        initial={{opacity: 0, scale: 0.96, y: 8}}
        animate={{opacity: 1, scale: 1, y: 0}}
        transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
        onClick={(e) => e.stopPropagation()}
        className="retro-window w-full max-w-xl max-h-[82vh] flex flex-col overflow-hidden"
      >
        {/* Classic Title Bar */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 bg-[var(--accent-sage)] text-[#141826] border-b-2 border-[var(--border-ink)]">
          <div className="flex items-center gap-2 min-w-0">
            <PixelComputerIcon className="w-4 h-4 shrink-0" />
            <h2 className="font-pixel-display text-base font-bold truncate">
              Player_Ready.exe
            </h2>
          </div>
          <button
            type="button"
            onClick={dismissGreetingPopup}
            aria-label="Tutup dialog sambutan"
            className="retro-control-btn w-7 h-7 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Scrollable Greeting Content */}
        <div className="flex-1 overflow-y-auto retro-scroll p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3.5 pb-3 border-b-2 border-[var(--border-ink)]/15">
            <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 border-2 border-[var(--border-ink)] bg-[var(--surface-panel)] overflow-hidden">
              <ImageWithFallback
                src={OWNER_PROFILE.avatarUrl}
                alt="Portrait pemilik portofolio"
                titleFallback={OWNER_PROFILE.displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                STAGE 01 · WELCOME
              </p>
              <p className="font-pixel-display text-lg sm:text-xl font-bold truncate">
                {OWNER_PROFILE.displayName}
              </p>
              <p className="font-body text-xs text-[var(--text-muted)] truncate">
                {OWNER_PROFILE.roleTitle} · {OWNER_PROFILE.location}
              </p>
            </div>
          </div>

          <div className="retro-bevel-sunken p-3.5 sm:p-4 min-h-[92px] space-y-2">
            <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)] whitespace-pre-line">
              {displayedText}
              {!isTypingFinished && (
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-4 ml-0.5 align-middle bg-[var(--text-primary)] animate-pulse"
                />
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  dismissGreetingPopup();
                  navigate('/about');
                }}
                className="retro-control-btn min-h-[40px] px-3 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>Profil & PKL</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissGreetingPopup();
                  navigate('/portfolio');
                }}
                className="retro-control-btn min-h-[40px] px-3 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Portofolio</span>
              </button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {!isTypingFinished && (
                <button
                  type="button"
                  onClick={() => setTypedCount(fullGreetingText.length)}
                  className="retro-control-btn min-h-[40px] px-3 py-2 font-gui text-[11px]"
                >
                  Lewati
                </button>
              )}
              <button
                type="button"
                onClick={dismissGreetingPopup}
                className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#141826] min-h-[40px] px-4 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <span>Start Exploring</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
