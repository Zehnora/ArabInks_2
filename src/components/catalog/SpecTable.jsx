import { useLocale } from '../../context/LocaleContext.jsx';

export function SpecTable({ specs = [], caption }) {
  const { t, pick } = useLocale();

  if (!specs.length) return null;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={caption || t('product.specsTitle')}
      className="overflow-x-auto rounded-[8px] border border-hairline bg-surface"
    >
      <table className="w-full border-collapse text-start text-sm">
        <caption className="visually-hidden">
          {caption || t('product.specsTitle')}
        </caption>
        <thead>
          <tr className="border-b border-hairline bg-surface-subtle text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <th scope="col" className="px-4 py-3 text-start w-2/5">
              {t('product.specColumn')}
            </th>
            <th scope="col" className="px-4 py-3 text-start">
              {t('product.valueColumn')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline">
          {specs.map((row, idx) => (
            <tr key={idx} className="hover:bg-surface-subtle/60">
              <th
                scope="row"
                className="px-4 py-3.5 text-start font-medium text-ink-muted align-top"
              >
                {pick(row, 'key')}
              </th>
              <td className="px-4 py-3.5 text-start font-medium text-ink tabular-nums align-top">
                {pick(row, 'val')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
