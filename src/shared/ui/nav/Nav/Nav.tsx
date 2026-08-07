import Link from "next/link";
import { Suspense } from "react";

import { LanguageSwitcher } from "@/features/language/ui/LanguageSwitcher";
import type { Locale } from "@/lib/locale/routing";

import styles from "./nav.module.scss";
import { NavLinks } from "../NavLinks/NavLinks";

type NavProps = {
  locale: Locale;
};

export const Nav = ({ locale }: NavProps) => {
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

      <Suspense fallback={null}>
        <NavLinks locale={locale} />
      </Suspense>
      <Suspense fallback={null}>
        <LanguageSwitcher locale={locale} />
      </Suspense>
    </nav>
  );
};
