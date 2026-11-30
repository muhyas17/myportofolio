import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {Minus, Square, X, Copy} from 'lucide-react';
import {motion} from 'motion/react';

export type WindowAccent =
  | 'sage'
  | 'teal'
  | 'yellow'
  | 'pink'
  | 'lavender'
  | 'blue';

const ACCENT_BG: Record<WindowAccent, string> = {
  sage: 'bg-[var(--accent-sage)]',
  teal: 'bg-[var(--accent-teal)]',
  yellow: 'bg-[var(--accent-yellow)]',
  pink: 'bg-[var(--accent-pink)]',
  lavender: 'bg-[var(--accent-lavender)]',
  blue: 'bg-[var(--accent-blue)]',
};

interface AppWindowProps {
  title: string;
  icon?: ReactNode;
  accent?: WindowAccent;
  isActive?: boolean;
  isMinimized?: boolean;
  isMaximized?: boolean;
  draggable?: boolean;
  x?: number;
  y?: number;
  width?: number;
  zIndex?: number;
  onFocus?: () => void;
  onMinimize?: () => void;
  onToggleMaximize?: () => void;
  onClose?: () => void;
  onMove?: (x: number, y: number) => void;
  showWindowControls?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

export function AppWindow({
  title,
  icon,
  accent = 'sage',
  isActive = true,
  isMinimized = false,
  isMaximized = false,
  draggable = false,
  x = 0,
  y = 0,
  width,
  zIndex = 10,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onMove,
  showWindowControls = true,
  className = '',
  bodyClassName = '',
  children,
}: AppWindowProps) {
  const dragOrigin = useRef<{
    startPointerX: number;
    startPointerY: number;
    startWinX: number;
    startWinY: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (isMinimized) {
    return null;
  }

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    onFocus?.();
    if (!draggable || isMaximized || !onMove) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    e.preventDefault();
    setIsDragging(true);
    dragOrigin.current = {
      startPointerX: e.clientX,
      startPointerY: e.clientY,
      startWinX: x,
      startWinY: y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleTitlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current || !onMove) return;
    const dx = e.clientX - dragOrigin.current.startPointerX;
    const dy = e.clientY - dragOrigin.current.startPointerY;
    const canvas = e.currentTarget.closest('[data-desktop-canvas]');
    const desktopWidth = canvas?.clientWidth ?? window.innerWidth;
    const desktopHeight = canvas?.clientHeight ?? window.innerHeight - 48;
    const maxX = Math.max(8, desktopWidth - (width ?? 420) - 8);
    const maxY = Math.max(8, desktopHeight - 48);
    const nextX = Math.max(8, Math.min(maxX, dragOrigin.current.startWinX + dx));
    const nextY = Math.max(8, Math.min(maxY, dragOrigin.current.startWinY + dy));
    onMove(nextX, nextY);
  };

  const handleTitlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return;
    dragOrigin.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const floatingStyle = draggable
    ? isMaximized
      ? {
          position: 'fixed' as const,
          top: 12,
          left: 12,
          right: 12,
          bottom: 60,
          width: 'auto',
          zIndex: 50,
        }
      : {
          position: 'absolute' as const,
          left: x,
          top: y,
          width: width ? `${width}px` : undefined,
          maxWidth: 'calc(100vw - 24px)',
          maxHeight: `calc(100dvh - ${Math.max(64, Math.round(y) + 60)}px)`,
          zIndex,
        }
    : undefined;

  return (
    <motion.section
      initial={{opacity: 0, scale: 0.98, y: 6}}
      animate={{opacity: 1, scale: 1, y: 0}}
      transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
      style={floatingStyle}
      onMouseDown={() => onFocus?.()}
      className={`retro-window flex flex-col overflow-hidden ${
        isMaximized ? 'h-[calc(100dvh-72px)]' : ''
      } ${className}`}
      aria-label={title}
    >
      {/* Classic GUI Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={() => {
          if (draggable && onToggleMaximize) onToggleMaximize();
        }}
        className={`flex items-center justify-between gap-3 px-2.5 py-1.5 border-b-2 border-[var(--border-ink)] select-none ${
          draggable && !isMaximized
            ? isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab'
            : ''
        } ${
          isActive
            ? `${ACCENT_BG[accent]} text-[var(--titlebar-active-text)]`
            : 'bg-[var(--titlebar-inactive)] text-[var(--titlebar-inactive-text)]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {icon && <span className="shrink-0">{icon}</span>}
          <h2 className="font-pixel-display text-[15px] font-bold tracking-tight truncate">
            {title}
          </h2>
        </div>

        {showWindowControls && (
          <div className="flex items-center gap-1 shrink-0">
            {onMinimize && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onMinimize();
                }}
                aria-label={`Minimize ${title}`}
                className="retro-control-btn w-7 h-7 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--border-ink)]"
              >
                <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            )}
            {onToggleMaximize && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMaximize();
                }}
                aria-label={
                  isMaximized ? `Restore ${title}` : `Maximize ${title}`
                }
                className="retro-control-btn w-7 h-7 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--border-ink)]"
              >
                {isMaximized ? (
                  <Copy className="w-3 h-3 stroke-[2.2]" />
                ) : (
                  <Square className="w-3 h-3 stroke-[2.5]" />
                )}
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label={`Close ${title}`}
                className="retro-control-btn w-7 h-7 flex items-center justify-center hover:!bg-[var(--accent-pink)] hover:!text-[#1c221e] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--border-ink)]"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Window Body */}
      <div
        className={`flex-1 overflow-y-auto retro-scroll ${
          isMaximized ? 'p-5 md:p-7 flex flex-col' : 'p-4 md:p-5'
        } ${bodyClassName}`}
      >
        {children}
      </div>
    </motion.section>
  );
}
