import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {DesktopWindowState, HomeWindowId} from '../types/portfolio';

interface WindowOpenTrigger {
  id: HomeWindowId;
  seq: number;
}

interface WindowManagerContextValue {
  windows: DesktopWindowState[];
  activeWindowId: HomeWindowId | null;
  lastOpenTrigger: WindowOpenTrigger | null;
  focusWindow: (id: HomeWindowId) => void;
  openWindow: (id: HomeWindowId) => void;
  closeWindow: (id: HomeWindowId) => void;
  minimizeWindow: (id: HomeWindowId) => void;
  toggleMaximizeWindow: (id: HomeWindowId) => void;
  moveWindow: (id: HomeWindowId, x: number, y: number) => void;
  cascadeWindows: () => void;
  showDesktop: () => void;
  resetLayout: () => void;
}

function clampPositionToViewport(x: number, y: number, width: number) {
  if (typeof window === 'undefined') return {x, y};
  const maxX = Math.max(24, window.innerWidth - width - 20);
  const maxY = Math.max(20, window.innerHeight - 240);
  return {
    x: Math.max(256, Math.min(maxX, x)),
    y: Math.max(16, Math.min(maxY, y)),
  };
}

function createInitialWindows(): DesktopWindowState[] {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const safeDesktopW = Math.max(1024, vw);
  const welcomeWidth = safeDesktopW < 1200 ? 540 : 640;
  const welcomeX = Math.max(258, Math.min(340, safeDesktopW - welcomeWidth - 24));

  return [
    {
      id: 'welcome',
      title: 'Halo_Pengunjung.exe — Intro',
      shortLabel: 'Welcome',
      accentToken: 'sage',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 20,
      x: welcomeX,
      y: 36,
      width: welcomeWidth,
      minHeight: 340,
    },
    {
      id: 'projects',
      title: 'Karya_Pilihan.dir — Proyek',
      shortLabel: 'Karya Pilihan',
      accentToken: 'blue',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 19,
      x: 300,
      y: 52,
      width: Math.min(560, safeDesktopW - 290),
      minHeight: 300,
    },
    {
      id: 'quest_activities',
      title: 'Jejak_Belajar.app — Perjalanan',
      shortLabel: 'Jejak Belajar',
      accentToken: 'yellow',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 18,
      x: 280,
      y: 78,
      width: Math.min(560, safeDesktopW - 290),
      minHeight: 280,
    },
    {
      id: 'retro_quiz',
      title: 'Arcade_Quiz.app — Kuis',
      shortLabel: 'Kuis Arcade',
      accentToken: 'lavender',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 17,
      x: 340,
      y: 66,
      width: Math.min(500, safeDesktopW - 290),
      minHeight: 298,
    },
    {
      id: 'pixel_paint',
      title: 'Sprite_Paint.exe — 16x16',
      shortLabel: 'Pixel Paint',
      accentToken: 'pink',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 16,
      x: 380,
      y: 58,
      width: 374,
      minHeight: 340,
    },
    {
      id: 'snake_game',
      title: 'Arcade_Snake.exe — 16-Bit',
      shortLabel: 'Snake 16-Bit',
      accentToken: 'teal',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 15,
      x: 420,
      y: 52,
      width: 364,
      minHeight: 340,
    },
    {
      id: 'synth_8bit',
      title: 'Chiptune_Synth.exe — 8-Bit',
      shortLabel: '8-Bit Synth',
      accentToken: 'sage',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 14,
      x: 460,
      y: 74,
      width: 358,
      minHeight: 340,
    },
  ];
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(
  null,
);

export function WindowManagerProvider({children}: {children: ReactNode}) {
  const [windows, setWindows] = useState<DesktopWindowState[]>(
    createInitialWindows,
  );
  const [activeWindowId, setActiveWindowId] = useState<HomeWindowId | null>(
    'welcome',
  );
  const [lastOpenTrigger, setLastOpenTrigger] =
    useState<WindowOpenTrigger | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window === 'undefined' || window.innerWidth < 1024) return;
      setWindows((prev) =>
        prev.map((w) => {
          const clamped = clampPositionToViewport(w.x, w.y, w.width);
          if (clamped.x === w.x && clamped.y === w.y) return w;
          return {...w, x: clamped.x, y: clamped.y};
        }),
      );
    };
    window.addEventListener('resize', handleResize, {passive: true});
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getNextZ = (list: DesktopWindowState[]) =>
    list.reduce((max, item) => Math.max(max, item.zIndex), 10) + 1;

  const focusWindow = useCallback((id: HomeWindowId) => {
    setActiveWindowId(id);
    setWindows((prev) => {
      const nextZ = getNextZ(prev);
      return prev.map((w) =>
        w.id === id ? {...w, isMinimized: false, isOpen: true, zIndex: nextZ} : w,
      );
    });
  }, []);

  const openWindow = useCallback((id: HomeWindowId) => {
    setActiveWindowId(id);
    setLastOpenTrigger((prev) => ({id, seq: (prev?.seq ?? 0) + 1}));
    setWindows((prev) => {
      const nextZ = getNextZ(prev);
      return prev.map((w) => {
        if (w.id !== id) return w;
        const clamped = clampPositionToViewport(w.x, w.y, w.width);
        return {
          ...w,
          isOpen: true,
          isMinimized: false,
          x: clamped.x,
          y: clamped.y,
          zIndex: nextZ,
        };
      });
    });
  }, []);

  const closeWindow = useCallback((id: HomeWindowId) => {
    setWindows((prev) => {
      const updated = prev.map((w) =>
        w.id === id ? {...w, isOpen: false, isMaximized: false} : w,
      );
      const topOpen = updated
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topOpen ? topOpen.id : null);
      return updated;
    });
  }, []);

  const minimizeWindow = useCallback((id: HomeWindowId) => {
    setWindows((prev) => {
      const updated = prev.map((w) =>
        w.id === id ? {...w, isMinimized: true, isMaximized: false} : w,
      );
      const topOpen = updated
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topOpen ? topOpen.id : null);
      return updated;
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: HomeWindowId) => {
    setActiveWindowId(id);
    setWindows((prev) => {
      const nextZ = getNextZ(prev);
      return prev.map((w) =>
        w.id === id
          ? {
              ...w,
              isOpen: true,
              isMinimized: false,
              isMaximized: !w.isMaximized,
              zIndex: nextZ,
            }
          : w,
      );
    });
  }, []);

  const moveWindow = useCallback((id: HomeWindowId, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? {...w, x, y} : w)),
    );
  }, []);

  const cascadeWindows = useCallback(() => {
    setWindows((prev) => {
      let step = 0;
      let lastId: HomeWindowId | null = null;
      const updated = prev.map((w) => {
        if (!w.isOpen) return w;
        const rawX = 264 + step * 34;
        const rawY = 24 + step * 34;
        const clamped = clampPositionToViewport(rawX, rawY, w.width);
        const zIndex = 15 + step;
        step += 1;
        lastId = w.id;
        return {
          ...w,
          isMinimized: false,
          isMaximized: false,
          x: clamped.x,
          y: clamped.y,
          zIndex,
        };
      });
      setActiveWindowId(lastId);
      return updated;
    });
  }, []);

  const showDesktop = useCallback(() => {
    setWindows((prev) =>
      prev.map((w) =>
        w.isOpen ? {...w, isMinimized: true, isMaximized: false} : w,
      ),
    );
    setActiveWindowId(null);
  }, []);

  const resetLayout = useCallback(() => {
    setWindows(createInitialWindows());
    setActiveWindowId('welcome');
  }, []);

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        activeWindowId,
        lastOpenTrigger,
        focusWindow,
        openWindow,
        closeWindow,
        minimizeWindow,
        toggleMaximizeWindow,
        moveWindow,
        cascadeWindows,
        showDesktop,
        resetLayout,
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager(): WindowManagerContextValue {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error('useWindowManager must be used inside WindowManagerProvider');
  }
  return ctx;
}
