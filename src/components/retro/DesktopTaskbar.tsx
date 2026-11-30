import {useEffect, useRef, useState} from 'react';
import {
  FolderKanban,
  Home,
  Layers,
  Lock,
  Mail,
  Moon,
  RotateCcw,
  Sun,
  User,
  X,
} from 'lucide-react';
import {useRouter} from '../../context/RouterContext';
import {useSession} from '../../context/SessionContext';
import {useTheme} from '../../context/ThemeContext';
import {useWindowManager} from '../../context/WindowManagerContext';
import type {RoutePath} from '../../types/portfolio';
import {
  PixelComputerIcon,
  PixelFolderIcon,
  PixelPaintIcon,
  PixelQuizIcon,
  PixelSnakeIcon,
  PixelStarQuestIcon,
  PixelSynthIcon,
} from './PixelIcons';
import {RetroBatteryHearts} from './RetroBatteryHearts';
import {withBase} from '../../utils/basePath';

const NAV_ITEMS: {path: RoutePath; label: string; icon: typeof Home}[] = [
  {path: '/', label: 'Home', icon: Home},
  {path: '/about', label: 'About', icon: User},
  {path: '/portfolio', label: 'Portfolio', icon: FolderKanban},
  {path: '/contact', label: 'Contact', icon: Mail},
];

export function DesktopTaskbar() {
  const {currentPath, navigate} = useRouter();
  const {lockScreen, visitorName, hasVisitorName, isPetVisible, setPetVisible} =
    useSession();
  const {theme, toggleTheme} = useTheme();
  const {
    windows,
    activeWindowId,
    focusWindow,
    openWindow,
    minimizeWindow,
    cascadeWindows,
    resetLayout,
  } = useWindowManager();

  const renderWindowTabIcon = (id: (typeof windows)[number]['id']) => {
    switch (id) {
      case 'welcome':
        return <PixelComputerIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'projects':
        return <PixelFolderIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'quest_activities':
        return <PixelStarQuestIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'retro_quiz':
        return <PixelQuizIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'pixel_paint':
        return <PixelPaintIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'snake_game':
        return <PixelSnakeIcon className="w-3.5 h-3.5 shrink-0" />;
      case 'synth_8bit':
        return <PixelSynthIcon className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const [startOpen, setStartOpen] = useState(false);
  const [clockText, setClockText] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!startOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setStartOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStartOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [startOpen]);

  const handleTaskTabClick = (
    id: (typeof windows)[number]['id'],
    isMinimized: boolean,
  ) => {
    if (currentPath !== '/') {
      navigate('/');
      openWindow(id);
      return;
    }
    if (!isMinimized && activeWindowId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  return (
    <>
      {/* Start Menu Popover */}
      {startOpen && (
        <div
          ref={menuRef}
          className="fixed bottom-14 left-2 z-[70] w-72 max-w-[calc(100vw-16px)] retro-window p-0"
          role="menu"
          aria-label="Workspace Start Menu"
        >
          <div className="flex items-center justify-between px-3 py-2 bg-[var(--accent-sage)] text-[#141826] border-b-2 border-[var(--border-ink)]">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={withBase('assets/aistudio/Retro_Pixel__my__Orbit_Logo_9c7f17e8.png')}
                alt=""
                aria-hidden="true"
                className="w-7 h-7 object-contain shrink-0 [image-rendering:pixelated]"
              />
              <div className="min-w-0">
                <span className="font-pixel-display font-bold text-sm block truncate">
                  Retro Arcade OS
                </span>
                <span className="font-body text-[11px] opacity-85 block truncate">
                  {hasVisitorName
                    ? `Player: ${visitorName}`
                    : 'Free Play Mode'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStartOpen(false)}
              aria-label="Close Start Menu"
              className="retro-control-btn w-6 h-6 flex items-center justify-center shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-2 space-y-1 max-h-[calc(100dvh-132px)] overflow-y-auto retro-scroll">
            <p className="px-2 py-1 font-pixel-hud text-[9px] text-[var(--text-muted)]">
              PRIMARY PAGES
            </p>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isCurrent = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setStartOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 text-left font-gui text-xs border-2 transition-colors ${
                    isCurrent
                      ? 'bg-[var(--accent-sage)] text-[#1c221e] border-[var(--border-ink)] font-bold'
                      : 'border-transparent hover:bg-[var(--surface-panel)] hover:border-[var(--border-ink)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-xs opacity-70">
                    {item.path}
                  </span>
                </button>
              );
            })}

            <div className="my-2 border-t-2 border-[var(--border-ink)] opacity-25" />

            <p className="px-2 py-1 font-pixel-hud text-[9px] text-[var(--text-muted)]">
              DESKTOP APPS
            </p>
            {windows.map((win) => (
              <button
                key={win.id}
                type="button"
                onClick={() => {
                  if (currentPath !== '/') navigate('/');
                  openWindow(win.id);
                  setStartOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-left font-gui text-xs border border-transparent hover:bg-[var(--surface-panel)] hover:border-[var(--border-ink)]"
              >
                <span className="flex items-center gap-2 truncate">
                  {win.id === 'welcome' && (
                    <PixelComputerIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'projects' && (
                    <PixelFolderIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'quest_activities' && (
                    <PixelStarQuestIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'retro_quiz' && (
                    <PixelQuizIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'pixel_paint' && (
                    <PixelPaintIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'snake_game' && (
                    <PixelSnakeIcon className="w-4 h-4 shrink-0" />
                  )}
                  {win.id === 'synth_8bit' && (
                    <PixelSynthIcon className="w-4 h-4 shrink-0" />
                  )}
                  <span className="truncate">{win.shortLabel}</span>
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {win.isOpen && !win.isMinimized ? 'Open' : 'Launch'}
                </span>
              </button>
            ))}

            <div className="my-2 border-t-2 border-[var(--border-ink)] opacity-25" />

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={toggleTheme}
                className="retro-control-btn px-2 py-2 text-xs font-gui font-medium flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>CRT Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>Cream Light</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStartOpen(false);
                  navigate('/');
                  lockScreen();
                }}
                className="retro-control-btn px-2 py-2 text-xs font-gui font-medium flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{hasVisitorName ? 'Ubah Nama' : 'Isi Nama'}</span>
              </button>
            </div>

            {currentPath === '/' && (
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    cascadeWindows();
                    setStartOpen(false);
                  }}
                  className="retro-control-btn px-2 py-2 text-xs font-gui flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Cascade</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetLayout();
                    setStartOpen(false);
                  }}
                  className="retro-control-btn px-2 py-2 text-xs font-gui flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setPetVisible(!isPetVisible);
                setStartOpen(false);
              }}
              className="w-full retro-control-btn px-2.5 py-2 text-xs font-gui flex items-center justify-center gap-1.5 whitespace-nowrap mt-1"
            >
              <span>
                {isPetVisible ? 'Hide NekoBit Pet' : 'Show NekoBit Pet'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Persistent Taskbar */}
      <footer
        className="fixed bottom-0 inset-x-0 z-[60] h-12 bg-[var(--taskbar-bg)] border-t-2 border-[var(--border-ink)] px-1.5 sm:px-2 flex items-center justify-between gap-1 sm:gap-2"
        aria-label="Desktop Taskbar Navigation"
      >
        {/* Left: Start Button */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setStartOpen((prev) => !prev)}
            aria-expanded={startOpen}
            className={`retro-control-btn h-9 px-2.5 sm:px-3 flex items-center gap-1.5 sm:gap-2 font-pixel-display font-bold text-sm whitespace-nowrap shrink-0 ${
              startOpen ? '!bg-[var(--accent-sage)] !text-[#1c221e]' : ''
            }`}
          >
            <img
              src={withBase('assets/aistudio/Retro_Pixel__my__Orbit_Logo_9c7f17e8.png')}
              alt=""
              aria-hidden="true"
              className="w-5 h-5 object-contain shrink-0 [image-rendering:pixelated]"
            />
            <span>Start</span>
          </button>
        </div>

        {/* Center: Active/Open Window Tabs (md+) */}
        <div className="hidden md:flex items-center gap-1.5 flex-1 min-w-0 px-2 border-l-2 border-[var(--border-ink)] overflow-x-auto">
          {currentPath === '/' ? (
            windows
              .filter((w) => w.isOpen)
              .map((w) => {
                const isFocused = activeWindowId === w.id && !w.isMinimized;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => handleTaskTabClick(w.id, w.isMinimized)}
                    className={`h-8 px-2.5 flex items-center gap-1.5 text-[11px] font-gui border-2 max-w-[168px] truncate shrink-0 ${
                      isFocused
                        ? 'retro-bevel-sunken font-bold text-[var(--text-primary)]'
                        : 'retro-control-btn opacity-90'
                    }`}
                  >
                    {renderWindowTabIcon(w.id)}
                    <span className="truncate">{w.shortLabel}</span>
                  </button>
                );
              })
          ) : (
            <span className="font-gui text-[11px] text-[var(--text-muted)] truncate">
              Route: {currentPath}
            </span>
          )}
        </div>

        {/* Mobile Quick Route Switcher (< md) */}
        <nav
          className="flex md:hidden items-center gap-1 flex-1 justify-center min-w-0"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                aria-label={item.label}
                className={`h-9 min-w-[38px] min-[375px]:min-w-[44px] px-1.5 min-[375px]:px-2 flex items-center justify-center gap-1 text-[10px] font-gui border-2 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--accent-sage)] text-[#1c221e] border-[var(--border-ink)] font-bold'
                    : 'retro-control-btn'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden min-[480px]:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: System Tray */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? 'Switch to Charcoal Dark Mode'
                : 'Switch to Sage Light Mode'
            }
            className="retro-control-btn h-9 md:h-8 min-w-[38px] min-[375px]:min-w-[40px] px-2 sm:px-2.5 flex items-center justify-center gap-1.5 text-[11px] font-gui font-bold whitespace-nowrap shrink-0"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Light</span>
              </>
            )}
          </button>

          <RetroBatteryHearts />

          <div className="hidden md:flex h-8 px-2.5 items-center retro-bevel-sunken font-pixel-hud text-[10px] tabular-nums shrink-0">
            {clockText || '12:00'}
          </div>
        </div>
      </footer>
    </>
  );
}
