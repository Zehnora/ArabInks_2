import { useState } from 'react';
import { ArrowLeft, Building2, CreditCard, Truck } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';

const METHODS = [
  { id: 'mada_card', icon: CreditCard },
  { id: 'cod', icon: Truck },
  { id: 'corporate_po', icon: Building2 },
];

export function StepPayment({
  values,
  onChange,
  onBack,
  onSubmitOrder,
  submitting,
  headingRef,
}) {
  const { t } = useLocale();
  const [errors, setErrors] = useState({});

  const updateField = (field, val) => {
    onChange({ ...values, [field]: val });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (values.method === 'mada_card') {
      const digits = (values.cardNumber || '').replace(/\D/g, '');
      if (digits.length < 15) nextErrors.cardNumber = t('checkout.errors.invalidCard');
      if (!/^\d{2}\s?\/\s?\d{2}$/.test((values.cardExpiry || '').trim())) {
        nextErrors.cardExpiry = t('checkout.errors.invalidExpiry');
      }
      if (!/^\d{3,4}$/.test((values.cardCvc || '').trim())) {
        nextErrors.cardCvc = t('checkout.errors.invalidCvc');
      }
    }

    if (values.method === 'corporate_po') {
      if (!values.companyName.trim()) nextErrors.companyName = t('checkout.errors.required');
      const vatDigits = (values.vatNumber || '').replace(/\D/g, '');
      if (vatDigits.length !== 15 || !vatDigits.startsWith('3') || !vatDigits.endsWith('3')) {
        nextErrors.vatNumber = t('checkout.errors.invalidVat');
      }
      if (!values.poNumber.trim()) nextErrors.poNumber = t('checkout.errors.required');
    }

    setErrors(nextErrors);
    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      document.getElementById(`pay-${firstKey}`)?.focus();
      return;
    }

    onSubmitOrder();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[8px] border border-hairline bg-surface p-5 sm:p-6"
    >
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-lg font-semibold text-ink focus:outline-none"
      >
        {t('checkout.paymentTitle')}
      </h2>

      <fieldset className="space-y-3">
        <legend className="visually-hidden">{t('checkout.paymentTitle')}</legend>
        {METHODS.map((m) => {
          const active = values.method === m.id;
          return (
            <label
              key={m.id}
              className={`flex min-h-[56px] cursor-pointer items-start gap-3.5 rounded-[6px] border p-4 transition-colors duration-150 ${
                active
                  ? 'border-ink bg-rose-soft'
                  : 'border-hairline bg-surface hover:bg-surface-subtle'
              }`}
            >
              <input
                type="radio"
                name="payment_method"
                value={m.id}
                checked={active}
                onChange={() => {
                  setErrors({});
                  updateField('method', m.id);
                }}
                className="mt-1 h-4 w-4 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 font-semibold text-sm text-ink">
                  <Icon icon={m.icon} size={16} />
                  <span>{t(`checkout.paymentMethods.${m.id}.title`)}</span>
                </div>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {t(`checkout.paymentMethods.${m.id}.desc`)}
                </p>
              </div>
            </label>
          );
        })}
      </fieldset>

      {values.method === 'mada_card' ? (
        <div className="space-y-4 rounded-[6px] border border-hairline bg-surface-subtle p-4">
          <div>
            <label htmlFor="pay-cardNumber" className="mb-1.5 block text-sm font-medium text-ink">
              {t('checkout.cardNumber')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="pay-cardNumber"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="4578 •••• •••• 0042"
              value={values.cardNumber}
              onChange={(e) => updateField('cardNumber', e.target.value)}
              aria-invalid={Boolean(errors.cardNumber)}
              className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
            />
            {errors.cardNumber ? (
              <p role="alert" className="mt-1 text-xs text-error">
                {errors.cardNumber}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="pay-cardExpiry" className="mb-1.5 block text-sm font-medium text-ink">
                {t('checkout.cardExpiry')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="pay-cardExpiry"
                type="text"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="08/29"
                value={values.cardExpiry}
                onChange={(e) => updateField('cardExpiry', e.target.value)}
                aria-invalid={Boolean(errors.cardExpiry)}
                className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
              />
              {errors.cardExpiry ? (
                <p role="alert" className="mt-1 text-xs text-error">
                  {errors.cardExpiry}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="pay-cardCvc" className="mb-1.5 block text-sm font-medium text-ink">
                {t('checkout.cardCvc')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="pay-cardCvc"
                type="text"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="842"
                value={values.cardCvc}
                onChange={(e) => updateField('cardCvc', e.target.value)}
                aria-invalid={Boolean(errors.cardCvc)}
                className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
              />
              {errors.cardCvc ? (
                <p role="alert" className="mt-1 text-xs text-error">
                  {errors.cardCvc}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {values.method === 'corporate_po' ? (
        <div className="space-y-4 rounded-[6px] border border-hairline bg-surface-subtle p-4">
          <div>
            <label htmlFor="pay-companyName" className="mb-1.5 block text-sm font-medium text-ink">
              {t('checkout.companyName')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="pay-companyName"
              type="text"
              autoComplete="organization"
              value={values.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              aria-invalid={Boolean(errors.companyName)}
              className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
            />
            {errors.companyName ? (
              <p role="alert" className="mt-1 text-xs text-error">
                {errors.companyName}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pay-vatNumber" className="mb-1.5 block text-sm font-medium text-ink">
                {t('checkout.vatNumber')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="pay-vatNumber"
                type="text"
                inputMode="numeric"
                placeholder="310482910300003"
                value={values.vatNumber}
                onChange={(e) => updateField('vatNumber', e.target.value)}
                aria-invalid={Boolean(errors.vatNumber)}
                className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
              />
              {errors.vatNumber ? (
                <p role="alert" className="mt-1 text-xs text-error">
                  {errors.vatNumber}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="pay-poNumber" className="mb-1.5 block text-sm font-medium text-ink">
                {t('checkout.poNumber')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="pay-poNumber"
                type="text"
                placeholder="PO-2026-991"
                value={values.poNumber}
                onChange={(e) => updateField('poNumber', e.target.value)}
                aria-invalid={Boolean(errors.poNumber)}
                className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
              />
              {errors.poNumber ? (
                <p role="alert" className="mt-1 text-xs text-error">
                  {errors.poNumber}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="secondary" onClick={onBack}>
          <Icon icon={ArrowLeft} size={16} directional />
          <span>{t('checkout.backToShipping')}</span>
        </Button>

        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? t('checkout.placingOrder') : t('checkout.placeOrder')}
        </Button>
      </div>
    </form>
  );
}
