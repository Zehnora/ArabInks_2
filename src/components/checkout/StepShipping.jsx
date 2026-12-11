import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';

const CITIES = ['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Makkah', 'Madinah'];

export function StepShipping({ values, onChange, onNext, headingRef }) {
  const { t } = useLocale();
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validateField = (name, val) => {
    const trimmed = (val || '').trim();
    if (name === 'fullName') {
      return trimmed ? '' : t('checkout.errors.required');
    }
    if (name === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      if (!trimmed) return t('checkout.errors.required');
      return digits.length >= 9 ? '' : t('checkout.errors.invalidPhone');
    }
    if (name === 'email') {
      if (!trimmed) return t('checkout.errors.required');
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? ''
        : t('checkout.errors.invalidEmail');
    }
    if (name === 'address') {
      return trimmed ? '' : t('checkout.errors.required');
    }
    return '';
  };

  const handleBlur = (name) => {
    const msg = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleFieldChange = (name, value) => {
    onChange({ ...values, [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fields = ['fullName', 'phone', 'email', 'address'];
    const nextErrors = {};
    let firstInvalidId = null;

    for (const f of fields) {
      const err = validateField(f, values[f]);
      if (err) {
        nextErrors[f] = err;
        if (!firstInvalidId) firstInvalidId = `shipping-${f}`;
      }
    }

    setErrors(nextErrors);
    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    onNext();
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[8px] border border-hairline bg-surface p-5 sm:p-6"
    >
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-lg font-semibold text-ink focus:outline-none"
      >
        {t('checkout.shippingTitle')}
      </h2>

      <div>
        <label htmlFor="shipping-fullName" className="mb-1.5 block text-sm font-medium text-ink">
          {t('checkout.fullName')} <span aria-hidden="true">*</span>
        </label>
        <input
          id="shipping-fullName"
          name="full_name"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          value={values.fullName}
          onChange={(e) => handleFieldChange('fullName', e.target.value)}
          onBlur={() => handleBlur('fullName')}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? 'err-fullName' : undefined}
          className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
        />
        {errors.fullName ? (
          <p id="err-fullName" role="alert" className="mt-1 text-xs text-error">
            {errors.fullName}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="shipping-phone" className="mb-1.5 block text-sm font-medium text-ink">
            {t('checkout.phone')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="shipping-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={`hint-phone ${errors.phone ? 'err-phone' : ''}`.trim()}
            className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
          />
          <p id="hint-phone" className="mt-1 text-xs text-ink-muted">
            {t('checkout.phoneHint')}
          </p>
          {errors.phone ? (
            <p id="err-phone" role="alert" className="mt-1 text-xs text-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="shipping-email" className="mb-1.5 block text-sm font-medium text-ink">
            {t('checkout.email')} <span aria-hidden="true">*</span>
          </label>
          <input
            id="shipping-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
          />
          {errors.email ? (
            <p id="err-email" role="alert" className="mt-1 text-xs text-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="shipping-city" className="mb-1.5 block text-sm font-medium text-ink">
            {t('checkout.city')} <span aria-hidden="true">*</span>
          </label>
          <select
            id="shipping-city"
            name="city"
            autoComplete="address-level2"
            value={values.city}
            onChange={(e) => handleFieldChange('city', e.target.value)}
            className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {t(`checkout.cities.${city}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="shipping-postal" className="mb-1.5 block text-sm font-medium text-ink">
            {t('checkout.postalCode')}
          </label>
          <input
            id="shipping-postal"
            name="postal_code"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            enterKeyHint="next"
            value={values.postalCode}
            onChange={(e) => handleFieldChange('postalCode', e.target.value)}
            className="min-h-[48px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink tabular-nums"
          />
        </div>
      </div>

      <div>
        <label htmlFor="shipping-address" className="mb-1.5 block text-sm font-medium text-ink">
          {t('checkout.address')} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="shipping-address"
          name="street_address"
          rows={3}
          required
          autoComplete="street-address"
          value={values.address}
          onChange={(e) => handleFieldChange('address', e.target.value)}
          onBlur={() => handleBlur('address')}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? 'err-address' : undefined}
          className="w-full rounded-[6px] border border-hairline-strong bg-surface p-3.5 text-sm text-ink"
        />
        {errors.address ? (
          <p id="err-address" role="alert" className="mt-1 text-xs text-error">
            {errors.address}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto justify-between">
          <span>{t('checkout.continuePayment')}</span>
          <Icon icon={ArrowRight} size={18} directional />
        </Button>
      </div>
    </form>
  );
}
