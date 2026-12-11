import { useEffect, useId, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { listCategories } from '../../api/catalogService.js';
import { searchProducts } from '../../api/productService.js';
import { useCart } from '../../context/CartContext.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { buildHashUrl, navigateTo } from '../../utils/router.js';
import { Icon } from '../ui/Icon.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';

export function Header({
  currentRoute,
  onOpenUtilitySidebar,
  onOpenMpsModal,
}) {
  const { locale, t, pick } = useLocale();
  const { totalCount, openCart } = useCart();

  const [categories, setCategories] = useState([]);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredCatSlug, setHoveredCatSlug] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  const headerRef = useRef(null);
  const megaContainerRef = useRef(null);
  const searchBoxRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const megaPanelId = useId();
  const searchListId = useId();

  useEffect(() => {
    listCategories().then((res) => {
      setCategories(res.results || []);
    });
  }, []);

  // Close popovers on route navigation (external hashchange event) or outside click
  useEffect(() => {
    const onNav = () => {
      setMegaOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener('hashchange', onNav);
    return () => window.removeEventListener('hashchange', onNav);
  }, []);

  useEffect(() => {
    function handleOutside(e) {
      if (megaContainerRef.current && !megaContainerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
      const inDesktopSearch = searchBoxRef.current?.contains(e.target);
      const inMobileSearch = mobileSearchRef.current?.contains(e.target);
      if (!inDesktopSearch && !inMobileSearch) {
        setSearchOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Predictive search effect
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return undefined;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setSearching(true);
      const res = await searchProducts(trimmed, 6);
      if (!cancelled) {
        setSearchResults(res.results || []);
        setSearching(false);
      }
    }, 90);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const handleSearchInputChange = (nextVal) => {
    setSearchQuery(nextVal);
    if (!nextVal.trim()) {
      setSearchResults([]);
      setSearching(false);
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
    }
  };

  const activeCategorySlug =
    currentRoute.view === 'catalog' ? currentRoute.query?.category || '' : '';

  const handleCategoryClick = (cat) => {
    setMegaOpen(false);
    if (cat.is_service) {
      onOpenMpsModal();
      return;
    }
    navigateTo('/catalog', { category: cat.slug });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigateTo('/catalog', q ? { search: q } : {});
  };

  const primaryInlineCategories = categories.slice(0, 4);
  const activeMegaCat =
    categories.find((c) => c.slug === hoveredCatSlug) || categories[0] || null;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-hairline bg-surface/95 backdrop-blur-sm"
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 start-2 z-50 rounded-[6px] bg-contrast px-4 py-2 text-sm font-medium text-contrast-ink"
      >
        {t('a11y.skipToContent')}
      </a>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#/"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-ink no-underline shrink-0"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-contrast text-contrast-ink text-xs font-bold tracking-tight tabular-nums"
              aria-hidden="true"
            >
              AI
            </span>
            <span className="heading-tight text-sm sm:text-base font-bold tracking-tight uppercase">
              {t('brand.name')}
            </span>
          </a>

          {/* Zone 2: Category Navigation (Desktop) */}
          <nav
            ref={megaContainerRef}
            aria-label={t('a11y.primaryNav')}
            className="relative hidden lg:flex items-center gap-1"
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls={megaPanelId}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                megaOpen
                  ? 'bg-rose-soft text-ink'
                  : 'text-ink hover:bg-surface-subtle'
              }`}
            >
              <span>{t('header.categoriesLabel')}</span>
              <Icon
                icon={ChevronDown}
                size={15}
                className={`transition-transform duration-150 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {primaryInlineCategories.map((cat) => {
              const isCurrent = activeCategorySlug === cat.slug;
              return (
                <a
                  key={cat.slug}
                  href={buildHashUrl('/catalog', { category: cat.slug })}
                  aria-current={isCurrent ? 'page' : undefined}
                  onMouseEnter={() => setHoveredCatSlug(cat.slug)}
                  className={`inline-flex min-h-[44px] items-center rounded-[6px] px-2.5 py-2 text-sm transition-colors duration-150 whitespace-nowrap ${
                    isCurrent
                      ? 'font-semibold text-ink underline decoration-2 underline-offset-8'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-subtle'
                  }`}
                >
                  {pick(cat, 'name')}
                </a>
              );
            })}

            {/* Uncluttered Mega-Panel */}
            {megaOpen ? (
              <div
                id={megaPanelId}
                className="absolute top-full start-0 z-50 mt-2 w-[min(92vw,760px)] rounded-[8px] border border-hairline bg-surface p-5"
              >
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-7 grid grid-cols-2 gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onMouseEnter={() => setHoveredCatSlug(cat.slug)}
                        onFocus={() => setHoveredCatSlug(cat.slug)}
                        onClick={() => handleCategoryClick(cat)}
                        className="flex min-h-[44px] items-center justify-between gap-2 rounded-[6px] px-3 py-2 text-start text-sm hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
                      >
                        <span className="font-medium text-ink">
                          {pick(cat, 'name')}
                        </span>
                        <span className="tabular-nums text-xs text-ink-muted">
                          {cat.is_service ? t('home.serviceLabel') : cat.product_count}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="col-span-5 flex flex-col justify-between rounded-[6px] border border-hairline bg-surface-subtle p-4">
                    {activeMegaCat ? (
                      <>
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted tabular-nums">
                            {activeMegaCat.code}
                          </div>
                          <div className="mt-1 text-base font-semibold text-ink">
                            {pick(activeMegaCat, 'name')}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            {pick(activeMegaCat, 'subtitle')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCategoryClick(activeMegaCat)}
                          className="mt-4 inline-flex min-h-[44px] items-center justify-between gap-2 rounded-[6px] bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover transition-colors duration-150 cursor-pointer"
                        >
                          <span>
                            {activeMegaCat.is_service
                              ? t('home.mpsCta')
                              : t('header.allProducts')}
                          </span>
                          <Icon icon={ChevronRight} size={15} directional />
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </nav>

          {/* Zone 3: Predictive Search Bar (Desktop inline) */}
          <div ref={searchBoxRef} className="relative hidden md:block flex-1 max-w-md">
            <search>
              <form onSubmit={handleSearchSubmit} className="relative">
                <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-ink-muted">
                  <Icon icon={Search} size={16} />
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchInputChange(e.target.value)}
                  onFocus={() => {
                    if (searchQuery.trim()) setSearchOpen(true);
                  }}
                  placeholder={t('header.searchPlaceholder')}
                  aria-label={t('header.searchPlaceholder')}
                  aria-expanded={searchOpen && Boolean(searchQuery.trim())}
                  aria-controls={searchListId}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                  className="h-11 w-full rounded-[6px] border border-hairline-strong bg-surface ps-10 pe-9 text-sm text-ink placeholder:text-ink-muted/75 focus:border-ink focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => handleSearchInputChange('')}
                    aria-label={t('a11y.closeDialog')}
                    className="absolute inset-y-0 end-1 flex w-9 items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <Icon icon={X} size={15} />
                  </button>
                ) : null}
              </form>
            </search>

            {/* Live Predictive Dropdown */}
            {searchOpen && searchQuery.trim() ? (
              <div
                id={searchListId}
                className="absolute top-full inset-x-0 z-50 mt-1.5 overflow-hidden rounded-[8px] border border-hairline bg-surface"
              >
                <div className="border-b border-hairline bg-surface-subtle px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  {t('header.searchResultsHeading')}
                </div>
                {searching ? (
                  <div className="px-4 py-4 text-sm text-ink-muted">...</div>
                ) : searchResults.length === 0 ? (
                  <div className="px-4 py-4 text-sm text-ink-muted">
                    {t('header.searchNoResults')}
                  </div>
                ) : (
                  <ul className="divide-y divide-hairline max-h-80 overflow-y-auto">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            navigateTo(`/product/${item.slug}`);
                          }}
                          className="flex w-full min-h-[48px] items-center justify-between gap-3 px-4 py-2.5 text-start hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-ink truncate">
                              {pick(item, 'name')}
                            </div>
                            <div className="text-xs text-ink-muted tabular-nums truncate">
                              {item.brand} • {item.sku}
                            </div>
                          </div>
                          <PriceDisplay amountSar={item.price_sar} size="sm" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {searchResults.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigateTo('/catalog', { search: searchQuery.trim() });
                    }}
                    className="flex w-full min-h-[44px] items-center justify-between border-t border-hairline bg-surface-subtle px-4 py-2 text-xs font-semibold text-ink hover:bg-rose-soft transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t('header.viewAllResults')}</span>
                    <Icon icon={ChevronRight} size={15} directional />
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Zone 4: Right Action Cluster (Cart + Extending Utility Sidebar Trigger) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`${t('a11y.openCart')} (${totalCount})`}
              className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[6px] border border-hairline bg-surface px-3 text-sm font-medium text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
            >
              <Icon icon={ShoppingBag} size={18} />
              <span className="hidden sm:inline">{t('header.cartCountLabel')}</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-[4px] bg-accent px-1.5 text-xs font-semibold text-accent-ink tabular-nums">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenUtilitySidebar}
              aria-label={t('a11y.openUtilitySidebar')}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[6px] border border-hairline bg-surface px-3 text-sm font-medium text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
            >
              <Icon icon={SlidersHorizontal} size={18} />
              <span className="hidden xl:inline">{locale === 'ar' ? 'التفضيلات' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Predictive Search Row (< md, keeps 375px viewport zero-clutter and immediately searchable) */}
        <div ref={mobileSearchRef} className="pb-3 md:hidden">
          <search>
            <form onSubmit={handleSearchSubmit} className="relative">
              <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-ink-muted">
                <Icon icon={Search} size={16} />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchInputChange(e.target.value)}
                onFocus={() => {
                  if (searchQuery.trim()) setSearchOpen(true);
                }}
                placeholder={t('header.searchPlaceholder')}
                aria-label={t('header.searchPlaceholder')}
                enterKeyHint="search"
                className="h-11 w-full rounded-[6px] border border-hairline-strong bg-surface ps-10 pe-9 text-sm text-ink placeholder:text-ink-muted/75 focus:border-ink focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => handleSearchInputChange('')}
                  aria-label={t('a11y.closeDialog')}
                  className="absolute inset-y-0 end-1 flex w-9 items-center justify-center text-ink-muted cursor-pointer"
                >
                  <Icon icon={X} size={15} />
                </button>
              ) : null}
            </form>
          </search>

          {searchOpen && searchQuery.trim() ? (
            <div className="mt-1.5 overflow-hidden rounded-[8px] border border-hairline bg-surface">
              {searchResults.length === 0 && !searching ? (
                <div className="px-4 py-3 text-sm text-ink-muted">
                  {t('header.searchNoResults')}
                </div>
              ) : (
                <ul className="divide-y divide-hairline max-h-64 overflow-y-auto">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigateTo(`/product/${item.slug}`);
                        }}
                        className="flex w-full min-h-[44px] items-center justify-between gap-2 px-3.5 py-2.5 text-start cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink truncate">
                            {pick(item, 'name')}
                          </div>
                          <div className="text-xs text-ink-muted tabular-nums">
                            {item.sku}
                          </div>
                        </div>
                        <PriceDisplay amountSar={item.price_sar} size="sm" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
