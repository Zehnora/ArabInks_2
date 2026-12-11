import { useLocale } from '../../context/LocaleContext.jsx';
import { buildHashUrl } from '../../utils/router.js';

export function Footer({ onOpenMpsModal }) {
  const { t, locale } = useLocale();

  return (
    <footer className="mt-auto border-t border-hairline bg-contrast text-contrast-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-accent text-accent-ink text-xs font-bold tabular-nums"
                aria-hidden="true"
              >
                AI
              </span>
              <span className="heading-tight text-sm font-bold uppercase tracking-tight">
                {t('brand.name')}
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-contrast-muted">
              {t('footer.aboutTitle')}
            </p>
            <p className="text-sm leading-relaxed text-contrast-muted">
              {t('footer.aboutCopy')}
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-contrast-muted">
              {t('footer.catalogCol')}
            </h2>
            <ul className="space-y-1.5 text-sm">
              {[
                { slug: 'printers', labelKey: 'Printers', ar: 'الطابعات' },
                { slug: 'ink-toner', labelKey: 'Ink & Toner', ar: 'الأحبار والتونر' },
                { slug: 'computing', labelKey: 'Laptops & Desktops', ar: 'الحواسيب المحمولة والمكتبية' },
                { slug: 'scanners', labelKey: 'Scanners', ar: 'الماسحات الضوئية' },
                { slug: 'stationery', labelKey: 'Stationery', ar: 'القرطاسية والورق' },
              ].map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={buildHashUrl('/catalog', { category: cat.slug })}
                    className="inline-flex min-h-[36px] items-center text-contrast-ink/90 hover:text-contrast-ink hover:underline"
                  >
                    {locale === 'ar' ? cat.ar : cat.labelKey}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-contrast-muted">
              {t('footer.enterpriseCol')}
            </h2>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenMpsModal}
                  className="inline-flex min-h-[36px] items-center text-start text-contrast-ink/90 hover:text-contrast-ink hover:underline cursor-pointer"
                >
                  {t('footer.mpsLink')}
                </button>
              </li>
              <li>
                <a
                  href={buildHashUrl('/catalog', { category: 'refurbished' })}
                  className="inline-flex min-h-[36px] items-center text-contrast-ink/90 hover:text-contrast-ink hover:underline"
                >
                  {t('footer.refurbishedLink')}
                </a>
              </li>
              <li>
                <a
                  href={buildHashUrl('/catalog', { category: 'ink-toner' })}
                  className="inline-flex min-h-[36px] items-center text-contrast-ink/90 hover:text-contrast-ink hover:underline"
                >
                  {t('footer.bulkLink')}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-sm text-contrast-muted">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-contrast-muted">
              {t('footer.hqCol')}
            </h2>
            <p>{t('footer.hqRiyadh')}</p>
            <p>{t('footer.hqJeddah')}</p>
            <p>{t('footer.hqDammam')}</p>
            <p className="pt-2 text-xs tabular-nums text-contrast-ink">
              {t('footer.crNote')}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-contrast-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.rights')}</p>
          <p>{t('footer.vatNote')}</p>
        </div>
      </div>
    </footer>
  );
}
