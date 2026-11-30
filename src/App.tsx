/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {MotionConfig} from 'motion/react';
import {DesktopTaskbar} from './components/retro/DesktopTaskbar';
import {FaultyTerminal} from './components/retro/FaultyTerminal';
import {RetroDesktopPet} from './components/retro/RetroDesktopPet';
import {RetroLoginScreen} from './components/retro/RetroLoginScreen';
import {Shuffle} from './components/retro/Shuffle';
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

  const isLocked = currentPath === '/' && !isUnlocked;
  const isDesktopHome = currentPath === '/' && isUnlocked;
  const terminalTint = theme === 'dark' ? '#A7EF9E' : '#9EC7F5';
  const terminalBrightness = theme === 'dark' ? 0.56 : 0.44;
  const shuffleColor = theme === 'dark' ? '#DCFFD6' : '#FFFDF5';
  const shuffleAccent = theme === 'dark' ? '#5FD3C2' : '#F4C95D';
  const shuffleShadow =
    theme === 'dark'
      ? '4px 4px 0 rgba(7, 9, 17, 0.92), 0 0 18px rgba(167, 239, 158, 0.28)'
      : '4px 4px 0 rgba(20, 24, 38, 0.82), -1px -1px 0 rgba(20, 24, 38, 0.42), 0 8px 20px rgba(14, 17, 30, 0.28)';

  // Keep PORTOFOLIO symmetrically centered on the full viewport while leaving ~240px clear on desktop Home for the left shortcut column
  const responsiveFontSize = isDesktopHome
    ? 'clamp(1.65rem, min(8.3vw, calc((100vw - 480px) / 10.4)), 6rem)'
    : 'clamp(1.65rem, 8.3vw, 5.5rem)';

  return (
    <div className="relative min-h-screen text-[var(--text-primary)]">
      <div
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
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

        {!isLocked && (
          <div
            className={`absolute inset-0 flex items-center justify-center px-3 sm:px-6 pb-12 transition-opacity duration-500 ${
              currentPath === '/'
                ? 'opacity-[0.74] dark:opacity-[0.76]'
                : 'opacity-[0.64] dark:opacity-[0.68]'
            }`}
          >
            <Shuffle
              tag="div"
              text="PORTOFOLIO"
              effect="slide"
              shuffleDirection="down"
              duration={0.58}
              animationMode="sequence"
              shuffleTimes={2}
              stagger={0.045}
              maxDelay={0.32}
              loop
              loopDelay={7.5}
              color={shuffleColor}
              accentColor={shuffleAccent}
              triggerKey={`${currentPath}-${theme}-${isUnlocked}`}
              style={{
                fontSize: responsiveFontSize,
                textShadow: shuffleShadow,
              }}
            />
          </div>
        )}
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
