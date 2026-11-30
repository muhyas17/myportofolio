import {useRouter} from '../../context/RouterContext';
import {useTheme} from '../../context/ThemeContext';
import type {RoutePath} from '../../types/portfolio';
import {withBase} from '../../utils/basePath';
import {GooeyNav} from './GooeyNav';

const ROUTES: {path: RoutePath; label: string}[] = [
  {path: '/', label: 'Home'},
  {path: '/about', label: 'About'},
  {path: '/portfolio', label: 'Portfolio'},
  {path: '/contact', label: 'Contact'},
];

const GOOEY_ITEMS = ROUTES.map((route) => ({label: route.label}));

export function TopNavigationHeader() {
  const {currentPath, navigate} = useRouter();
  const {theme} = useTheme();

  const activeIndex = Math.max(
    0,
    ROUTES.findIndex((route) => route.path === currentPath),
  );

  return (
    <header className="relative z-20 w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 pt-3 sm:pt-4 pb-2">
      <div className="retro-window px-2.5 sm:px-3 md:px-4 py-2 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-2 md:gap-6">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="order-1 inline-flex items-center gap-2 font-pixel-display text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-ink)]"
        >
          <img
            src={withBase('assets/aistudio/Retro_Pixel__my__Orbit_Logo_9c7f17e8.png')}
            alt=""
            aria-hidden="true"
            className="w-7 h-7 object-contain shrink-0 [image-rendering:pixelated]"
          />
          <span>Retro Arcade</span>
        </button>

        {/* Zone 2: 4 Primary Route Links with Gooey Toggle Animation */}
        <div className="order-3 md:order-2 w-full md:w-auto min-w-0 flex justify-center border-t border-[var(--border-ink)]/15 pt-1.5 md:border-t-0 md:pt-0">
          <GooeyNav
            items={GOOEY_ITEMS}
            activeIndex={activeIndex}
            onChange={(index) => {
              const target = ROUTES[index];
              if (target) navigate(target.path);
            }}
            theme={theme}
            color={theme === 'dark' ? '#5fd3c2' : '#62cbbd'}
            activeTextColor="#141826"
            colors={
              theme === 'dark'
                ? ['#5fd3c2', '#f4c95d', '#ef798a']
                : ['#62cbbd', '#f2c44d', '#e57a8a']
            }
            size="sm"
            frame={false}
            animationTime={550}
            particleCount={14}
            spread={52}
            timeVariance={260}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect={true}
            className="font-gui"
          />
        </div>

        {/* Zone 3: Single Primary Action */}
        <div className="order-2 md:order-3 flex items-center shrink-0">
          <button
            type="button"
            onClick={() =>
              navigate(currentPath === '/contact' ? '/portfolio' : '/contact')
            }
            className="retro-pixel-btn bg-[var(--accent-sage)] text-[#141826] px-2.5 sm:px-3.5 py-1 sm:py-1.5 min-h-[32px] sm:min-h-[36px] font-gui text-[11px] font-bold whitespace-nowrap shrink-0"
          >
            {currentPath === '/contact' ? 'Projects' : 'Contact'}
          </button>
        </div>
      </div>
    </header>
  );
}
