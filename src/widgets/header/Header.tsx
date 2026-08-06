import { Advertisement } from "@/shared/ui/advertisement/Advertisement";
import { Nav } from "@/shared/ui/nav/Nav";
import { Search } from "@/shared/ui/search/Search";

import styles from "./header.module.scss";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <Nav />
        <div className={styles.searchWrapper}>
          <Search />
        </div>
      </div>
      <Advertisement />
    </header>
  );
};
