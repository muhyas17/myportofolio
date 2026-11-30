/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {MotionConfig} from 'motion/react';
import {DesktopTaskbar} from './components/retro/DesktopTaskbar';
import {FaultyTerminal} from './components/retro/FaultyTerminal';
import {RetroDesktopPet} from './components/retro/RetroDesktopPet';
import {RetroLoginScreen} from './components/retro/RetroLoginScreen';
import {TopNavigationHeader} from './components/retro/TopNavigationHeader';
import {RouterProvider, useRouter} from './context/RouterContext';
import {SessionProvider, useSession} from './context/SessionContext';
import {ThemeProvider, useTheme} from './context/ThemeContext';
import {WindowManagerProvider} from './context/WindowManagerContext';
import {AboutView} from './pages/AboutView';
import {ContactView} from './pages/ContactView';
import {HomeDesktopView} from './pages/HomeDesktopView';
import {PortfolioView} from './pages/PortfolioView';

function WorkspaceShell() {
  const {currentPath} = useRouter();
  const {isUnlocked} = useSession();
  const {theme} = useTheme();

  const terminalTint = theme === 'dark' ? '#A7EF9E' : '#9EC7F5';
  const terminalBrightness = theme === 'dark' ? 0.56 : 0.44;

  return (
    <div className="relative min-h-screen text-[var(--text-primary)]">
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <FaultyTerminal
          tint={terminalTint}
          glyphs="blocks"
          scale={1.5}
          digitSize={1.2}
          timeScale={0.45}
          brightness={terminalBrightness}
          glow={0.45}
          persistence={0.5}
          mouseStrength={0.45}
          mouseGlow={0.55}
          curvature={0.1}
          vignette={0.28}
          clickEffect="glitch"
        />
      </div>

      <div className="relative z-10 min-h-screen">
        {currentPath === '/' && !isUnlocked ? (
          <RetroLoginScreen />
        ) : (
          <>
            {currentPath !== '/' && <TopNavigationHeader />}
            {currentPath === '/' && <HomeDesktopView />}
            {currentPath === '/about' && <AboutView />}
            {currentPath === '/portfolio' && <PortfolioView />}
            {currentPath === '/contact' && <ContactView />}
            <RetroDesktopPet />
            <DesktopTaskbar />
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SessionProvider>
          <RouterProvider>
            <WindowManagerProvider>
              <WorkspaceShell />
            </WindowManagerProvider>
          </RouterProvider>
        </SessionProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
