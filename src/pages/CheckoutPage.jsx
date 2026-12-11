import { CheckoutFlow } from '../components/checkout/CheckoutFlow.jsx';
import { useLocale } from '../context/LocaleContext.jsx';

export function CheckoutPage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 pb-20">
      <div className="mb-8 border-b border-hairline pb-5">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">
          {t('checkout.title')}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
          {t('checkout.subtitle')}
        </p>
      </div>

      <CheckoutFlow />
    </div>
  );
}
