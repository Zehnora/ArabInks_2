import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ar } from '../i18n/ar.js';
import { en } from '../i18n/en.js';

const LOCALE_STORAGE_KEY = 'arab_inks_locale';
const DICTIONARIES = { en, ar };

const LocaleContext = createContext(null);

function getInitialLocale() {
  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Fallback cleanly
  }
  return 'en';
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const isRtl = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title =
      locale === 'ar'
        ? 'أراب إنكس — حلول الطباعة الاحترافية وأجهزة تقنية المعلومات'
        : 'Arab Inks — Printing Solutions & Enterprise IT Hardware';
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage failures
    }
  }, [locale, dir]);

  const setLocale = useCallback((next) => {
    if (next === 'en' || next === 'ar') {
      setLocaleState(next);
    }
  }, []);

  const t = useCallback(
    (path, replacements = {}) => {
      const dict = DICTIONARIES[locale] || en;
      const parts = path.split('.');
      let value = dict;
      for (const part of parts) {
        if (value && typeof value === 'object' && part in value) {
          value = value[part];
        } else {
          value = undefined;
          break;
        }
      }
      if (typeof value !== 'string') return path;
      return Object.entries(replacements).reduce(
        (acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)),
        value
      );
    },
    [locale]
  );

  const pick = useCallback(
    (obj, baseKey) => {
      if (!obj) return '';
      return obj[`${baseKey}_${locale}`] ?? obj[`${baseKey}_en`] ?? '';
    },
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, dir, isRtl, setLocale, t, pick }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
