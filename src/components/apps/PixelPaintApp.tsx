import {useCallback, useEffect, useState} from 'react';
import {
  Download,
  Eraser,
  Grid,
  PaintBucket,
  Pencil,
  Pipette,
  Trash2,
  Undo2,
} from 'lucide-react';

const GRID_SIZE = 16;
const BASE_BG = '#F4F1DE';
const MAX_HISTORY = 25;

const PALETTE: {name: string; hex: string}[] = [
  {name: 'Midnight', hex: '#1A1E2E'},
  {name: 'Cream', hex: '#F4F1DE'},
  {name: 'Mint', hex: '#5FD3C2'},
  {name: 'Cyan', hex: '#4AB8D4'},
  {name: 'Coin Gold', hex: '#F4C95D'},
  {name: 'Coral', hex: '#EF798A'},
  {name: 'Violet', hex: '#A992E2'},
  {name: 'Cobalt', hex: '#6AA2E0'},
];

function createStarterPixels(): string[] {
  const grid = Array(GRID_SIZE * GRID_SIZE).fill(BASE_BG);
  const setPixel = (x: number, y: number, color: string) => {
    grid[y * GRID_SIZE + x] = color;
  };
  for (let x = 5; x <= 10; x++) {
    setPixel(x, 11, '#EF798A');
    setPixel(x, 12, '#EF798A');
  }
  for (let x = 6; x <= 9; x++) {
    setPixel(x, 13, '#1A1E2E');
  }
  for (let y = 7; y <= 10; y++) setPixel(7, y, '#1A1E2E');
  for (let y = 7; y <= 10; y++) setPixel(8, y, '#4AB8D4');
  setPixel(5, 7, '#5FD3C2');
  setPixel(6, 7, '#5FD3C2');
  setPixel(6, 8, '#5FD3C2');
  setPixel(9, 6, '#5FD3C2');
  setPixel(10, 6, '#5FD3C2');
  setPixel(9, 7, '#5FD3C2');
  return grid;
}

type PaintTool = 'pencil' | 'fill' | 'eraser' | 'eyedropper';

export function PixelPaintApp({
  isWindowActive = true,
  isMaximized = false,
}: {
  isWindowActive?: boolean;
  isMaximized?: boolean;
}) {
  const [pixels, setPixels] = useState<string[]>(createStarterPixels);
  const [history, setHistory] = useState<string[][]>([]);
  const [activeColor, setActiveColor] = useState<string>('#1A1E2E');
  const [tool, setTool] = useState<PaintTool>('pencil');
  const [showGrid, setShowGrid] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const stopDrawing = () => setIsDrawing(false);
    window.addEventListener('pointerup', stopDrawing);
    return () => window.removeEventListener('pointerup', stopDrawing);
  }, []);

  const pushHistorySnapshot = (snapshot: string[]) => {
    setHistory((prev) => [...prev.slice(-(MAX_HISTORY - 1)), [...snapshot]]);
  };

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const previousPixels = prev[prev.length - 1];
      setPixels(previousPixels);
      return prev.slice(0, -1);
    });
  }, []);

  useEffect(() => {
    if (!isWindowActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isWindowActive, handleUndo]);

  const floodFill = (startIdx: number, targetColor: string, fillColor: string) => {
    if (targetColor === fillColor) return;
    pushHistorySnapshot(pixels);
    setPixels((prev) => {
      const next = [...prev];
      const stack = [startIdx];
      const visited = new Set<number>();
      while (stack.length > 0) {
        const idx = stack.pop()!;
        if (visited.has(idx) || next[idx] !== targetColor) continue;
        visited.add(idx);
        next[idx] = fillColor;
        const x = idx % GRID_SIZE;
        const y = Math.floor(idx / GRID_SIZE);
        if (x > 0) stack.push(idx - 1);
        if (x < GRID_SIZE - 1) stack.push(idx + 1);
        if (y > 0) stack.push(idx - GRID_SIZE);
        if (y < GRID_SIZE - 1) stack.push(idx + GRID_SIZE);
      }
      return next;
    });
  };

  const applyToolAt = (idx: number, isClickStart: boolean) => {
    if (tool === 'eyedropper') {
      if (isClickStart) {
        setActiveColor(pixels[idx]);
        setTool('pencil');
      }
      return;
    }
    if (tool === 'fill') {
      if (isClickStart) {
        floodFill(idx, pixels[idx], activeColor);
      }
      return;
    }
    const nextColor = tool === 'eraser' ? BASE_BG : activeColor;
    if (isClickStart && pixels[idx] !== nextColor) {
      pushHistorySnapshot(pixels);
    }
    setPixels((prev) => {
      if (prev[idx] === nextColor) return prev;
      const next = [...prev];
      next[idx] = nextColor;
      return next;
    });
  };

  const handleClear = () => {
    pushHistorySnapshot(pixels);
    setPixels(Array(GRID_SIZE * GRID_SIZE).fill(BASE_BG));
  };

  const handleExportPng = () => {
    const scale = 16;
    const canvas = document.createElement('canvas');
    canvas.width = GRID_SIZE * scale;
    canvas.height = GRID_SIZE * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    pixels.forEach((color, idx) => {
      const x = (idx % GRID_SIZE) * scale;
      const y = Math.floor(idx / GRID_SIZE) * scale;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, scale, scale);
    });

    const link = document.createElement('a');
    link.download = 'retro-pixel-art.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const activeColorMeta =
    PALETTE.find((swatch) => swatch.hex === activeColor) ?? {
      name: 'Custom',
      hex: activeColor,
    };

  const toolItems: {
    id: PaintTool;
    label: string;
    icon: typeof Pencil;
    ariaLabel: string;
  }[] = [
    {id: 'pencil', label: 'Pencil', icon: Pencil, ariaLabel: 'Pencil tool'},
    {id: 'fill', label: 'Fill', icon: PaintBucket, ariaLabel: 'Bucket fill tool'},
    {id: 'eyedropper', label: 'Pipet', icon: Pipette, ariaLabel: 'Eyedropper tool'},
    {id: 'eraser', label: 'Eraser', icon: Eraser, ariaLabel: 'Eraser tool'},
  ];

  const canvasGrid = (
    <div
      className="grid w-full h-full border border-[var(--border-ink)] touch-none"
      style={{gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`}}
      role="grid"
      aria-label="Kanvas gambar pixel 16 kali 16"
      onPointerMove={(e) => {
        if (!isDrawing) return;
        const target = document.elementFromPoint(e.clientX, e.clientY);
        const cell = target?.closest<HTMLElement>('[data-pixel-idx]');
        if (!cell) return;
        const idx = Number(cell.dataset.pixelIdx);
        if (Number.isInteger(idx) && idx >= 0 && idx < GRID_SIZE * GRID_SIZE) {
          applyToolAt(idx, false);
        }
      }}
    >
      {pixels.map((color, idx) => (
        <button
          key={idx}
          type="button"
          data-pixel-idx={idx}
          onPointerDown={(e) => {
            e.preventDefault();
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture(e.pointerId);
            }
            setIsDrawing(true);
            applyToolAt(idx, true);
          }}
          aria-label={`Sel pixel ${idx + 1}`}
          style={{backgroundColor: color}}
          className={`w-full h-full block p-0 focus-visible:outline-1 focus-visible:outline-[var(--border-ink)] ${
            showGrid ? 'border-[0.5px] border-[#343B37]/15' : ''
          }`}
        />
      ))}
    </div>
  );

  if (isMaximized) {
    return (
      <div
        className="flex-1 flex flex-col lg:grid lg:grid-cols-[220px_1fr_240px] gap-4 md:gap-5 select-none min-h-full max-w-7xl w-full mx-auto"
        data-no-pet-chase
      >
        {/* Left Tool & File Dock */}
        <aside className="retro-bevel-sunken p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="font-pixel-hud text-[9px] text-[var(--text-muted)] pb-1 border-b border-[var(--border-ink)]/20">
              TOOLS
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {toolItems.map((item) => {
                const Icon = item.icon;
                const active = tool === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTool(item.id)}
                    aria-label={item.ariaLabel}
                    className={`min-h-[40px] px-3 py-2 border-2 font-gui text-xs font-bold flex items-center gap-2.5 ${
                      active
                        ? 'bg-[var(--accent-yellow)] text-[#141826] border-[var(--border-ink)]'
                        : 'retro-control-btn'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setShowGrid((prev) => !prev)}
                aria-label="Toggle pixel grid"
                className={`col-span-2 lg:col-span-1 min-h-[40px] px-3 py-2 border-2 font-gui text-xs font-bold flex items-center gap-2.5 ${
                  showGrid
                    ? 'bg-[var(--accent-sage)] text-[#141826] border-[var(--border-ink)]'
                    : 'retro-control-btn'
                }`}
              >
                <Grid className="w-4 h-4 shrink-0" />
                <span>{showGrid ? 'Grid: On' : 'Grid: Off'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[var(--border-ink)]/20">
            <div className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
              ACTIONS
            </div>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0}
                aria-label="Undo last stroke"
                className="retro-control-btn min-h-[38px] px-3 py-1.5 font-gui text-xs font-semibold flex items-center justify-center lg:justify-start gap-2 disabled:opacity-45"
              >
                <Undo2 className="w-3.5 h-3.5 shrink-0" />
                <span>Undo</span>
              </button>
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear canvas"
                className="retro-control-btn min-h-[38px] px-3 py-1.5 font-gui text-xs font-semibold flex items-center justify-center lg:justify-start gap-2"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" />
                <span>Clear</span>
              </button>
              <button
                type="button"
                onClick={handleExportPng}
                aria-label="Download PNG"
                className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#141826] min-h-[38px] px-3 py-1.5 font-gui text-xs font-bold flex items-center justify-center lg:justify-start gap-2"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Export PNG</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Center Studio Canvas Stage */}
        <div
          className="retro-bevel-sunken bg-[var(--surface-panel)]/55 p-4 sm:p-6 flex items-center justify-center min-h-[340px]"
          onPointerLeave={() => setIsDrawing(false)}
        >
          <div className="retro-window p-2 w-full max-w-[min(58dvh,480px)] aspect-square">
            {canvasGrid}
          </div>
        </div>

        {/* Right Palette & Active Color Inspector */}
        <aside className="retro-bevel-sunken p-4 space-y-4">
          <div className="space-y-2">
            <div className="font-pixel-hud text-[9px] text-[var(--text-muted)] pb-1 border-b border-[var(--border-ink)]/20">
              ACTIVE INK
            </div>
            <div className="flex items-center gap-3 p-2.5 border-2 border-[var(--border-ink)] bg-[var(--surface-panel)]">
              <span
                className="w-10 h-10 shrink-0 border-2 border-[var(--border-ink)]"
                style={{
                  backgroundColor: tool === 'eraser' ? BASE_BG : activeColor,
                }}
              />
              <div className="min-w-0">
                <div className="font-pixel-display text-sm font-bold truncate">
                  {tool === 'eraser' ? 'Eraser' : activeColorMeta.name}
                </div>
                <div className="font-body text-[11px] text-[var(--text-muted)]">
                  {tool === 'eraser' ? BASE_BG : activeColor}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
              PALETTE (16-BIT)
            </div>
            <div className="grid grid-cols-4 lg:grid-cols-2 gap-2">
              {PALETTE.map((swatch) => {
                const selected = activeColor === swatch.hex && tool !== 'eraser';
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    aria-label={`Select ${swatch.name} color`}
                    onClick={() => {
                      setActiveColor(swatch.hex);
                      if (tool === 'eraser' || tool === 'eyedropper') setTool('pencil');
                    }}
                    className={`p-1.5 border-2 flex items-center gap-2 text-left transition-transform ${
                      selected
                        ? 'bg-[var(--surface-panel)] border-[var(--border-ink)] ring-2 ring-[var(--border-ink)]'
                        : 'border-[var(--border-ink)]/50 hover:border-[var(--border-ink)]'
                    }`}
                  >
                    <span
                      className="w-5 h-5 shrink-0 border border-[var(--border-ink)]"
                      style={{backgroundColor: swatch.hex}}
                    />
                    <span className="hidden lg:inline font-gui text-[10px] truncate">
                      {swatch.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    );
  }

  return (
    <div className="space-y-3 select-none" data-no-pet-chase>
      {/* Compact Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex items-center gap-1">
          {toolItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTool(item.id)}
                aria-label={item.ariaLabel}
                title={item.label}
                className={`w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center border-2 ${
                  tool === item.id
                    ? 'bg-[var(--accent-yellow)] text-[#252B27] border-[var(--border-ink)]'
                    : 'retro-control-btn'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-label="Toggle pixel grid"
            title="Toggle Grid"
            className={`w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center border-2 ${
              showGrid
                ? 'bg-[var(--surface-panel)] border-[var(--border-ink)]'
                : 'retro-control-btn opacity-75'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo last stroke"
            title="Undo (Ctrl+Z)"
            className="retro-control-btn h-9 sm:h-8 px-2 font-gui text-[11px] font-semibold inline-flex items-center gap-1 disabled:opacity-45"
          >
            <Undo2 className="w-3 h-3" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear canvas"
            title="Clear Canvas"
            className="retro-control-btn h-9 sm:h-8 px-2 font-gui text-[11px] font-semibold inline-flex items-center gap-1"
          >
            <Trash2 className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            aria-label="Download PNG"
            title="Export PNG"
            className="retro-control-btn h-9 sm:h-8 px-2 font-gui text-[11px] font-semibold inline-flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            <span>PNG</span>
          </button>
        </div>
      </div>

      {/* 16x16 Pixel Canvas */}
      <div
        className="retro-bevel-sunken p-1.5 mx-auto w-full max-w-[244px] aspect-square"
        onPointerLeave={() => setIsDrawing(false)}
      >
        {canvasGrid}
      </div>

      {/* Retro Palette */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="font-pixel-hud text-[9px] text-[var(--text-muted)] shrink-0">
          PALETTE
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {PALETTE.map((swatch) => {
            const selected = activeColor === swatch.hex && tool !== 'eraser';
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={`Select ${swatch.name} color`}
                onClick={() => {
                  setActiveColor(swatch.hex);
                  if (tool === 'eraser' || tool === 'eyedropper') setTool('pencil');
                }}
                style={{backgroundColor: swatch.hex}}
                className={`w-6 h-6 border-2 transition-transform ${
                  selected
                    ? 'border-[var(--border-ink)] scale-110 ring-2 ring-[var(--border-ink)]'
                    : 'border-[var(--border-ink)]/70'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
