"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ChangeEvent } from "react";

import type { Locale } from "@/lib/locale/routing";

import styles from "./language-switcher.module.scss";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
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
      <span>Язык материалов</span>
      <select value={locale} onChange={handleChange}>
        <option value="be">Белорусский</option>
        <option value="ru">Русский</option>
        <option value="en">Английский</option>
      </select>
    </label>
  );
}
