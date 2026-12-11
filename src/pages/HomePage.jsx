import { useEffect, useState } from 'react';
import { ArrowRight, Check, Layers, ShieldCheck } from 'lucide-react';
import {
  listCategories,
  listDeals,
  listFeatured,
  listTrending,
} from '../api/catalogService.js';
import { InkFinderBar } from '../components/catalog/InkFinderBar.jsx';
import { ProductCard } from '../components/catalog/ProductCard.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Icon } from '../components/ui/Icon.jsx';
import { useLocale } from '../context/LocaleContext.jsx';
import { EDITORIAL_MEDIA } from '../data/mediaConfig.js';
import { buildHashUrl, navigateTo } from '../utils/router.js';

export function HomePage({ onOpenMpsModal }) {
  const { locale, t, pick } = useLocale();
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [deals, setDeals] = useState([]);
  const [trending, setTrending] = useState([]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [mpsImgFailed, setMpsImgFailed] = useState(false);

  useEffect(() => {
    listCategories().then((res) => setCategories(res.results || []));
    listFeatured().then((res) => setFeatured(res.results || []));
    listDeals().then((res) => setDeals(res.results || []));
    listTrending().then((res) => setTrending(res.results || []));
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. Editorial Hero + Quick Ink & Toner Finder */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center rounded-[4px] border border-hairline bg-surface-subtle px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t('hero.eyebrow')}
              </div>

              <h1 className="text-3xl font-semibold leading-[1.15] text-ink sm:text-5xl">
                {t('hero.headline')}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {t('hero.subcopy')}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button href="#/catalog" variant="primary" size="lg">
                  <span>{t('hero.primaryCta')}</span>
                  <Icon icon={ArrowRight} size={18} directional />
                </Button>
                <Button onClick={onOpenMpsModal} variant="secondary" size="lg">
                  {t('hero.secondaryCta')}
                </Button>
              </div>

              {/* 3 Factual Hardware Specifications */}
              <dl className="grid grid-cols-3 gap-4 border-t border-hairline pt-6">
                <div>
                  <dt className="text-xs text-ink-muted">{t('hero.metric1Label')}</dt>
                  <dd className="mt-1 text-lg sm:text-xl font-semibold text-ink tabular-nums">
                    {t('hero.metric1Value')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">{t('hero.metric2Label')}</dt>
                  <dd className="mt-1 text-lg sm:text-xl font-semibold text-ink tabular-nums">
                    {t('hero.metric2Value')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">{t('hero.metric3Label')}</dt>
                  <dd className="mt-1 text-lg sm:text-xl font-semibold text-ink tabular-nums">
                    {t('hero.metric3Value')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[8px] border border-hairline bg-surface-subtle">
                {!heroImgFailed ? (
                  <img
                    src={EDITORIAL_MEDIA.HERO_WORKSTATION.url}
                    alt={
                      locale === 'ar'
                        ? EDITORIAL_MEDIA.HERO_WORKSTATION.altAr
                        : EDITORIAL_MEDIA.HERO_WORKSTATION.altEn
                    }
                    fetchPriority="high"
                    onError={() => setHeroImgFailed(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center p-8 text-sm text-ink-muted">
                    ARAB INKS — ENTERPRISE HARDWARE
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-hairline bg-surface px-4 py-3 text-xs text-ink-muted">
                  <span className="font-semibold uppercase tracking-wider text-ink">
                    {t('brand.name')}
                  </span>
                  <span className="tabular-nums">RIYADH • JEDDAH • DAMMAM</span>
                </div>
              </div>
            </div>
          </div>

          <InkFinderBar className="mt-10" />
        </div>
      </section>

      {/* 2. Curated Categories Grid */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {t('home.categoriesEyebrow')}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
              {t('home.categoriesTitle')}
            </h2>
          </div>
          <a
            href="#/catalog"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
          >
            <span>{t('home.categoriesAction')}</span>
            <Icon icon={ArrowRight} size={16} directional />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => {
            const isWide = idx === 0 || idx === 1;
            const spanClass = cat.is_service
              ? 'sm:col-span-2 lg:col-span-4'
              : isWide
                ? 'lg:col-span-2'
                : '';
            const handleClick = (e) => {
              if (cat.is_service) {
                e.preventDefault();
                onOpenMpsModal();
              }
            };
            return (
              <a
                key={cat.slug}
                href={
                  cat.is_service
                    ? '#/'
                    : buildHashUrl('/catalog', { category: cat.slug })
                }
                onClick={handleClick}
                className={`group flex flex-col justify-between rounded-[8px] border border-hairline bg-surface p-5 transition-colors duration-150 hover:border-hairline-strong hover:bg-surface-subtle ${spanClass}`.trim()}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted tabular-nums">
                    {cat.code}
                  </span>
                  <Badge tone={cat.is_service ? 'rose' : 'neutral'}>
                    {cat.is_service
                      ? t('home.serviceLabel')
                      : `${cat.product_count} ${t('home.itemsSuffix')}`}
                  </Badge>
                </div>

                <div className={`${cat.is_service ? 'mt-4' : 'mt-6'} flex items-end justify-between gap-4`}>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">
                      {pick(cat, 'name')}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {pick(cat, 'subtitle')}
                    </p>
                  </div>
                  <Icon
                    icon={ArrowRight}
                    size={18}
                    directional
                    className="text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Hardware & Best Sellers */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {t('home.featuredEyebrow')}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
              {t('home.featuredTitle')}
            </h2>
          </div>
          <a
            href="#/catalog"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
          >
            <span>{t('home.featuredAction')}</span>
            <Icon icon={ArrowRight} size={16} directional />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 8).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* 4. Targeted Sales / B2B Multi-Unit Bundles Strip */}
      <section className="border-y border-hairline bg-cool-soft py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-[6px] border border-hairline bg-surface text-ink">
                <Icon icon={Layers} size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {t('home.dealsEyebrow')}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                  {t('home.dealsTitle')}
                </h2>
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={() => navigateTo('/catalog', { category: 'ink-toner' })}
            >
              <span>{t('home.dealsAction')}</span>
              <Icon icon={ArrowRight} size={16} directional />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {deals.slice(0, 3).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending & Certified Refurbished Spotlight */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
          <div className="flex items-start gap-3">
            <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-[6px] border border-hairline bg-surface-subtle text-ink">
              <Icon icon={ShieldCheck} size={18} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t('home.trendingEyebrow')}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                {t('home.trendingTitle')}
              </h2>
            </div>
          </div>
          <a
            href={buildHashUrl('/catalog', { condition: 'refurbished' })}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink hover:underline"
          >
            <span>{t('home.trendingAction')}</span>
            <Icon icon={ArrowRight} size={16} directional />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trending.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* 6. Managed Printing Services Banner */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[8px] border border-hairline bg-contrast text-contrast-ink">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-contrast-muted">
                {t('home.mpsEyebrow')}
              </p>
              <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">
                {t('home.mpsTitle')}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-contrast-muted sm:text-base">
                {t('home.mpsCopy')}
              </p>

              <ul className="space-y-2.5 text-sm">
                {[t('home.mpsPoint1'), t('home.mpsPoint2'), t('home.mpsPoint3')].map(
                  (pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Icon icon={Check} size={16} className="mt-0.5 text-accent" />
                      <span>{pt}</span>
                    </li>
                  )
                )}
              </ul>

              <div className="pt-2">
                <Button onClick={onOpenMpsModal} variant="primary" size="lg">
                  <span>{t('home.mpsCta')}</span>
                  <Icon icon={ArrowRight} size={18} directional />
                </Button>
              </div>
            </div>

            <div className="border-t border-white/15 lg:border-t-0 lg:border-s lg:col-span-5">
              {!mpsImgFailed ? (
                <img
                  src={EDITORIAL_MEDIA.MANAGED_PRINT_OFFICE.url}
                  alt={
                    locale === 'ar'
                      ? EDITORIAL_MEDIA.MANAGED_PRINT_OFFICE.altAr
                      : EDITORIAL_MEDIA.MANAGED_PRINT_OFFICE.altEn
                  }
                  loading="lazy"
                  onError={() => setMpsImgFailed(true)}
                  className="h-64 w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[240px] items-center justify-center p-8 text-sm text-contrast-muted">
                  MANAGED PRINTING SERVICES
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
