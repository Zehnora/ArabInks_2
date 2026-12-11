import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { formatCurrency } from '../utils/currency.js';
import { useLocale } from './LocaleContext.jsx';

const CURRENCY_STORAGE_KEY = 'arab_inks_currency';
const VALID_CURRENCIES = ['SAR', 'USD', 'AED'];

const CurrencyContext = createContext(null);

function getInitialCurrency() {
  try {
    const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved && VALID_CURRENCIES.includes(saved)) {
      return saved;
    }
  } catch {
    // Fallback cleanly
  }
  return 'SAR';
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(getInitialCurrency);
  const { locale } = useLocale();

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const setCurrency = useCallback((next) => {
    if (VALID_CURRENCIES.includes(next)) {
      setCurrencyState(next);
    }
  }, []);

  const formatPrice = useCallback(
    (amountSar) => formatCurrency(amountSar, currency, locale),
    [currency, locale]
  );

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, currencies: VALID_CURRENCIES, formatPrice }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
