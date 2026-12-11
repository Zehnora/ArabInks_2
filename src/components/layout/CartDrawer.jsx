import { useId } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { FREE_SHIPPING_THRESHOLD_SAR } from '../../utils/currency.js';
import { navigateTo } from '../../utils/router.js';
import { Badge } from '../ui/Badge.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';
import { MediaFrame } from '../ui/MediaFrame.jsx';
import { ModalDialog } from '../ui/ModalDialog.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';

export function CartDrawer() {
  const {
    items,
    subtotalSar,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();
  const { t, pick } = useLocale();
  const { formatPrice } = useCurrency();
  const titleId = useId();

  const remainingForFreeSar = Math.max(0, FREE_SHIPPING_THRESHOLD_SAR - subtotalSar);
  const progressPct = Math.min(100, Math.round((subtotalSar / FREE_SHIPPING_THRESHOLD_SAR) * 100));

  const handleCheckout = () => {
    closeCart();
    navigateTo('/checkout');
  };

  const footer =
    items.length > 0 ? (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ink-muted">{t('cart.subtotal')}</span>
          <PriceDisplay amountSar={subtotalSar} size="lg" />
        </div>
        <p className="text-xs text-ink-muted">{t('cart.vatNote')}</p>
        <Button onClick={handleCheckout} variant="primary" size="lg" className="w-full justify-between">
          <span>{t('cart.proceedCheckout')}</span>
          <Icon icon={ArrowRight} size={18} directional />
        </Button>
      </div>
    ) : null;

  return (
    <ModalDialog
      open={isCartOpen}
      onClose={closeCart}
      title={t('cart.title')}
      titleId={titleId}
      variant="drawer-end"
      footer={footer}
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[8px] border border-hairline bg-surface-subtle text-ink-muted">
            <Icon icon={ShoppingBag} size={24} />
          </div>
          <h3 className="text-base font-semibold text-ink">{t('cart.emptyTitle')}</h3>
          <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{t('cart.emptyCopy')}</p>
          <Button
            variant="secondary"
            className="mt-6"
            onClick={() => {
              closeCart();
              navigateTo('/catalog');
            }}
          >
            {t('cart.browseCatalog')}
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Free Shipping Progress Indicator */}
          <div className="rounded-[6px] border border-hairline bg-surface-subtle p-3.5">
            <div className="flex items-start gap-2.5 text-xs text-ink">
              <Icon icon={Truck} size={16} className="mt-0.5 text-ink-muted" />
              <span>
                {remainingForFreeSar === 0
                  ? t('cart.shippingQualified')
                  : t('cart.shippingRemaining', {
                      amount: formatPrice(remainingForFreeSar),
                    })}
              </span>
            </div>
            <div
              className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-hairline"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-accent transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Line Items */}
          <ul className="divide-y divide-hairline">
            {items.map((item) => (
              <li key={item.cartKey} className="py-4 first:pt-0">
                <div className="flex gap-3.5">
                  <a
                    href={`#/product/${item.slug}`}
                    onClick={closeCart}
                    className="w-20 shrink-0"
                  >
                    <MediaFrame
                      sku={item.sku}
                      brand={item.brand}
                      categorySlug={item.category_slug}
                      alt={pick(item, 'name')}
                      aspectClass="aspect-square"
                      compact
                    />
                  </a>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={`#/product/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-semibold text-ink hover:underline line-clamp-2"
                      >
                        {pick(item, 'name')}
                      </a>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        aria-label={`${t('a11y.removeItem')}: ${pick(item, 'name')}`}
                        className="inline-flex h-11 w-11 -mt-2 -me-2 shrink-0 items-center justify-center rounded-[6px] text-ink-muted hover:bg-surface-subtle hover:text-ink cursor-pointer"
                      >
                        <Icon icon={Trash2} size={15} />
                      </button>
                    </div>

                    <div className="text-xs text-ink-muted tabular-nums">
                      {item.sku}
                      {pick(item, 'variant') ? ` • ${pick(item, 'variant')}` : ''}
                    </div>

                    {item.discountPct > 0 ? (
                      <Badge tone="cool">
                        {t('cart.bulkApplied', { pct: item.discountPct })}
                      </Badge>
                    ) : null}

                    <div className="flex items-center justify-between gap-2 pt-2">
                      {/* Quantity Stepper with 44px touch height */}
                      <div className="inline-flex items-center rounded-[6px] border border-hairline bg-surface">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.qty - 1)}
                          aria-label={t('a11y.decreaseQty')}
                          className="inline-flex h-11 w-10 items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                        >
                          <Icon icon={Minus} size={14} />
                        </button>
                        <span className="min-w-[32px] text-center text-sm font-medium text-ink tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.qty + 1)}
                          aria-label={t('a11y.increaseQty')}
                          className="inline-flex h-11 w-10 items-center justify-center text-ink hover:bg-surface-subtle cursor-pointer"
                        >
                          <Icon icon={Plus} size={14} />
                        </button>
                      </div>

                      <div className="text-end">
                        <PriceDisplay amountSar={item.lineTotalSar} size="sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ModalDialog>
  );
}
