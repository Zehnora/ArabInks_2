import { useEffect, useId, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { listProducts } from '../api/productService.js';
import { FilterSidebar } from '../components/catalog/FilterSidebar.jsx';
import { ProductCard } from '../components/catalog/ProductCard.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Icon } from '../components/ui/Icon.jsx';
import { ModalDialog } from '../components/ui/ModalDialog.jsx';
import { useLocale } from '../context/LocaleContext.jsx';
import { navigateTo } from '../utils/router.js';

export function CatalogPage({ query = {} }) {
  const { t } = useLocale();
  const [resultState, setResultState] = useState({
    queryKey: '',
    products: [],
    totalCount: 0,
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filterDialogTitleId = useId();
  const sortSelectId = useId();

  const filters = {
    category: query.category || 'all',
    brand: query.brand || 'all',
    type: query.type || 'all',
    condition: query.condition || 'all',
    priceRange: query.priceRange || 'all',
    printer: query.printer || '',
    search: query.search || '',
    sort: query.sort || 'featured',
  };

  const queryKey = JSON.stringify(filters);
  const loading = resultState.queryKey !== queryKey;
  const products = resultState.products;
  const totalCount = resultState.totalCount;

  useEffect(() => {
    let cancelled = false;
    listProducts({
      category: filters.category,
      brand: filters.brand,
      type: filters.type,
      condition: filters.condition,
      priceRange: filters.priceRange,
      printerSeries: filters.printer,
      search: filters.search,
      sort: filters.sort,
    }).then((res) => {
      if (!cancelled) {
        setResultState({
          queryKey,
          products: res.results || [],
          totalCount: res.count || 0,
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [
    queryKey,
    filters.category,
    filters.brand,
    filters.type,
    filters.condition,
    filters.priceRange,
    filters.printer,
    filters.search,
    filters.sort,
  ]);

  const updateFilters = (patch) => {
    const merged = { ...filters, ...patch };
    navigateTo('/catalog', merged);
  };

  const resetAllFilters = () => {
    navigateTo('/catalog', {});
  };

  const activeChips = [];
  if (filters.category !== 'all') {
    activeChips.push({ key: 'category', label: filters.category });
  }
  if (filters.brand !== 'all') {
    activeChips.push({ key: 'brand', label: filters.brand });
  }
  if (filters.type !== 'all') {
    activeChips.push({
      key: 'type',
      label: t(`catalog.types.${filters.type}`),
    });
  }
  if (filters.condition !== 'all') {
    activeChips.push({
      key: 'condition',
      label: t(`catalog.conditions.${filters.condition}`),
    });
  }
  if (filters.priceRange !== 'all') {
    activeChips.push({
      key: 'priceRange',
      label: t(`catalog.priceRanges.${filters.priceRange}`),
    });
  }
  if (filters.printer) {
    activeChips.push({
      key: 'printer',
      label: `${t('catalog.printerFilterPrefix')}: ${filters.printer}`,
    });
  }
  if (filters.search) {
    activeChips.push({
      key: 'search',
      label: `${t('catalog.searchFilterPrefix')}: "${filters.search}"`,
    });
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 pb-20">
      <div className="border-b border-hairline pb-6">
        <h1 className="text-2xl font-semibold text-ink sm:text-4xl">
          {t('catalog.title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
          {t('catalog.subtitle')}
        </p>
      </div>

      {/* Mobile Filters + Desktop Sort Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden"
          >
            <Icon icon={SlidersHorizontal} size={16} />
            <span>{t('catalog.mobileFiltersTrigger')}</span>
          </Button>
          <span className="text-sm text-ink-muted tabular-nums">
            {t('catalog.showingCount', { count: totalCount })}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor={sortSelectId}
            className="text-xs font-medium text-ink-muted whitespace-nowrap"
          >
            {t('catalog.sortLabel')}
          </label>
          <select
            id={sortSelectId}
            value={filters.sort}
            onChange={(e) => updateFilters({ sort: e.target.value })}
            className="min-h-[44px] rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
          >
            <option value="featured">{t('catalog.sortOptions.featured')}</option>
            <option value="price_asc">{t('catalog.sortOptions.price_asc')}</option>
            <option value="price_desc">{t('catalog.sortOptions.price_desc')}</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() =>
                updateFilters({
                  [chip.key]: chip.key === 'printer' || chip.key === 'search' ? '' : 'all',
                })
              }
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-hairline bg-rose-soft px-2.5 py-1 text-xs font-medium text-ink hover:bg-rose-tint cursor-pointer"
            >
              <span>{chip.label}</span>
              <Icon icon={X} size={13} />
            </button>
          ))}
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 rounded-[8px] border border-hairline bg-surface p-5">
          <FilterSidebar
            filters={filters}
            onChange={updateFilters}
            onReset={resetAllFilters}
          />
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 rounded-[8px] border border-hairline bg-surface-subtle animate-pulse"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-[8px] border border-hairline bg-surface p-10 text-center">
              <h2 className="text-lg font-semibold text-ink">
                {t('catalog.emptyTitle')}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">{t('catalog.emptyCopy')}</p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={resetAllFilters}
              >
                {t('catalog.resetFilters')}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <ModalDialog
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        title={t('catalog.filtersTitle')}
        titleId={filterDialogTitleId}
        variant="drawer-start"
        footer={
          <Button
            variant="primary"
            className="w-full"
            onClick={() => setMobileFilterOpen(false)}
          >
            {t('catalog.applyFilters')}
          </Button>
        }
      >
        <FilterSidebar
          filters={filters}
          onChange={(patch) => {
            updateFilters(patch);
          }}
          onReset={() => {
            resetAllFilters();
            setMobileFilterOpen(false);
          }}
        />
      </ModalDialog>
    </div>
  );
}
