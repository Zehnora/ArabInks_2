import { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLocale } from '../../context/LocaleContext.jsx';
import { Button } from '../ui/Button.jsx';
import { Icon } from '../ui/Icon.jsx';
import { ModalDialog } from '../ui/ModalDialog.jsx';

export function ManagedPrintModal({ open, onClose }) {
  const { t } = useLocale();
  const titleId = useId();
  const [form, setForm] = useState({
    company: '',
    contact: '',
    email: '',
    volume: 'medium',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState('');

  const handleClose = () => {
    setSubmittedRef('');
    setErrors({});
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.company.trim()) nextErrors.company = t('checkout.errors.required');
    if (!form.contact.trim()) nextErrors.contact = t('checkout.errors.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t('checkout.errors.invalidEmail');
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    const refId = `MPS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  return (
    <ModalDialog
      open={open}
      onClose={handleClose}
      title={t('mpsModal.title')}
      titleId={titleId}
      variant="center"
    >
      {submittedRef ? (
        <div className="space-y-4 py-4">
          <div className="flex items-start gap-3 rounded-[6px] border border-hairline bg-status-ok-bg p-4 text-status-ok-ink">
            <Icon icon={CheckCircle2} size={20} className="mt-0.5" />
            <div>
              <h3 className="text-base font-semibold">{t('mpsModal.successTitle')}</h3>
              <p className="mt-1 text-sm tabular-nums">
                {t('mpsModal.successCopy', { ref: submittedRef })}
              </p>
            </div>
          </div>
          <Button onClick={handleClose} variant="primary" className="w-full">
            {t('mpsModal.close')}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-ink-muted">{t('mpsModal.subtitle')}</p>

          <div>
            <label htmlFor="mps-company" className="mb-1.5 block text-sm font-medium text-ink">
              {t('mpsModal.company')} *
            </label>
            <input
              id="mps-company"
              type="text"
              required
              value={form.company}
              onChange={(e) => {
                setForm({ ...form, company: e.target.value });
                if (errors.company) setErrors({ ...errors, company: '' });
              }}
              aria-invalid={Boolean(errors.company)}
              className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
            />
            {errors.company ? (
              <p className="mt-1 text-xs text-error">{errors.company}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="mps-contact" className="mb-1.5 block text-sm font-medium text-ink">
                {t('mpsModal.contact')} *
              </label>
              <input
                id="mps-contact"
                type="text"
                required
                value={form.contact}
                onChange={(e) => {
                  setForm({ ...form, contact: e.target.value });
                  if (errors.contact) setErrors({ ...errors, contact: '' });
                }}
                aria-invalid={Boolean(errors.contact)}
                className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
              />
              {errors.contact ? (
                <p className="mt-1 text-xs text-error">{errors.contact}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="mps-email" className="mb-1.5 block text-sm font-medium text-ink">
                {t('mpsModal.email')} *
              </label>
              <input
                id="mps-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                aria-invalid={Boolean(errors.email)}
                className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3.5 text-sm text-ink"
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-error">{errors.email}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="mps-volume" className="mb-1.5 block text-sm font-medium text-ink">
              {t('mpsModal.volume')}
            </label>
            <select
              id="mps-volume"
              value={form.volume}
              onChange={(e) => setForm({ ...form, volume: e.target.value })}
              className="min-h-[44px] w-full rounded-[6px] border border-hairline-strong bg-surface px-3 text-sm text-ink"
            >
              <option value="small">{t('mpsModal.volumeOptions.small')}</option>
              <option value="medium">{t('mpsModal.volumeOptions.medium')}</option>
              <option value="enterprise">{t('mpsModal.volumeOptions.enterprise')}</option>
            </select>
          </div>

          <div>
            <label htmlFor="mps-notes" className="mb-1.5 block text-sm font-medium text-ink">
              {t('mpsModal.notes')}
            </label>
            <textarea
              id="mps-notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-[6px] border border-hairline-strong bg-surface p-3 text-sm text-ink"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            {t('mpsModal.submit')}
          </Button>
        </form>
      )}
    </ModalDialog>
  );
}
