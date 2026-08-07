"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import type { ChangeEvent } from "react";

import { locales, type Locale } from "@/lib/i18n/routing";

import styles from "./language-switcher.module.scss";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value as Locale;
    const localizedPath = pathname.replace(
      /^\/(be|ru|en)(?=\/|$)/,
      `/${nextLocale}`,
    );
    const query = searchParams.toString();

    router.replace(`${localizedPath}${query ? `?${query}` : ""}`, {
      scroll: false,
    });
  };

  return (
    <label className={styles.switcher}>
      <span>{t("language.label")}</span>
      <select value={locale} onChange={handleChange}>
        {locales.map((availableLocale) => (
          <option key={availableLocale} value={availableLocale}>
            {t(`language.${availableLocale}`)}
          </option>
        ))}
      </select>
    </label>
  );
}
