import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {
  getCompatibleSupplies,
  getProductBySlug,
} from '../api/productService.js';
import { ProductCard } from '../components/catalog/ProductCard.jsx';
import { SpecTable } from '../components/catalog/SpecTable.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Icon } from '../components/ui/Icon.jsx';
import { MediaFrame } from '../components/ui/MediaFrame.jsx';
import { PriceDisplay } from '../components/ui/PriceDisplay.jsx';
import { computeBulkDiscount, useCart } from '../context/CartContext.jsx';
import { useLocale } from '../context/LocaleContext.jsx';
import { CATEGORIES } from '../data/categories.js';
import { buildHashUrl, navigateTo } from '../utils/router.js';

export function ProductDetailPage({ slug }) {
  const { t, pick } = useLocale();
  const { addItem } = useCart();

  const [detailState, setDetailState] = useState({
    loadedSlug: '',
    product: null,
    compatible: [],
  });

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const loading = detailState.loadedSlug !== slug;
  const product = detailState.product;
  const compatible = detailState.compatible;

  useEffect(() => {
    let cancelled = false;
    Promise.all([getProductBySlug(slug), getCompatibleSupplies(slug)]).then(
      ([prod, rel]) => {
        if (!cancelled) {
          setDetailState({
            loadedSlug: slug,
            product: prod,
            compatible: rel?.results || [],
          });
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 rounded-[8px] border border-hairline bg-surface-subtle animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-ink">
          {t('product.notFoundTitle')}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">{t('product.notFoundCopy')}</p>
        <Button
          variant="primary"
          className="mt-6"
          onClick={() => navigateTo('/catalog')}
        >
          {t('product.backToCatalog')}
        </Button>
      </div>
    );
  }

  const categoryObj = CATEGORIES.find((c) => c.slug === product.category_slug);
  const categoryName = categoryObj ? pick(categoryObj, 'name') : product.category_slug;

  const activeVariant =
    product.variants?.[selectedVariantIdx] || product.variants?.[0] || null;
  const activeSku = activeVariant?.sku || product.sku;
  const activeUnitPrice = activeVariant?.price_sar ?? product.price_sar;

  const activeDiscountPct = computeBulkDiscount(product.bulk_tiers, qty);
  const discountedUnitSar = Number(
    (activeUnitPrice * (1 - activeDiscountPct / 100)).toFixed(2)
  );

  const galleryImages = product.media?.gallery || [];
  const activeImageSrc =
    galleryImages[activeGalleryIdx] ?? product.media?.primaryImage ?? '';

  const handleAddToCart = () => {
    addItem(product, activeVariant, qty, { openDrawer: true });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 pb-28 md:pb-20">
      {/* Breadcrumb */}
      <nav aria-label={t('a11y.breadcrumb')} className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
          <li>
            <a href="#/" className="hover:text-ink hover:underline">
              {t('brand.name')}
            </a>
          </li>
          <li>
            <Icon icon={ChevronRight} size={13} directional />
          </li>
          <li>
            <a
              href={buildHashUrl('/catalog', { category: product.category_slug })}
              className="hover:text-ink hover:underline"
            >
              {categoryName}
            </a>
          </li>
          <li>
            <Icon icon={ChevronRight} size={13} directional />
          </li>
          <li aria-current="page" className="font-medium text-ink truncate max-w-[240px]">
            {pick(product, 'name')}
          </li>
        </ol>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Media Viewer */}
        <div className="lg:col-span-6 space-y-3">
          <MediaFrame
            sku={activeSku}
            brand={product.brand}
            categorySlug={product.category_slug}
            categoryLabel={categoryName}
            imageUrl={activeImageSrc}
            alt={pick(product, 'name')}
          />

          {galleryImages.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`overflow-hidden rounded-[6px] border cursor-pointer ${
                    activeGalleryIdx === idx
                      ? 'border-ink'
                      : 'border-hairline opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${pick(product, 'name')} ${idx + 1}`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Configuration & Purchase Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3 border-b border-hairline pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {product.brand}
              </span>
              <span className="text-ink-muted">•</span>
              <span className="text-xs font-medium text-ink-muted tabular-nums">
                {t('product.skuPrefix')}: {activeSku}
              </span>
              {product.condition === 'refurbished' ? (
                <Badge tone="cool">{t('product.conditionRefurbished')}</Badge>
              ) : null}
            </div>

            <h1 className="text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              {pick(product, 'name')}
            </h1>

            <p className="text-sm leading-relaxed text-ink-muted">
              {pick(product, 'description')}
            </p>
          </div>

          <div className="space-y-2">
            <PriceDisplay
              amountSar={discountedUnitSar}
              compareAtSar={
                activeDiscountPct > 0 ? activeUnitPrice : product.compare_at_sar
              }
              size="xl"
            />
            {activeDiscountPct > 0 ? (
              <div>
                <Badge tone="cool">
                  {t('cart.bulkApplied', { pct: activeDiscountPct })}
                </Badge>
              </div>
            ) : null}
          </div>

          {/* Stock Status Indicator (Icon + Text, never color alone) */}
          <div className="inline-flex items-center gap-2 rounded-[6px] border border-hairline bg-status-ok-bg px-3 py-2 text-xs font-medium text-status-ok-ink">
            <Icon icon={CheckCircle2} size={15} />
            <span>
              {product.stock_status === 'low_stock'
                ? t('product.lowStock')
                : t('product.inStock')}
            </span>
          </div>

          {/* Variants Selector */}
          {product.variants && product.variants.length > 0 ? (
            <fieldset className="space-y-2.5">
              <legend className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t('product.variantLabel')}
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`flex min-h-[48px] flex-col items-start justify-center rounded-[6px] border px-3.5 py-2 text-start transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'border-ink bg-rose-soft font-semibold'
                          : 'border-hairline bg-surface hover:bg-surface-subtle'
                      }`}
                    >
                      <span className="text-sm text-ink">{pick(variant, 'label')}</span>
                      <span className="mt-0.5 text-xs text-ink-muted tabular-nums">
                        {variant.sku}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {/* Quantity + Add to Cart */}
          <div className="flex flex-wrap items-end gap-3 pt-2">
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t('product.quantityLabel')}
              </span>
              <div className="inline-flex items-center rounded-[6px] border border-hairline-strong bg-surface">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label={t('a11y.decreaseQty')}
                  className="inline-flex h-12 w-11 items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                >
                  <Icon icon={Minus} size={16} />
                </button>
                <span className="min-w-[40px] text-center text-sm font-semibold text-ink tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label={t('a11y.increaseQty')}
                  className="inline-flex h-12 w-11 items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                >
                  <Icon icon={Plus} size={16} />
                </button>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCart}
              className="flex-1 min-w-[200px]"
            >
              <Icon icon={justAdded ? Check : ShoppingBag} size={18} />
              <span>
                {justAdded
                  ? t('product.addedConfirmation')
                  : t('product.addToCart')}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Technical Specs + B2B Bulk Tier Pricing */}
      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-semibold text-ink">
            {t('product.specsTitle')}
          </h2>
          <SpecTable specs={product.specs} caption={t('product.specsTitle')} />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xl font-semibold text-ink">
            {t('product.bulkTitle')}
          </h2>
          <div className="overflow-hidden rounded-[8px] border border-hairline bg-surface">
            <table className="w-full border-collapse text-start text-sm">
              <caption className="visually-hidden">{t('product.bulkTitle')}</caption>
              <thead>
                <tr className="border-b border-hairline bg-surface-subtle text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="px-4 py-3 text-start">
                    {t('product.bulkTierCol')}
                  </th>
                  <th scope="col" className="px-4 py-3 text-start">
                    {t('product.bulkDiscountCol')}
                  </th>
                  <th scope="col" className="px-4 py-3 text-end">
                    {t('product.bulkUnitCol')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                <tr className={qty < 5 ? 'bg-rose-soft/60' : ''}>
                  <td className="px-4 py-3 font-medium text-ink tabular-nums">1 – 4</td>
                  <td className="px-4 py-3 text-ink-muted tabular-nums">0%</td>
                  <td className="px-4 py-3 text-end">
                    <PriceDisplay amountSar={activeUnitPrice} size="sm" />
                  </td>
                </tr>
                {(product.bulk_tiers || []).map((tier) => {
                  const unitPrice = Number(
                    (activeUnitPrice * (1 - tier.discount_pct / 100)).toFixed(2)
                  );
                  const isActiveTier = activeDiscountPct === tier.discount_pct;
                  return (
                    <tr
                      key={tier.min_qty}
                      className={isActiveTier ? 'bg-rose-soft' : ''}
                    >
                      <td className="px-4 py-3 font-medium text-ink tabular-nums">
                        {t('product.bulkUnitsLabel', { min: tier.min_qty })}
                      </td>
                      <td className="px-4 py-3 font-semibold text-ink tabular-nums">
                        -{tier.discount_pct}%
                      </td>
                      <td className="px-4 py-3 text-end">
                        <PriceDisplay amountSar={unitPrice} size="sm" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-muted">{t('product.bulkNote')}</p>
        </div>
      </div>

      {/* Compatible Supplies / Cross-sell */}
      {compatible.length > 0 ? (
        <section className="mt-16 border-t border-hairline pt-12">
          <h2 className="mb-6 text-xl font-semibold text-ink sm:text-2xl">
            {t('product.compatibleTitle')}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {compatible.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Mobile Sticky Thumb-Friendly Add to Cart Bar (< 768px) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-ink-muted tabular-nums truncate">
              {activeSku}
            </div>
            <PriceDisplay amountSar={discountedUnitSar} size="md" />
          </div>
          <Button variant="primary" size="md" onClick={handleAddToCart}>
            <Icon icon={justAdded ? Check : ShoppingBag} size={17} />
            <span>
              {justAdded ? t('product.addedConfirmation') : t('product.addToCart')}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
