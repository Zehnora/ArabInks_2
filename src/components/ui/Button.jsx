const VARIANT_CLASSES = {
  primary:
    'bg-accent text-accent-ink hover:bg-accent-hover border border-transparent font-semibold',
  secondary:
    'bg-surface text-ink border border-hairline-strong hover:bg-surface-subtle font-medium',
  contrast:
    'bg-contrast text-contrast-ink border border-transparent hover:opacity-90 font-semibold',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-surface-subtle font-medium',
  subtle:
    'bg-rose-soft text-ink border border-hairline hover:bg-rose-tint font-medium',
};

const SIZE_CLASSES = {
  sm: 'min-h-[44px] px-3.5 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  disabled = false,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-[6px] transition-colors duration-150 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap select-none';
  const classes = `${base} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
