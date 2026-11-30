import {useRef, useState, type ReactNode} from 'react';
import {
  ArrowRight,
  FolderOpen,
  Gamepad2,
  Mail,
  User,
} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {useSession} from '../context/SessionContext';
import {useWindowManager} from '../context/WindowManagerContext';
import {
  JOURNEY_STAGES,
  OWNER_PROFILE,
  PROJECTS_LIST,
  SELECTED_ACTIVITIES,
} from '../data/portfolioData';
import type {HomeWindowId, RoutePath} from '../types/portfolio';
import {PixelPaintApp} from '../components/apps/PixelPaintApp';
import {RetroQuizApp} from '../components/apps/RetroQuizApp';
import {SnakeGameApp} from '../components/apps/SnakeGameApp';
import {SynthPad8BitApp} from '../components/apps/SynthPad8BitApp';
import {AppWindow} from '../components/retro/AppWindow';
import {GreetingTypewriterModal} from '../components/retro/GreetingTypewriterModal';
import {ImageWithFallback} from '../components/retro/ImageWithFallback';
import {PixelHudMeter} from '../components/retro/PixelHudMeter';
import {
  PixelArchiveIcon,
  PixelComputerIcon,
  PixelFolderIcon,
  PixelMailIcon,
  PixelPaintIcon,
  PixelQuizIcon,
  PixelSnakeIcon,
  PixelStarQuestIcon,
  PixelSynthIcon,
  PixelUserBadgeIcon,
} from '../components/retro/PixelIcons';

interface DesktopShortcutDef {
  id: string;
  label: string;
  icon: ReactNode;
  action: () => void;
}

export function HomeDesktopView() {
  const {navigate} = useRouter();
  const {visitorName} = useSession();
  const {
    windows,
    activeWindowId,
    focusWindow,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    moveWindow,
  } = useWindowManager();

  const [selectedShortcut, setSelectedShortcut] = useState<string | null>(null);
  const [questTab, setQuestTab] = useState<'quest' | 'activities'>('quest');
  const mobileWindowRefs = useRef<Partial<Record<HomeWindowId, HTMLDivElement | null>>>({});

  const featuredProjects = PROJECTS_LIST.filter((p) => p.featured).slice(0, 3);

  const shortcuts: DesktopShortcutDef[] = [
    {
      id: 'win-welcome',
      label: 'Player.exe',
      icon: <PixelComputerIcon className="w-7 h-7" />,
      action: () => openWindow('welcome'),
    },
    {
      id: 'win-projects',
      label: 'Featured.dir',
      icon: <PixelFolderIcon className="w-7 h-7" />,
      action: () => openWindow('projects'),
    },
    {
      id: 'win-quest',
      label: 'Stage_Log',
      icon: <PixelStarQuestIcon className="w-7 h-7" />,
      action: () => openWindow('quest_activities'),
    },
    {
      id: 'win-paint',
      label: 'Sprite_Paint',
      icon: <PixelPaintIcon className="w-7 h-7" />,
      action: () => openWindow('pixel_paint'),
    },
    {
      id: 'win-snake',
      label: 'Arcade_Snake',
      icon: <PixelSnakeIcon className="w-7 h-7" />,
      action: () => openWindow('snake_game'),
    },
    {
      id: 'win-quiz',
      label: 'Arcade_Quiz',
      icon: <PixelQuizIcon className="w-7 h-7" />,
      action: () => openWindow('retro_quiz'),
    },
    {
      id: 'win-synth',
      label: 'Chiptune',
      icon: <PixelSynthIcon className="w-7 h-7" />,
      action: () => openWindow('synth_8bit'),
    },
    {
      id: 'route-about',
      label: 'About Page',
      icon: <PixelUserBadgeIcon className="w-7 h-7" />,
      action: () => navigate('/about'),
    },
    {
      id: 'route-portfolio',
      label: 'All Works',
      icon: <PixelArchiveIcon className="w-7 h-7" />,
      action: () => navigate('/portfolio'),
    },
    {
      id: 'route-contact',
      label: 'RetroMail',
      icon: <PixelMailIcon className="w-7 h-7" />,
      action: () => navigate('/contact'),
    },
  ];

  const renderWindowBody = (id: HomeWindowId, isMaximized = false) => {
    switch (id) {
      case 'welcome': {
        const guestName = visitorName.trim() || 'Teman';
        return (
          <div
            className={
              isMaximized
                ? 'flex-1 flex flex-col justify-center max-w-4xl w-full mx-auto py-4 gap-5'
                : 'space-y-4'
            }
          >
            {/* Warm Conversational Intro Banner */}
            <div className="retro-bevel-sunken p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <div
                className={`${
                  isMaximized ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-20 h-20'
                } shrink-0 border-2 border-[var(--border-ink)] bg-[var(--surface-panel)] overflow-hidden`}
              >
                <ImageWithFallback
                  src={OWNER_PROFILE.avatarUrl}
                  alt="Foto profil pemilik portofolio"
                  titleFallback={OWNER_PROFILE.displayName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <h1
                  className={`font-pixel-display font-bold leading-snug text-[var(--text-primary)] [overflow-wrap:anywhere] ${
                    isMaximized ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  Halo {guestName}, selamat datang di portofolio kami!
                </h1>
                <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                  Kamu bisa melihat-lihat profil, perjalanan belajar, proyek yang
                  pernah dikerjakan, hingga mencoba mini-app retro yang ada di
                  ruang kerja ini.
                </p>
                <p className="font-gui text-[11px] font-semibold text-[var(--text-muted)]">
                  {OWNER_PROFILE.displayName} · {OWNER_PROFILE.roleTitle}
                </p>
              </div>
            </div>

            {/* Interactive Quick Tour Cards */}
            <div className="space-y-2">
              <p className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                YANG BISA KAMU JELAJAHI
              </p>
              <div
                className={`grid gap-2.5 ${
                  isMaximized
                    ? 'grid-cols-1 md:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="retro-control-btn p-3 text-left flex flex-col justify-between gap-2 min-h-[84px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel-display text-sm font-bold">
                      Profil & PKL
                    </span>
                    <User className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                  </div>
                  <p className="font-body text-[11px] leading-snug text-[var(--text-muted)]">
                    Kenalan lebih dekat, keahlian, dan bahasa pembuat web ini.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="retro-control-btn p-3 text-left flex flex-col justify-between gap-2 min-h-[84px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel-display text-sm font-bold">
                      Semua Karya
                    </span>
                    <FolderOpen className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                  </div>
                  <p className="font-body text-[11px] leading-snug text-[var(--text-muted)]">
                    Jelajahi proyek web, desain UI klasik, dan studi kasusnya.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openWindow('snake_game')}
                  className="retro-control-btn p-3 text-left flex flex-col justify-between gap-2 min-h-[84px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel-display text-sm font-bold">
                      Mini-App Retro
                    </span>
                    <Gamepad2 className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                  </div>
                  <p className="font-body text-[11px] leading-snug text-[var(--text-muted)]">
                    Mainkan Snake, Pixel Paint, Quiz, atau 8-Bit Synth di sini.
                  </p>
                </button>
              </div>
            </div>

            {/* Primary Navigation CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 border-t-2 border-[var(--border-ink)]/15">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#141826] px-4 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Mulai Jelajah Karya</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="retro-control-btn px-3.5 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span>Kirim Pesan</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      case 'projects':
        return (
          <div
            className={
              isMaximized
                ? 'flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto py-3 gap-5'
                : 'space-y-3'
            }
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[var(--border-ink)]/15">
              <span className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                FEATURED ARCHIVE ({featuredProjects.length})
              </span>
              <button
                type="button"
                onClick={() => navigate('/portfolio')}
                className="font-gui text-xs font-semibold text-[var(--text-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Open Explorer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              className={
                isMaximized
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                  : 'space-y-2.5'
              }
            >
              {featuredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className={
                    isMaximized
                      ? 'text-left retro-bevel-sunken hover:bg-[var(--surface-panel)] transition-colors flex flex-col overflow-hidden group'
                      : 'w-full text-left p-2.5 retro-bevel-sunken hover:bg-[var(--surface-panel)] transition-colors flex items-center gap-3 group'
                  }
                >
                  <div
                    className={
                      isMaximized
                        ? 'w-full aspect-[4/3] border-b-2 border-[var(--border-ink)] overflow-hidden bg-[var(--surface-panel)]'
                        : 'w-16 h-12 shrink-0 border-2 border-[var(--border-ink)] overflow-hidden bg-[var(--surface-panel)]'
                    }
                  >
                    <ImageWithFallback
                      src={project.imageUrl}
                      alt={project.title}
                      titleFallback={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                  <div className={isMaximized ? 'p-4 space-y-2 flex-1 flex flex-col justify-between' : 'min-w-0 flex-1'}>
                    <div className="space-y-1">
                      <div className="font-pixel-display font-bold text-sm sm:text-base text-[var(--text-primary)] truncate group-hover:underline">
                        {project.title}
                      </div>
                      <div className="font-gui text-xs text-[var(--text-muted)] flex items-center gap-1.5">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      {isMaximized && (
                        <p className="font-body text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2 pt-1">
                          {project.summary}
                        </p>
                      )}
                    </div>
                    {isMaximized && (
                      <div className="pt-2 border-t border-[var(--border-ink)]/15 font-body text-[11px] text-[var(--text-muted)] truncate">
                        {project.technologies.join(' · ')}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'quest_activities':
        return (
          <div
            className={
              isMaximized
                ? 'flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto py-3 gap-5'
                : 'space-y-3'
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-[var(--border-ink)]/15">
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Quest Log and Activities Tabs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={questTab === 'quest'}
                  onClick={() => setQuestTab('quest')}
                  className={`px-2.5 py-1 font-gui text-[11px] font-bold border-2 whitespace-nowrap ${
                    questTab === 'quest'
                      ? 'bg-[var(--accent-yellow)] text-[#1c221e] border-[var(--border-ink)]'
                      : 'retro-control-btn'
                  }`}
                >
                  Quest Log ({JOURNEY_STAGES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={questTab === 'activities'}
                  onClick={() => setQuestTab('activities')}
                  className={`px-2.5 py-1 font-gui text-[11px] font-bold border-2 whitespace-nowrap ${
                    questTab === 'activities'
                      ? 'bg-[var(--accent-lavender)] text-[#1c221e] border-[var(--border-ink)]'
                      : 'retro-control-btn'
                  }`}
                >
                  Activities ({SELECTED_ACTIVITIES.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('/about')}
                className="font-gui text-xs font-semibold text-[var(--text-primary)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Full Bio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {questTab === 'quest' ? (
              <div
                className={
                  isMaximized
                    ? 'grid grid-cols-1 md:grid-cols-3 gap-4'
                    : 'space-y-3'
                }
              >
                {JOURNEY_STAGES.map((stage, index) => (
                  <div
                    key={stage.id}
                    className={
                      isMaximized
                        ? 'retro-bevel-sunken p-4 space-y-3 flex flex-col justify-between'
                        : 'flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-ink)]/15 last:border-b-0 last:pb-0'
                    }
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-gui text-[var(--text-muted)]">
                        <span className="font-pixel-hud text-[9px] text-[var(--text-primary)]">
                          {stage.phase}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{stage.period}</span>
                      </div>
                      <div className="font-pixel-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
                        {stage.title}
                      </div>
                      {isMaximized && (
                        <p className="font-body text-xs leading-relaxed text-[var(--text-muted)] pt-1">
                          {stage.description}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0">
                      <PixelHudMeter
                        value={stage.progressUnits}
                        tone={index === 2 ? 'yellow' : 'sage'}
                        label={stage.statusLabel}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ul
                className={
                  isMaximized
                    ? 'grid grid-cols-1 md:grid-cols-3 gap-4'
                    : 'space-y-2'
                }
              >
                {SELECTED_ACTIVITIES.map((act) => (
                  <li
                    key={act.id}
                    className="retro-bevel-sunken p-3 sm:p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-gui text-[var(--text-muted)]">
                      <span>{act.category}</span>
                      <span className="tabular-nums">{act.period}</span>
                    </div>
                    <div className="font-pixel-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
                      {act.title}
                    </div>
                    <p className="font-body text-xs leading-relaxed text-[var(--text-muted)]">
                      {act.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'retro_quiz':
        return <RetroQuizApp isMaximized={isMaximized} />;

      case 'pixel_paint':
        return (
          <PixelPaintApp
            isWindowActive={activeWindowId === 'pixel_paint'}
            isMaximized={isMaximized}
          />
        );

      case 'snake_game':
        return (
          <SnakeGameApp
            isWindowActive={activeWindowId === 'snake_game'}
            isMaximized={isMaximized}
          />
        );

      case 'synth_8bit':
        return (
          <SynthPad8BitApp
            isWindowActive={activeWindowId === 'synth_8bit'}
            isMaximized={isMaximized}
          />
        );
    }
  };

  const getWindowIcon = (id: HomeWindowId) => {
    switch (id) {
      case 'welcome':
        return <PixelComputerIcon className="w-4 h-4" />;
      case 'projects':
        return <PixelFolderIcon className="w-4 h-4" />;
      case 'quest_activities':
        return <PixelStarQuestIcon className="w-4 h-4" />;
      case 'retro_quiz':
        return <PixelQuizIcon className="w-4 h-4" />;
      case 'pixel_paint':
        return <PixelPaintIcon className="w-4 h-4" />;
      case 'snake_game':
        return <PixelSnakeIcon className="w-4 h-4" />;
      case 'synth_8bit':
        return <PixelSynthIcon className="w-4 h-4" />;
    }
  };

  const navigateRouteShortcut = (path: RoutePath) => navigate(path);

  const handleMobileOpenWindow = (id: HomeWindowId) => {
    openWindow(id);
    window.setTimeout(() => {
      const target = mobileWindowRefs.current[id];
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    }, 60);
  };

  return (
    <main className="min-h-[calc(100dvh-48px)] relative overflow-x-hidden">
      {/* DESKTOP OS EXPERIENCE (lg and up: >= 1024px) */}
      <div className="hidden lg:block relative w-full h-[calc(100dvh-48px)] overflow-hidden">
        <div
          data-desktop-canvas
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedShortcut(null);
            }
          }}
          className="relative w-full h-full overflow-hidden"
        >
          {/* Left Desktop Shortcuts (Clean 2-Column Icon Grid) */}
          <aside
            className="absolute top-5 left-5 z-10 w-[224px] max-h-[calc(100dvh-76px)] overflow-y-auto retro-scroll pr-1 grid grid-cols-2 gap-2.5"
            aria-label="Desktop Shortcuts"
          >
            {shortcuts.map((sc) => {
              const isSelected = selectedShortcut === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  title={`Klik untuk membuka ${sc.label}`}
                  onClick={() => {
                    setSelectedShortcut(sc.id);
                    sc.action();
                  }}
                  className={`group p-2 flex flex-col items-center gap-1.5 text-center border-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-ink)] ${
                    isSelected
                      ? 'bg-[var(--surface-window)]/95 border-[var(--border-ink)]'
                      : 'border-transparent hover:bg-[var(--surface-window)]/75 hover:border-[var(--border-ink)] hover:-translate-y-0.5'
                  }`}
                >
                  <span className="p-2 bg-[var(--surface-window)] border-2 border-[var(--border-ink)] shadow-[2px_2px_0px_var(--border-ink)] group-hover:bg-[var(--accent-sage)] transition-colors">
                    {sc.icon}
                  </span>
                  <span className="font-gui text-[10px] font-bold px-1.5 py-0.5 bg-[var(--surface-window)]/95 text-[var(--text-primary)] border border-[var(--border-ink)] leading-tight whitespace-nowrap">
                    {sc.label}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Open Floating Windows */}
          {windows.map((win) =>
            win.isOpen ? (
              <AppWindow
                key={win.id}
                title={win.title}
                icon={getWindowIcon(win.id)}
                accent={win.accentToken}
                isActive={activeWindowId === win.id}
                isMinimized={win.isMinimized}
                isMaximized={win.isMaximized}
                draggable
                x={win.x}
                y={win.y}
                width={win.width}
                zIndex={win.zIndex}
                onFocus={() => focusWindow(win.id)}
                onMinimize={() => minimizeWindow(win.id)}
                onToggleMaximize={() => toggleMaximizeWindow(win.id)}
                onClose={() => closeWindow(win.id)}
                onMove={(nx, ny) => moveWindow(win.id, nx, ny)}
              >
                {renderWindowBody(win.id, win.isMaximized)}
              </AppWindow>
            ) : null,
          )}

        </div>
      </div>

      {/* TABLET & MOBILE PURPOSE-DESIGNED OS EXPERIENCE (< 1024px) */}
      <div className="lg:hidden max-w-3xl mx-auto px-3 sm:px-4 pt-3 sm:pt-4 pb-24 space-y-5">
        {/* Touch-friendly Workspace App Launcher Grid */}
        <section aria-label="Arcade and Workspace Launcher" className="retro-window p-3">
          <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-[var(--border-ink)]/15">
            <span className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
              ARCADE LAUNCHER
            </span>
            <span className="font-gui text-[10px] text-[var(--text-muted)]">
              Tap to Open
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {(
              [
                {
                  id: 'welcome' as HomeWindowId,
                  label: 'Welcome',
                  icon: <PixelComputerIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('welcome'),
                },
                {
                  id: 'projects' as HomeWindowId,
                  label: 'Projects',
                  icon: <PixelFolderIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('projects'),
                },
                {
                  id: 'quest_activities' as HomeWindowId,
                  label: 'Quest Log',
                  icon: <PixelStarQuestIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('quest_activities'),
                },
                {
                  id: 'pixel_paint' as HomeWindowId,
                  label: 'Pixel Paint',
                  icon: <PixelPaintIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('pixel_paint'),
                },
                {
                  id: 'snake_game' as HomeWindowId,
                  label: 'Snake',
                  icon: <PixelSnakeIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('snake_game'),
                },
                {
                  id: 'retro_quiz' as HomeWindowId,
                  label: 'Quiz',
                  icon: <PixelQuizIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('retro_quiz'),
                },
                {
                  id: 'synth_8bit' as HomeWindowId,
                  label: '8-Bit Synth',
                  icon: <PixelSynthIcon className="w-6 h-6" />,
                  action: () => handleMobileOpenWindow('synth_8bit'),
                },
                {
                  id: null,
                  label: 'About',
                  icon: <PixelUserBadgeIcon className="w-6 h-6" />,
                  action: () => navigateRouteShortcut('/about'),
                },
                {
                  id: null,
                  label: 'All Works',
                  icon: <PixelArchiveIcon className="w-6 h-6" />,
                  action: () => navigateRouteShortcut('/portfolio'),
                },
                {
                  id: null,
                  label: 'Contact',
                  icon: <PixelMailIcon className="w-6 h-6" />,
                  action: () => navigateRouteShortcut('/contact'),
                },
              ] as const
            ).map((item) => {
              const winState = item.id
                ? windows.find((w) => w.id === item.id)
                : undefined;
              const isCurrentlyOpen = Boolean(
                winState && winState.isOpen && !winState.isMinimized,
              );
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className={`min-h-[60px] p-2 flex flex-col items-center justify-center gap-1 text-center border-2 transition-colors ${
                    isCurrentlyOpen
                      ? 'bg-[var(--accent-sage)] text-[#1c221e] border-[var(--border-ink)] font-bold'
                      : 'retro-control-btn'
                  }`}
                >
                  {item.icon}
                  <span className="font-gui text-[10px] font-bold whitespace-nowrap truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Mobile/Tablet Windows */}
        <div className="space-y-5">
          {windows
            .filter((win) => win.isOpen && !win.isMinimized)
            .map((win) => (
              <div
                key={win.id}
                ref={(el) => {
                  mobileWindowRefs.current[win.id] = el;
                }}
                className="scroll-mt-4"
              >
                <AppWindow
                  title={win.title}
                  icon={getWindowIcon(win.id)}
                  accent={win.accentToken}
                  isActive={activeWindowId === win.id}
                  onClose={
                    win.id === 'welcome' ? undefined : () => closeWindow(win.id)
                  }
                  showWindowControls={win.id !== 'welcome'}
                >
                  {renderWindowBody(win.id)}
                </AppWindow>
              </div>
            ))}
        </div>

        <footer className="retro-window p-3.5 text-center space-y-1">
          <p className="font-pixel-display font-bold text-sm">
            Retro Arcade Workspace
          </p>
          <p className="font-gui text-[10px] text-[var(--text-muted)]">
            {OWNER_PROFILE.displayName}
          </p>
        </footer>
      </div>

      <GreetingTypewriterModal />
    </main>
  );
}
