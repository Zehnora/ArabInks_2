const TONES = {
  neutral: 'bg-surface-subtle text-ink-muted border-hairline',
  cool: 'bg-status-ok-bg text-status-ok-ink border-hairline',
  rose: 'bg-status-warn-bg text-status-warn-ink border-hairline',
  contrast: 'bg-contrast text-contrast-ink border-transparent',
};

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-xs font-medium tracking-wide ${
        TONES[tone] || TONES.neutral
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
