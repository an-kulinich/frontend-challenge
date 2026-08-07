import Image from "next/image";

import type { Locale } from "@/lib/locale/routing";

import styles from "./search.module.scss";

type SearchProps = {
  locale: Locale;
};

export const Search = ({ locale }: SearchProps) => {
  return (
    <form
      className={styles.search}
      role="search"
      action={`/${locale}/articles`}
      method="get"
    >
      <label className={styles.label} htmlFor="site-search">
        Поиск по статьям
      </label>
      <button
        className={styles.submit}
        type="submit"
        aria-label="Найти"
      >
        <Image src="/search.svg" alt="" width={16} height={16} aria-hidden />
      </button>
      <input
        id="site-search"
        name="query"
        type="search"
        placeholder="Поиск"
        autoComplete="off"
      />
    </form>
  );
};
