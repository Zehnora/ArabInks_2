import { useCurrency } from '../../context/CurrencyContext.jsx';

export function PriceDisplay({
  amountSar,
  compareAtSar = null,
  size = 'md',
  className = '',
}) {
  const { formatPrice } = useCurrency();

  const sizeClass =
    size === 'xl'
      ? 'text-2xl sm:text-3xl font-semibold'
      : size === 'lg'
        ? 'text-lg font-semibold'
        : size === 'sm'
          ? 'text-sm font-semibold'
          : 'text-base font-semibold';

  return (
    <div className={`inline-flex flex-wrap items-baseline gap-2 tabular-nums ${className}`.trim()}>
      <span className={`${sizeClass} text-ink`}>{formatPrice(amountSar)}</span>
      {compareAtSar && compareAtSar > amountSar ? (
        <span className="text-xs text-ink-muted line-through">
          {formatPrice(compareAtSar)}
        </span>
      ) : null}
    </div>
  );
}
