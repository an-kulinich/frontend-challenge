import Image from "next/image";

import type { Locale } from "@/lib/i18n/routing";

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
        Пошук па артыкулах
      </label>
      <button className={styles.submit} type="submit" aria-label="Знайсці">
        <Image src="/search.svg" alt="" width={16} height={16} aria-hidden />
      </button>
      <input
        id="site-search"
        name="query"
        type="search"
        placeholder="Пошук"
        autoComplete="off"
      />
    </form>
  );
};
