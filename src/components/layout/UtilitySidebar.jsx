import { useEffect, useId, useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Package,
  Settings2,
  UserCheck,
} from 'lucide-react';
import { listCategories } from '../../api/catalogService.js';
import { listMockOrders } from '../../api/orderService.js';
import { useCurrency } from '../../context/CurrencyContext.jsx';
import { useLocale } from '../../context/LocaleContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { navigateTo } from '../../utils/router.js';
import { Badge } from '../ui/Badge.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';
import { ModalDialog } from '../ui/ModalDialog.jsx';
import { PriceDisplay } from '../ui/PriceDisplay.jsx';

const THEME_PREVIEWS = [
  {
    id: 'light-1',
    swatches: ['#FFFFFF', '#FFCAD4', '#B0D0D3', '#C08497', '#3D3A4B'],
  },
  {
    id: 'light-2',
    swatches: ['#FAFAFA', '#FFFFFF', '#F1F3F5', '#183B56', '#111827'],
  },
  {
    id: 'dark',
    swatches: ['#0E0D12', '#1A1824', '#3D3A4B', '#FFCAD4', '#B0D0D3'],
  },
];

const PREFS_KEY = 'arab_inks_store_prefs';

function readPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Fallback
  }
  return { defaultCity: 'Riyadh', includeVatPdf: true, buyerMode: 'b2b' };
}

export function UtilitySidebar({ open, onClose, onOpenMpsModal }) {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t, pick } = useLocale();
  const { currency, setCurrency, currencies } = useCurrency();

  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [prefs, setPrefs] = useState(readPrefs);

  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    listCategories().then((res) => setCategories(res.results || []));
    listMockOrders().then((res) => setOrders(res.results || []));
  }, [open]);

  const updatePref = (patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const buyerCard = prefs.buyerMode === 'b2b' ? 'b2bCard' : 'b2cCard';

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={t('sidebar.title')}
      titleId={titleId}
      variant="drawer-end"
      widthClass="w-full max-w-[420px]"
    >
      <div className="space-y-6">
        {/* Mobile Navigation Directory (< lg) */}
        <section className="lg:hidden border-b border-hairline pb-5">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t('sidebar.navigationSection')}
          </h3>
          <div className="grid grid-cols-1 gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  onClose();
                  if (cat.is_service) {
                    onOpenMpsModal();
                  } else {
                    navigateTo('/catalog', { category: cat.slug });
                  }
                }}
                className="flex min-h-[44px] items-center justify-between rounded-[6px] border border-hairline bg-surface px-3.5 py-2 text-start text-sm font-medium text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
              >
                <span>{pick(cat, 'name')}</span>
                <Icon icon={ChevronRight} size={16} directional className="text-ink-muted" />
              </button>
            ))}
          </div>
        </section>

        {/* Appearance / 3-Theme Switcher */}
        <section>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t('sidebar.appearanceSection')}
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {THEME_PREVIEWS.map((item) => {
              const selected = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTheme(item.id)}
                  className={`flex min-h-[48px] items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2.5 text-start transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'border-ink bg-rose-soft font-semibold'
                      : 'border-hairline bg-surface hover:bg-surface-subtle'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-1 rtl:space-x-reverse" aria-hidden="true">
                      {item.swatches.map((hex, i) => (
                        <span
                          key={i}
                          className="h-4 w-4 rounded-[3px] border border-hairline-strong"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-ink">
                      {t(`sidebar.themes.${item.id}`)}
                    </span>
                  </div>
                  {selected ? <Icon icon={Check} size={16} className="text-ink" /> : null}
                </button>
              );
            })}
          </div>
        </section>

        {/* Language & Currency Row */}
        <section className="grid grid-cols-1 gap-4 border-y border-hairline py-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              <Icon icon={Globe} size={14} />
              <span>{t('sidebar.languageSection')}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'ar', label: 'العربية' },
              ].map((opt) => {
                const active = locale === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLocale(opt.code)}
                    className={`min-h-[44px] rounded-[6px] border px-3 text-sm transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'border-transparent bg-accent font-semibold text-accent-ink'
                        : 'border-hairline bg-surface text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {t('sidebar.currencySection')}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {currencies.map((code) => {
                const active = currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCurrency(code)}
                    className={`min-h-[44px] rounded-[6px] border px-3 text-sm tabular-nums transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'border-transparent bg-accent font-semibold text-accent-ink'
                        : 'border-hairline bg-surface text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Lightweight Account / Orders / Preferences Demo Views */}
        <section>
          <div className="mb-4 grid grid-cols-3 gap-1 rounded-[6px] border border-hairline bg-surface-subtle p-1">
            {[
              { id: 'profile', icon: UserCheck },
              { id: 'orders', icon: Package },
              { id: 'preferences', icon: Settings2 },
            ].map((tab) => {
              const isCurrent = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-[4px] px-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isCurrent
                      ? 'bg-surface text-ink font-semibold border border-hairline'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Icon icon={tab.icon} size={14} />
                  <span className="truncate">{t(`sidebar.tabs.${tab.id}`)}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'profile' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ink-muted">
                  {t('sidebar.buyerModeLabel')}
                </span>
                <div className="inline-flex rounded-[6px] border border-hairline bg-surface-subtle p-0.5">
                  {['b2b', 'b2c'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updatePref({ buyerMode: mode })}
                      className={`min-h-[36px] rounded-[4px] px-2.5 text-xs font-medium cursor-pointer ${
                        prefs.buyerMode === mode
                          ? 'bg-surface text-ink font-semibold'
                          : 'text-ink-muted'
                      }`}
                    >
                      {t(`sidebar.buyerModes.${mode}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[6px] border border-hairline bg-surface-subtle p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold text-sm text-ink">
                    {t(`sidebar.${buyerCard}.name`)}
                  </div>
                  <Badge tone={prefs.buyerMode === 'b2b' ? 'cool' : 'neutral'}>
                    {t(`sidebar.buyerModes.${prefs.buyerMode}`)}
                  </Badge>
                </div>
                <div className="text-sm text-ink-muted">
                  {t(`sidebar.${buyerCard}.company`)}
                </div>
                <div className="text-xs text-ink-muted tabular-nums">
                  {t(`sidebar.${buyerCard}.vat`)}
                </div>
                <div className="pt-2 border-t border-hairline text-xs font-medium text-ink">
                  {t(`sidebar.${buyerCard}.tier`)}
                </div>
              </div>

              <Button
                variant="secondary"
                className="w-full justify-between"
                onClick={() => {
                  onClose();
                  onOpenMpsModal();
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon icon={Building2} size={16} />
                  <span>{t('sidebar.mpsShortcut')}</span>
                </span>
                <Icon icon={ChevronRight} size={16} directional />
              </Button>
            </div>
          ) : null}

          {activeTab === 'orders' ? (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <p className="text-sm text-ink-muted">{t('sidebar.ordersEmpty')}</p>
              ) : (
                orders.map((ord) => {
                  const expanded = expandedOrderId === ord.id;
                  const statusTone =
                    ord.status === 'delivered'
                      ? 'cool'
                      : ord.status === 'processing'
                        ? 'rose'
                        : 'neutral';
                  return (
                    <div
                      key={ord.id}
                      className="rounded-[6px] border border-hairline bg-surface"
                    >
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setExpandedOrderId(expanded ? null : ord.id)
                        }
                        className="flex w-full min-h-[48px] items-center justify-between gap-3 p-3.5 text-start hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-ink tabular-nums">
                              {ord.reference_id}
                            </span>
                            <Badge tone={statusTone}>
                              {t(`sidebar.orderStatusMap.${ord.status}`)}
                            </Badge>
                          </div>
                          <div className="text-xs text-ink-muted tabular-nums">
                            {ord.created_at} •{' '}
                            {t('sidebar.orderItemsLabel', {
                              count: ord.items?.length || 0,
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <PriceDisplay amountSar={ord.total_sar} size="sm" />
                          <Icon
                            icon={ChevronDown}
                            size={15}
                            className={`text-ink-muted transition-transform duration-150 ${
                              expanded ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {expanded ? (
                        <div className="border-t border-hairline bg-surface-subtle px-3.5 py-3 space-y-2">
                          {(ord.items || []).map((line, idx) => (
                            <div
                              key={idx}
                              className="flex items-start justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <div className="font-medium text-ink">
                                  {pick(line, 'name') || line.name_en}
                                </div>
                                <div className="text-ink-muted tabular-nums">
                                  {line.sku} × {line.qty}
                                </div>
                              </div>
                              <PriceDisplay
                                amountSar={line.unit_price_sar * line.qty}
                                size="sm"
                              />
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })
              )}
            </div>
          ) : null}

          {activeTab === 'preferences' ? (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="prefs-city"
                  className="mb-1.5 block text-xs font-medium text-ink-muted"
                >
                  {t('sidebar.prefsCityLabel')}
                </label>
                <select
                  id="prefs-city"
                  value={prefs.defaultCity}
                  onChange={(e) => updatePref({ defaultCity: e.target.value })}
                  className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
                >
                  {['Riyadh', 'Jeddah', 'Dammam', 'Khobar', 'Makkah', 'Madinah'].map(
                    (cityKey) => (
                      <option key={cityKey} value={cityKey}>
                        {t(`checkout.cities.${cityKey}`)}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="flex items-start gap-3 rounded-[6px] border border-hairline bg-surface-subtle p-3.5">
                <input
                  id="prefs-vat"
                  type="checkbox"
                  checked={prefs.includeVatPdf}
                  onChange={(e) => updatePref({ includeVatPdf: e.target.checked })}
                  className="mt-1 h-5 w-5 rounded border-hairline-strong"
                />
                <label htmlFor="prefs-vat" className="text-sm text-ink cursor-pointer">
                  {t('sidebar.prefsVatLabel')}
                </label>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </ModalDialog>
  );
}
