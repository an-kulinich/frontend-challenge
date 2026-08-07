import Link from "next/link";
import { Suspense } from "react";

import { LanguageSwitcher } from "@/features/language/ui/LanguageSwitcher";
import type { Locale } from "@/lib/locale/routing";

import styles from "./nav.module.scss";

type NavProps = {
  locale: Locale;
};

export const Nav = ({ locale }: NavProps) => {
  const routes = [
    { href: `/${locale}`, label: "Главная" },
    { href: `/${locale}/articles`, label: "Все статьи" },
    { href: `/${locale}/bookmarks`, label: "Закладки" },
  ];

  return (
    <nav className={styles.nav} aria-label="Основная навигация">
      <Link
        className={styles.logoLink}
        href={`/${locale}`}
        aria-label="Главная — Sporthub"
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
