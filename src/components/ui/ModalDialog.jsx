import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext.jsx';
import { Icon } from './Icon.jsx';

/**
 * Accessible top-layer native <dialog> wrapper supporting modal dialogs
 * and logical-direction slide-over drawers (inline-end / inline-start).
 */
export function ModalDialog({
  open,
  onClose,
  title,
  titleId,
  variant = 'drawer-end', // 'drawer-end' | 'drawer-start' | 'center'
  widthClass = 'w-full max-w-[440px]',
  children,
  footer = null,
}) {
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const { t } = useLocale();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isDrawerEnd = variant === 'drawer-end';
  const isDrawerStart = variant === 'drawer-start';
  const isCenter = variant === 'center';

  const dialogPositionClass = isDrawerEnd
    ? `m-0 ms-auto h-dvh max-h-dvh ${widthClass} border-s border-hairline`
    : isDrawerStart
      ? `m-0 me-auto h-dvh max-h-dvh ${widthClass} border-e border-hairline`
      : `m-auto w-[calc(100vw-2rem)] max-w-xl max-h-[88dvh] rounded-[8px] border border-hairline`;

  const dataDrawerAttr = isDrawerEnd ? 'end' : isDrawerStart ? 'start' : undefined;

  const isOutsideRect = (e, el) => {
    const r = el.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  return (
    <dialog
      ref={dialogRef}
      data-drawer={dataDrawerAttr}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        if (!dialogRef.current) return;
        pressedOutsideRef.current = isOutsideRect(e, dialogRef.current);
      }}
      onPointerUp={(e) => {
        if (!dialogRef.current) return;
        if (pressedOutsideRef.current && isOutsideRect(e, dialogRef.current)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className={`bg-surface text-ink p-0 shadow-none backdrop:bg-black/50 ${dialogPositionClass}`.trim()}
    >
      <div className={`flex h-full flex-col ${isCenter ? 'max-h-[88dvh]' : ''}`}>
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4">
          <h2 id={titleId} className="text-base font-semibold text-ink">
            {title}
          </h2>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={t('a11y.closeDialog')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-hairline bg-surface text-ink hover:bg-surface-subtle transition-colors duration-150 cursor-pointer"
          >
            <Icon icon={X} size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>

        {footer ? (
          <div className="border-t border-hairline bg-surface px-5 py-4">{footer}</div>
        ) : null}
      </div>
    </dialog>
  );
}
