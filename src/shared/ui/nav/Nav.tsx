import Link from "next/link";
import { Suspense } from "react";

import { LanguageSwitcher } from "@/features/language/ui/LanguageSwitcher";
import type { Locale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import styles from "./nav.module.scss";

type NavProps = {
  locale: Locale;
};

export const Nav = async ({ locale }: NavProps) => {
  const t = await getTranslation(locale);
  const routes = [
    { href: `/${locale}`, label: t("navigation.home") },
    { href: `/${locale}/articles`, label: t("navigation.articles") },
    { href: `/${locale}/bookmarks`, label: t("navigation.bookmarks") },
  ];

  return (
    <nav className={styles.nav} aria-label={t("navigation.label")}>
      <Link
        className={styles.logoLink}
        href={`/${locale}`}
        aria-label={`${t("navigation.home")} — Sporthub`}
      >
        <span className={styles.logoSport}>sport</span>
        <span className={styles.logoHub}>hub</span>
      </Link>

      <ul className={styles.links}>
        {routes.map((route) => (
          <li key={route.href}>
            <Link href={route.href}>{route.label}</Link>
          </li>
        ))}
      </ul>
      <Suspense fallback={null}>
        <LanguageSwitcher locale={locale} />
      </Suspense>
    </nav>
  );
};
