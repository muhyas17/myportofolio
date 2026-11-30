import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type {RoutePath} from '../types/portfolio';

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

function normalizePath(pathname: string): RoutePath {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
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
      window.history.pushState({}, '', to);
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
