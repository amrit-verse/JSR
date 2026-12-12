"use client";

import { useStorefront } from "@/components/shared/storefront-provider";
import type { Locale, TranslationKey } from "@/lib/i18n";

export interface UseLocaleReturn {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
  isHydrated: boolean;
}

export function useLocale(): UseLocaleReturn {
  const { locale, setLocale, t, isHydrated } = useStorefront();
  return { locale, setLocale, t, isHydrated };
}
