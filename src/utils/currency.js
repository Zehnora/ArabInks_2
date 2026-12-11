/**
 * Multi-currency conversion & formatting utilities
 * Base prices are stored in SAR.
 */
export const CURRENCY_RATES = {
  SAR: 1,
  USD: 0.27,
  AED: 0.98,
};

export const FREE_SHIPPING_THRESHOLD_SAR = 300;
export const STANDARD_SHIPPING_SAR = 28;
export const COD_HANDLING_FEE_SAR = 15;
export const SAUDI_VAT_RATE = 0.15;

export function convertFromSar(amountSar, currency = 'SAR') {
  const rate = CURRENCY_RATES[currency] ?? 1;
  return Number(amountSar || 0) * rate;
}

export function formatCurrency(amountSar, currency = 'SAR', locale = 'en') {
  const converted = convertFromSar(amountSar, currency);
  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);

  if (currency === 'USD') {
    return `$${formattedNumber}`;
  }
  if (currency === 'AED') {
    return locale === 'ar' ? `${formattedNumber} د.إ` : `AED ${formattedNumber}`;
  }
  return locale === 'ar' ? `${formattedNumber} ر.س` : `SAR ${formattedNumber}`;
}
