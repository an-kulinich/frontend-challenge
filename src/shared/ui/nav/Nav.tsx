import Link from "next/link";

import { navigationContent } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/routing";

import styles from "./nav.module.scss";

type NavProps = {
  locale: Locale;
};

export const Nav = ({ locale }: NavProps) => {
  const labels = navigationContent[locale];
  const routes = [
    { href: `/${locale}`, label: labels.home },
    { href: `/${locale}/articles`, label: labels.articles },
    { href: `/${locale}/bookmarks`, label: labels.bookmarks },
  ];

  return (
    <nav className={styles.nav} aria-label="Основная навигация">
      <Link
        className={styles.logoLink}
        href={`/${locale}`}
        aria-label={`${labels.home} — Sporthub`}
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
    </nav>
  );
};
