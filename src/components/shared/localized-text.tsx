"use client";

import * as React from "react";
import { useLocale } from "@/hooks/use-locale";
import type { TranslationKey } from "@/lib/i18n";

interface LocalizedTextProps {
  k: TranslationKey;
  className?: string;
}

export function LocalizedText({
  k,
  className,
}: LocalizedTextProps): React.JSX.Element {
  const { t } = useLocale();
  return <span className={className}>{t(k)}</span>;
}
