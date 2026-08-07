import Image from "next/image";

import type { Locale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import styles from "./search.module.scss";

type SearchProps = {
  locale: Locale;
};

export const Search = async ({ locale }: SearchProps) => {
  const t = await getTranslation(locale);

  return (
    <form
      className={styles.search}
      role="search"
      action={`/${locale}/articles`}
      method="get"
    >
      <label className={styles.label} htmlFor="site-search">
        {t("search.label")}
      </label>
      <button
        className={styles.submit}
        type="submit"
        aria-label={t("search.submit")}
      >
        <Image src="/search.svg" alt="" width={16} height={16} aria-hidden />
      </button>
      <input
        id="site-search"
        name="query"
        type="search"
        placeholder={t("search.placeholder")}
        autoComplete="off"
      />
    </form>
  );
};
