import { useLocale } from '../../context/LocaleContext.jsx';

export function Icon({ icon: LucideIcon, size = 18, className = '', directional = false, ...rest }) {
  const { isRtl } = useLocale();
  if (!LucideIcon) return null;

  const flipClass = directional && isRtl ? '-scale-x-100' : '';
  return (
    <LucideIcon
      size={size}
      strokeWidth={1.5}
      aria-hidden="true"
      className={`shrink-0 ${flipClass} ${className}`.trim()}
      {...rest}
    />
  );
}
