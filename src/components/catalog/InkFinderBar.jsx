import { useEffect, useId, useState } from 'react';
import { ArrowRight, Droplet } from 'lucide-react';
import { listPrinterFinderOptions } from '../../api/catalogService.js';
import { useLocale } from '../../context/LocaleContext.jsx';
import { navigateTo } from '../../utils/router.js';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';

export function InkFinderBar({ className = '' }) {
  const { t } = useLocale();
  const [options, setOptions] = useState({ brands: [], seriesByBrand: {} });
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('');

  const brandId = useId();
  const seriesId = useId();

  useEffect(() => {
    listPrinterFinderOptions().then((data) => {
      setOptions(data);
    });
  }, []);

  const availableSeries = selectedBrand
    ? options.seriesByBrand[selectedBrand] || []
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedBrand && !selectedSeries) {
      navigateTo('/catalog', { category: 'ink-toner' });
      return;
    }
    navigateTo('/catalog', {
      category: 'ink-toner',
      brand: selectedBrand,
      printer: selectedSeries,
    });
  };

  return (
    <section
      aria-label={t('inkFinder.title')}
      className={`rounded-[8px] border border-hairline bg-surface p-4 sm:p-5 ${className}`.trim()}
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-cool-soft text-ink">
            <Icon icon={Droplet} size={15} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-ink">{t('inkFinder.title')}</h2>
            <p className="text-xs text-ink-muted">{t('inkFinder.subtitle')}</p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end"
      >
        <div className="md:col-span-4">
          <label
            htmlFor={brandId}
            className="mb-1.5 block text-xs font-medium text-ink-muted"
          >
            {t('inkFinder.brandLabel')}
          </label>
          <select
            id={brandId}
            value={selectedBrand}
            onChange={(e) => {
              const nextBrand = e.target.value;
              setSelectedBrand(nextBrand);
              const seriesList = options.seriesByBrand[nextBrand] || [];
              setSelectedSeries(seriesList[0] || '');
            }}
            className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
          >
            <option value="">{t('inkFinder.brandPlaceholder')}</option>
            {options.brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5">
          <label
            htmlFor={seriesId}
            className="mb-1.5 block text-xs font-medium text-ink-muted"
          >
            {t('inkFinder.seriesLabel')}
          </label>
          <select
            id={seriesId}
            value={selectedSeries}
            disabled={!selectedBrand}
            onChange={(e) => setSelectedSeries(e.target.value)}
            className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink disabled:opacity-50"
          >
            <option value="">{t('inkFinder.seriesPlaceholder')}</option>
            {availableSeries.map((series) => (
              <option key={series} value={series}>
                {series}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <Button type="submit" variant="primary" className="w-full justify-between">
            <span>{t('inkFinder.submitCta')}</span>
            <Icon icon={ArrowRight} size={16} directional />
          </Button>
        </div>
      </form>
    </section>
  );
}
