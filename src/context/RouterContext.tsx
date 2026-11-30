import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {RoutePath} from '../types/portfolio';
import {getBasePath} from '../utils/basePath';

interface RouterContextValue {
  currentPath: RoutePath;
  navigate: (to: RoutePath) => void;
}

const VALID_ROUTES: readonly RoutePath[] = [
  '/',
  '/about',
  '/portfolio',
  '/contact',
];

const BASE_PREFIX = getBasePath().replace(/\/+$/, '');

function normalizePath(pathname: string): RoutePath {
  let relativePath = pathname;
  if (
    BASE_PREFIX &&
    (relativePath === BASE_PREFIX || relativePath.startsWith(`${BASE_PREFIX}/`))
  ) {
    relativePath = relativePath.slice(BASE_PREFIX.length) || '/';
  }
  const clean = relativePath === '/' ? '/' : relativePath.replace(/\/+$/, '');
  if ((VALID_ROUTES as readonly string[]).includes(clean)) {
    return clean as RoutePath;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({children}: {children: ReactNode}) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: RoutePath) => {
      if (to === currentPath) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const fullUrl = BASE_PREFIX
        ? to === '/'
          ? `${BASE_PREFIX}/`
          : `${BASE_PREFIX}${to}`
        : to;
      window.history.pushState({}, '', fullUrl);
      setCurrentPath(to);
      window.scrollTo({top: 0, behavior: 'auto'});
    },
    [currentPath],
  );

  return (
    <RouterContext.Provider value={{currentPath, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
