import { Nav } from "@/shared/ui/nav/Nav/Nav";
import { Search } from "@/shared/ui/search/Search/Search";
import type { Locale } from "@/lib/locale/routing";

import styles from "./header.module.scss";

type HeaderProps = {
  locale: Locale;
};

export const Header = ({ locale }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <Nav locale={locale} />
        <div className={styles.searchWrapper}>
          <Search locale={locale} />
        </div>
      </div>
    </header>
  );
};
