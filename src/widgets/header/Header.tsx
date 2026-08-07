import { Advertisement } from "@/shared/ui/advertisement/Advertisement";
import { Nav } from "@/shared/ui/nav/Nav";
import { Search } from "@/shared/ui/search/Search";
import type { Locale } from "@/lib/i18n/routing";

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
      <Advertisement locale={locale} />
    </header>
  );
};
