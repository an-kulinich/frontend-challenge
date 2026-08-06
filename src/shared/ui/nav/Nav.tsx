import Link from "next/link";

import styles from "./nav.module.scss";

const routes = [
  { href: "/", label: "Главная" },
  { href: "/articles", label: "Все статьи" },
] as const;

export const Nav = () => {
  return (
    <nav className={styles.nav} aria-label="Основная навигация">
      <Link className={styles.logoLink} href="/" aria-label="Sporthub — главная страница">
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
