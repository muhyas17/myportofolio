import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface SessionContextValue {
  isUnlocked: boolean;
  visitorName: string;
  hasVisitorName: boolean;
  hasPendingGreeting: boolean;
  isPetVisible: boolean;
  login: (rawName: string) => boolean;
  lockScreen: () => void;
  dismissGreetingPopup: () => void;
  setPetVisible: (visible: boolean) => void;
}

const UNLOCK_KEY = 'rdw-unlocked';
const VISITOR_KEY = 'rdw-visitor-name';

function normalizeVisitorName(raw?: string | null): string {
  return (raw ?? '').replace(/\s+/g, ' ').trim().slice(0, 32);
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({children}: {children: ReactNode}) {
  const [visitorName, setVisitorName] = useState<string>(() => {
    try {
      const saved = normalizeVisitorName(sessionStorage.getItem(VISITOR_KEY));
      if (saved.length >= 2 && saved.toLowerCase() !== 'guest') {
        return saved;
      }
      return '';
    } catch {
      return '';
    }
  });

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      const savedName = normalizeVisitorName(sessionStorage.getItem(VISITOR_KEY));
      return (
        sessionStorage.getItem(UNLOCK_KEY) === 'true' &&
        savedName.length >= 2 &&
        savedName.toLowerCase() !== 'guest'
      );
    } catch {
      return false;
    }
  });

  const [hasPendingGreeting, setHasPendingGreeting] = useState<boolean>(false);
  const [isPetVisible, setIsPetVisible] = useState<boolean>(true);

  const login = useCallback((rawName: string): boolean => {
    const cleaned = normalizeVisitorName(rawName);
    if (cleaned.length < 2) {
      return false;
    }

    setVisitorName(cleaned);
    setIsUnlocked(true);
    setHasPendingGreeting(true);
    try {
      sessionStorage.setItem(UNLOCK_KEY, 'true');
      sessionStorage.setItem(VISITOR_KEY, cleaned);
    } catch {
      // Ignore storage errors
    }
    return true;
  }, []);

  const lockScreen = useCallback(() => {
    setIsUnlocked(false);
    setHasPendingGreeting(false);
    try {
      sessionStorage.removeItem(UNLOCK_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const dismissGreetingPopup = useCallback(() => {
    setHasPendingGreeting(false);
  }, []);

  const setPetVisible = useCallback((visible: boolean) => {
    setIsPetVisible(visible);
  }, []);

  const hasVisitorName = visitorName.trim().length >= 2;

  return (
    <SessionContext.Provider
      value={{
        isUnlocked,
        visitorName,
        hasVisitorName,
        hasPendingGreeting,
        isPetVisible,
        login,
        lockScreen,
        dismissGreetingPopup,
        setPetVisible,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return ctx;
}
