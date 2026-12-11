import { CheckCircle2, Printer } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext.jsx';
import { navigateTo } from '../../utils/router.js';
import { Badge } from '../ui/Badge.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';

export function StepConfirmation({ order, shipping, headingRef }) {
  const { t, pick } = useLocale();

  if (!order) return null;

  return (
    <div className="space-y-6 rounded-[8px] border border-hairline bg-surface p-5 sm:p-8">
      <div className="flex items-start gap-3.5 border-b border-hairline pb-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-status-ok-bg text-status-ok-ink">
          <Icon icon={CheckCircle2} size={22} />
        </span>
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-xl font-semibold text-ink focus:outline-none"
          >
            {t('checkout.confirmationTitle')}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {t('checkout.confirmationSubtitle')}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-4 rounded-[6px] border border-hairline bg-surface-subtle p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-xs uppercase tracking-wider text-ink-muted">
            {t('checkout.orderRef')}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-ink tabular-nums">
            {order.reference_id}
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-wider text-ink-muted">
            {t('checkout.orderDate')}
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink tabular-nums">
            {order.created_at}
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-wider text-ink-muted">
            {t('checkout.orderStatus')}
          </dt>
          <dd className="mt-1">
            <Badge tone="rose">{t(`sidebar.orderStatusMap.${order.status}`)}</Badge>
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-wider text-ink-muted">
            {t('checkout.paymentUsed')}
          </dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {t(`checkout.paymentMethods.${order.payment_method}.title`)}
          </dd>
        </div>
      </dl>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[6px] border border-hairline p-4 space-y-1.5 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t('checkout.deliverTo')}
          </div>
          <div className="font-semibold text-ink">{shipping.fullName}</div>
          <div className="text-ink-muted">{t(`checkout.cities.${shipping.city}`)}</div>
          <div className="text-ink-muted">{shipping.address}</div>
          <div className="text-ink-muted tabular-nums">{shipping.phone}</div>
          <div className="text-ink-muted">{shipping.email}</div>
        </div>

        <div className="rounded-[6px] border border-hairline p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-muted">{t('checkout.subtotal')}</span>
            <PriceDisplay amountSar={order.subtotal_sar} size="sm" />
          </div>
          <div className="flex justify-between">
            <span className="text-ink-muted">{t('checkout.shippingCost')}</span>
            {order.shipping_sar === 0 ? (
              <span className="text-sm font-medium text-ink">{t('checkout.freeShipping')}</span>
            ) : (
              <PriceDisplay amountSar={order.shipping_sar} size="sm" />
            )}
          </div>
          <div className="flex justify-between">
            <span className="text-ink-muted">{t('checkout.vatLabel')}</span>
            <PriceDisplay amountSar={order.vat_sar} size="sm" />
          </div>
          <div className="flex justify-between border-t border-hairline pt-2 font-semibold">
            <span className="text-ink">{t('checkout.total')}</span>
            <PriceDisplay amountSar={order.total_sar} size="lg" />
          </div>
        </div>
      </div>

      <div className="rounded-[6px] border border-hairline">
        <ul className="divide-y divide-hairline">
          {(order.items || []).map((item, idx) => (
            <li key={idx} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <div className="min-w-0">
                <div className="font-medium text-ink">{pick(item, 'name') || item.name_en}</div>
                <div className="text-xs text-ink-muted tabular-nums">
                  {item.sku} • {item.qty} ×
                </div>
              </div>
              <PriceDisplay amountSar={item.unit_price_sar * item.qty} size="sm" />
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <Button variant="secondary" onClick={() => window.print()}>
          <Icon icon={Printer} size={16} />
          <span>{t('checkout.printSummary')}</span>
        </Button>

        <Button variant="primary" onClick={() => navigateTo('/')}>
          {t('checkout.returnHome')}
        </Button>
      </div>
    </div>
  );
}
