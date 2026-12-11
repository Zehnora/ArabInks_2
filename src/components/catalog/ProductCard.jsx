import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { CATEGORIES } from '../../data/categories.js';
import { Badge } from '../ui/Badge.jsx';
import { Icon } from '../ui/Icon.jsx';
import { MediaFrame } from '../ui/MediaFrame.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { t, pick } = useLocale();
  const [justAdded, setJustAdded] = useState(false);

  const catObj = CATEGORIES.find((c) => c.slug === product.category_slug);
  const categoryLabel = catObj ? pick(catObj, 'name') : product.category_slug;

  const badgeText =
    product.condition === 'refurbished'
      ? t('product.conditionRefurbished')
      : product.type === 'original'
        ? t('product.typeOriginal')
        : product.type === 'compatible'
          ? t('product.typeCompatible')
          : pick(product, 'deal_badge');

  const badgeTone =
    product.condition === 'refurbished'
      ? 'cool'
      : product.type === 'compatible'
        ? 'rose'
        : 'neutral';

  const handleQuickAdd = () => {
    addItem(product, null, 1, { openDrawer: true });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col justify-between rounded-[8px] border border-hairline bg-surface p-4 transition-colors duration-150 hover:border-hairline-strong">
      <div>
        <a href={`#/product/${product.slug}`} className="block">
          <MediaFrame
            sku={product.sku}
            brand={product.brand}
            categorySlug={product.category_slug}
            categoryLabel={categoryLabel}
            alt={pick(product, 'name')}
          />
        </a>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            {product.brand}
          </span>
          {badgeText ? <Badge tone={badgeTone}>{badgeText}</Badge> : null}
        </div>

        <h3 className="mt-1.5 text-base font-semibold leading-snug text-ink">
          <a
            href={`#/product/${product.slug}`}
            className="hover:underline line-clamp-2"
          >
            {pick(product, 'name')}
          </a>
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-ink-muted line-clamp-1">
          {pick(product, 'short_spec')}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-3.5">
        <PriceDisplay
          amountSar={product.price_sar}
          compareAtSar={product.compare_at_sar}
        />

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`${t('product.addToCart')}: ${pick(product, 'name')}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover transition-colors duration-150 cursor-pointer shrink-0"
        >
          <Icon icon={justAdded ? Check : Plus} size={15} />
          <span>{justAdded ? t('product.addedConfirmation') : t('product.addToCart')}</span>
        </button>
      </div>
    </article>
  );
}
