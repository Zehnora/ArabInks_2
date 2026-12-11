import { useLocale } from '../../context/LocaleContext.jsx';
import { CATEGORIES } from '../../data/categories.js';
import { Button } from '../ui/Button.jsx';

const BRANDS = ['HP', 'Canon', 'Epson', 'Brother', 'Lenovo', 'Dell', 'Apple', 'Fujitsu', 'Double A', 'Arab Inks'];
const TYPES = ['original', 'compatible', 'hardware', 'consumable'];
const CONDITIONS = ['new', 'refurbished'];
const PRICE_KEYS = ['all', 'under-250', '250-1500', 'over-1500'];

export function FilterSidebar({ filters, onChange, onReset }) {
  const { t, pick } = useLocale();
  const productCategories = CATEGORIES.filter((c) => !c.is_service);

  const hasActiveFilters =
    Boolean(filters.category && filters.category !== 'all') ||
    Boolean(filters.brand && filters.brand !== 'all') ||
    Boolean(filters.type && filters.type !== 'all') ||
    Boolean(filters.condition && filters.condition !== 'all') ||
    Boolean(filters.priceRange && filters.priceRange !== 'all') ||
    Boolean(filters.printer) ||
    Boolean(filters.search);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
          {t('catalog.filtersTitle')}
        </h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[36px] text-xs font-medium text-ink-muted underline hover:text-ink cursor-pointer"
          >
            {t('catalog.resetFilters')}
          </button>
        ) : null}
      </div>

      {/* Category Facet */}
      <fieldset className="space-y-1.5">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {t('catalog.categoryLabel')}
        </legend>
        <button
          type="button"
          onClick={() => onChange({ category: 'all' })}
          className={`flex min-h-[44px] w-full items-center justify-between rounded-[6px] px-3 text-start text-sm transition-colors duration-150 cursor-pointer ${
            !filters.category || filters.category === 'all'
              ? 'bg-rose-soft font-semibold text-ink'
              : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
          }`}
        >
          <span>{t('catalog.allCategories')}</span>
        </button>
        {productCategories.map((cat) => {
          const active = filters.category === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onChange({ category: cat.slug })}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-[6px] px-3 text-start text-sm transition-colors duration-150 cursor-pointer ${
                active
                  ? 'bg-rose-soft font-semibold text-ink'
                  : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
              }`}
            >
              <span>{pick(cat, 'name')}</span>
              <span className="text-xs tabular-nums opacity-75">{cat.product_count}</span>
            </button>
          );
        })}
      </fieldset>

      {/* Brand Facet */}
      <div>
        <label
          htmlFor="filter-brand"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          {t('catalog.brandLabel')}
        </label>
        <select
          id="filter-brand"
          value={filters.brand || 'all'}
          onChange={(e) => onChange({ brand: e.target.value })}
          className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
        >
          <option value="all">{t('catalog.allBrands')}</option>
          {BRANDS.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Supply Type Facet */}
      <fieldset className="space-y-1.5">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {t('catalog.typeLabel')}
        </legend>
        <div className="grid grid-cols-1 gap-1">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 text-sm text-ink hover:bg-surface-subtle">
            <input
              type="radio"
              name="filter-type"
              checked={!filters.type || filters.type === 'all'}
              onChange={() => onChange({ type: 'all' })}
              className="h-4 w-4"
            />
            <span>{t('catalog.allTypes')}</span>
          </label>
          {TYPES.map((typeKey) => (
            <label
              key={typeKey}
              className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 text-sm text-ink hover:bg-surface-subtle"
            >
              <input
                type="radio"
                name="filter-type"
                checked={filters.type === typeKey}
                onChange={() => onChange({ type: typeKey })}
                className="h-4 w-4"
              />
              <span>{t(`catalog.types.${typeKey}`)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Condition Facet */}
      <fieldset className="space-y-1.5">
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {t('catalog.conditionLabel')}
        </legend>
        <div className="grid grid-cols-1 gap-1">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 text-sm text-ink hover:bg-surface-subtle">
            <input
              type="radio"
              name="filter-condition"
              checked={!filters.condition || filters.condition === 'all'}
              onChange={() => onChange({ condition: 'all' })}
              className="h-4 w-4"
            />
            <span>{t('catalog.allConditions')}</span>
          </label>
          {CONDITIONS.map((condKey) => (
            <label
              key={condKey}
              className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 text-sm text-ink hover:bg-surface-subtle"
            >
              <input
                type="radio"
                name="filter-condition"
                checked={filters.condition === condKey}
                onChange={() => onChange({ condition: condKey })}
                className="h-4 w-4"
              />
              <span>{t(`catalog.conditions.${condKey}`)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Price Range */}
      <div>
        <label
          htmlFor="filter-price"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-muted"
        >
          {t('catalog.priceLabel')}
        </label>
        <select
          id="filter-price"
          value={filters.priceRange || 'all'}
          onChange={(e) => onChange({ priceRange: e.target.value })}
          className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
        >
          {PRICE_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(`catalog.priceRanges.${key}`)}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters ? (
        <Button variant="secondary" onClick={onReset} className="w-full">
          {t('catalog.resetFilters')}
        </Button>
      ) : null}
    </div>
  );
}
