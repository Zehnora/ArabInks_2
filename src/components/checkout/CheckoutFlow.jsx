import { useEffect, useRef, useState } from 'react';
import { createGuestOrder } from '../../api/orderService.js';
import { useCart } from '../../context/CartContext.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import {
  COD_HANDLING_FEE_SAR,
  FREE_SHIPPING_THRESHOLD_SAR,
  SAUDI_VAT_RATE,
  STANDARD_SHIPPING_SAR,
} from '../../utils/currency.js';
import { navigateTo } from '../../utils/router.js';
import { Button } from '../ui/Button.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';
import { StepConfirmation } from './StepConfirmation.jsx';
import { StepPayment } from './StepPayment.jsx';
import { StepShipping } from './StepShipping.jsx';

function readDefaultCity() {
  try {
    const raw = localStorage.getItem('arab_inks_store_prefs');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.defaultCity) return parsed.defaultCity;
    }
  } catch {
    // Ignore
  }
  return 'Riyadh';
}

export function CheckoutFlow() {
  const { items, totalCount, subtotalSar, clearCart } = useCart();
  const { t, pick } = useLocale();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [shipping, setShipping] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: readDefaultCity(),
    postalCode: '',
    address: '',
  });

  const [payment, setPayment] = useState({
    method: 'mada_card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    companyName: '',
    vatNumber: '',
    poNumber: '',
  });

  const stepHeadingRef = useRef(null);

  useEffect(() => {
    stepHeadingRef.current?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const shippingSar =
    subtotalSar === 0 || subtotalSar >= FREE_SHIPPING_THRESHOLD_SAR
      ? 0
      : STANDARD_SHIPPING_SAR;
  const codFeeSar = payment.method === 'cod' ? COD_HANDLING_FEE_SAR : 0;
  const taxableBaseSar = subtotalSar + shippingSar + codFeeSar;
  const vatSar = Number((taxableBaseSar * SAUDI_VAT_RATE).toFixed(2));
  const totalSar = Number((taxableBaseSar + vatSar).toFixed(2));

  const handleConfirmOrder = async () => {
    setSubmitting(true);
    try {
      const orderPayload = {
        shipping,
        payment,
        subtotal_sar: subtotalSar,
        shipping_sar: shippingSar + codFeeSar,
        vat_sar: vatSar,
        total_sar: totalSar,
        items: items.map((item) => ({
          sku: item.sku,
          name_en: item.name_en,
          name_ar: item.name_ar,
          variant_en: item.variant_en,
          variant_ar: item.variant_ar,
          qty: item.qty,
          unit_price_sar: item.effectiveUnitSar,
        })),
      };
      const created = await createGuestOrder(orderPayload);
      setConfirmedOrder(created);
      clearCart();
      setStep(3);
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0 && step < 3) {
    return (
      <div className="rounded-[8px] border border-hairline bg-surface p-8 text-center">
        <p className="text-base font-medium text-ink">{t('checkout.emptyCartWarning')}</p>
        <Button variant="primary" className="mt-5" onClick={() => navigateTo('/catalog')}>
          {t('cart.browseCatalog')}
        </Button>
      </div>
    );
  }

  const steps = [
    { num: 1, label: t('checkout.steps.shipping') },
    { num: 2, label: t('checkout.steps.payment') },
    { num: 3, label: t('checkout.steps.confirmation') },
  ];

  return (
    <div className="space-y-8">
      {/* Accessible 3-Step Progress Header */}
      <nav aria-label={t('a11y.checkoutProgress')}>
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return (
              <li
                key={s.num}
                aria-current={isCurrent ? 'step' : undefined}
                className={`rounded-[6px] border px-3 py-3 text-xs sm:text-sm transition-colors duration-150 ${
                  isCurrent
                    ? 'border-ink bg-rose-soft font-semibold text-ink'
                    : isDone
                      ? 'border-hairline bg-status-ok-bg font-medium text-status-ok-ink'
                      : 'border-hairline bg-surface text-ink-muted'
                }`}
              >
                {s.label}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className={step === 3 ? '' : 'grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start'}>
        <div className={step === 3 ? '' : 'lg:col-span-7'}>
          {step === 1 ? (
            <StepShipping
              values={shipping}
              onChange={setShipping}
              onNext={() => setStep(2)}
              headingRef={stepHeadingRef}
            />
          ) : null}

          {step === 2 ? (
            <StepPayment
              values={payment}
              onChange={setPayment}
              onBack={() => setStep(1)}
              onSubmitOrder={handleConfirmOrder}
              submitting={submitting}
              headingRef={stepHeadingRef}
            />
          ) : null}

          {step === 3 ? (
            <StepConfirmation
              order={confirmedOrder}
              shipping={shipping}
              headingRef={stepHeadingRef}
            />
          ) : null}
        </div>

        {/* Live Order Summary Sidebar (Steps 1 & 2) */}
        {step < 3 ? (
          <aside className="rounded-[8px] border border-hairline bg-surface p-5 sm:p-6 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="text-base font-semibold text-ink">
                {t('checkout.summaryTitle')}
              </h2>
              <span className="text-xs text-ink-muted tabular-nums">
                {t('checkout.itemsCount', { count: totalCount })}
              </span>
            </div>

            <ul className="divide-y divide-hairline py-2">
              {items.map((item) => (
                <li
                  key={item.cartKey}
                  className="flex items-start justify-between gap-3 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-ink line-clamp-1">
                      {pick(item, 'name')}
                    </div>
                    <div className="text-xs text-ink-muted tabular-nums">
                      {item.sku} × {item.qty}
                    </div>
                  </div>
                  <PriceDisplay amountSar={item.lineTotalSar} size="sm" />
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-hairline pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.subtotal')}</span>
                <PriceDisplay amountSar={subtotalSar} size="sm" />
              </div>

              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.shippingCost')}</span>
                {shippingSar === 0 ? (
                  <span className="text-sm font-medium text-ink">
                    {t('checkout.freeShipping')}
                  </span>
                ) : (
                  <PriceDisplay amountSar={shippingSar} size="sm" />
                )}
              </div>

              {codFeeSar > 0 ? (
                <div className="flex justify-between">
                  <span className="text-ink-muted">{t('checkout.codFee')}</span>
                  <PriceDisplay amountSar={codFeeSar} size="sm" />
                </div>
              ) : null}

              <div className="flex justify-between">
                <span className="text-ink-muted">{t('checkout.vatLabel')}</span>
                <PriceDisplay amountSar={vatSar} size="sm" />
              </div>

              <div className="flex items-center justify-between border-t border-hairline pt-3">
                <span className="text-base font-semibold text-ink">
                  {t('checkout.total')}
                </span>
                <PriceDisplay amountSar={totalSar} size="lg" />
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
