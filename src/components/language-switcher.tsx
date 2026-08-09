"use client";

import {useLocale, useTranslations} from "next-intl";
import {usePathname} from "@/i18n/navigation";
import type {Locale} from "@/i18n/routing";

const localeLabels: Array<{locale: Locale; label: string}> = [
  {locale: "en", label: "EN"},
  {locale: "es", label: "ES"},
  {locale: "fr", label: "FR"}
];

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("navigation");

  return (
    <nav aria-label={t("language")} className="flex items-center rounded-full border border-[var(--divider)] bg-[var(--surface)] p-1">
      {localeLabels.map(({locale, label}) => (
        <a
          key={locale}
          href={locale === "en" ? pathname : `/${locale}${pathname === "/" ? "" : pathname}`}
          hrefLang={locale}
          aria-current={currentLocale === locale ? "page" : undefined}
          className="grid min-h-9 min-w-9 place-items-center rounded-full px-2 text-xs font-semibold text-[var(--ink-secondary)] transition-[background-color,color] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] aria-[current=page]:bg-[var(--ink)] aria-[current=page]:text-[var(--canvas)]"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
