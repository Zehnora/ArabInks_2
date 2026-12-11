import { useState } from 'react';
import {
  Droplet,
  FileText,
  Laptop,
  Printer,
  RotateCcw,
  ScanLine,
} from 'lucide-react';
import { getMediaForSku } from '../../data/mediaConfig.js';
import { useLocale } from '../../context/LocaleContext.jsx';
import { Icon } from './Icon.jsx';

const CATEGORY_ICON_MAP = {
  printers: Printer,
  'ink-toner': Droplet,
  computing: Laptop,
  scanners: ScanLine,
  refurbished: RotateCcw,
  stationery: FileText,
};

const CATEGORY_CODE_MAP = {
  printers: 'PRT-SYS',
  'ink-toner': 'SUP-INK',
  computing: 'CMP-ENT',
  scanners: 'SCN-ADF',
  refurbished: 'RFB-LAB',
  stationery: 'STN-ARC',
};

export function MediaFrame({
  sku,
  brand,
  categorySlug,
  categoryLabel,
  alt,
  imageUrl,
  aspectClass = 'aspect-[4/3]',
  compact = false,
  className = '',
}) {
  const { locale } = useLocale();
  const [imgFailed, setImgFailed] = useState(false);

  const registry = getMediaForSku(sku);
  const resolvedSrc = imageUrl !== undefined ? imageUrl : registry.primaryImage;
  const showImage = Boolean(resolvedSrc) && !imgFailed;

  const CategoryIcon = CATEGORY_ICON_MAP[categorySlug] || Printer;
  const codeLabel = CATEGORY_CODE_MAP[categorySlug] || 'HW-SPEC';

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden rounded-[6px] border border-hairline bg-surface-subtle ${aspectClass} ${className}`.trim()}
      >
        <img
          src={resolvedSrc}
          alt={alt || sku}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute bottom-2 start-2 rounded-[4px] border border-hairline bg-surface/90 px-2 py-0.5 text-[11px] font-medium text-ink tabular-nums">
          {sku}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[6px] border border-hairline bg-surface-subtle ${
        compact ? 'p-2.5' : 'p-4'
      } ${aspectClass} ${className}`.trim()}
      aria-label={alt || `${brand} ${sku}`}
    >
      {/* Top architectural registration bar */}
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-2 text-[11px] text-ink-muted">
        <span className="font-semibold uppercase tracking-wider text-ink truncate">
          {brand}
        </span>
        {!compact && (
          <span className="tabular-nums uppercase tracking-widest opacity-80">
            {codeLabel}
          </span>
        )}
      </div>

      {/* Center crisp geometric hardware plate */}
      <div className="my-auto flex flex-col items-center justify-center gap-2 py-2">
        <div
          className={`flex items-center justify-center rounded-[6px] border border-hairline bg-surface ${
            compact ? 'h-9 w-9' : 'h-14 w-14'
          }`}
        >
          <Icon
            icon={CategoryIcon}
            size={compact ? 18 : 26}
            className="text-ink-muted"
          />
        </div>
        {!compact && categoryLabel && (
          <span className="text-xs font-medium text-ink-muted text-center line-clamp-1">
            {categoryLabel}
          </span>
        )}
      </div>

      {/* Footer SKU spec line */}
      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2 text-[11px] text-ink-muted">
        <span className="tabular-nums font-medium text-ink">{sku}</span>
        {!compact && (
          <span className="uppercase tracking-wider">
            {locale === 'ar' ? 'مواصفة فنية' : 'SPEC'}
          </span>
        )}
      </div>
    </div>
  );
}
