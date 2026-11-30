interface PixelHudMeterProps {
  value: number; // 1 to 5
  max?: number;
  tone?: 'sage' | 'teal' | 'yellow' | 'pink' | 'lavender';
  label?: string;
}

const TONE_MAP: Record<NonNullable<PixelHudMeterProps['tone']>, string> = {
  sage: 'bg-[var(--accent-sage)]',
  teal: 'bg-[var(--accent-teal)]',
  yellow: 'bg-[var(--accent-yellow)]',
  pink: 'bg-[var(--accent-pink)]',
  lavender: 'bg-[var(--accent-lavender)]',
};

export function PixelHudMeter({
  value,
  max = 5,
  tone = 'sage',
  label,
}: PixelHudMeterProps) {
  const clamped = Math.max(0, Math.min(max, value));
  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center gap-1 p-1 retro-bevel-sunken"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label || `Progress ${clamped} dari ${max}`}
      >
        {Array.from({length: max}).map((_, index) => {
          const filled = index < clamped;
          return (
            <span
              key={index}
              className={`block w-3.5 h-3 border border-[var(--border-ink)] ${
                filled ? TONE_MAP[tone] : 'bg-transparent opacity-30'
              }`}
            />
          );
        })}
      </div>
      {label && (
        <span className="font-pixel-hud text-[10px] text-[var(--text-muted)] tabular-nums whitespace-nowrap">
          {label}
        </span>
      )}
    </div>
  );
}
