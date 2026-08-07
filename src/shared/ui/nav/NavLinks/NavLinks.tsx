"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Locale } from "@/lib/locale/routing";

import styles from "./nav-links.module.scss";

type NavLinksProps = {
  locale: Locale;
};

export function NavLinks({ locale }: NavLinksProps) {
  const pathname = usePathname();
  const routes = [
    { href: `/${locale}`, label: "Главная" },
    { href: `/${locale}/articles`, label: "Все статьи" },
    { href: `/${locale}/bookmarks`, label: "Закладки" },
  ];

  return (
    <ul className={styles.links}>
      {routes.map((route) => {
        const isCurrent =
          route.href === `/${locale}`
            ? pathname === route.href
            : pathname.startsWith(route.href);

        return (
          <li key={route.href}>
            <Link href={route.href} aria-current={isCurrent ? "page" : undefined}>
              {route.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
