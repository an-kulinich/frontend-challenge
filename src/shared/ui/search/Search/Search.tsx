"use client";

import Image from "next/image";
import { useRef } from "react";

import { useArticleSearch } from "@/hooks/useArticleSearch";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { Locale } from "@/lib/locale/routing";

import { SearchResults } from "../SearchResults/SearchResults";
import styles from "./search.module.scss";

type SearchProps = {
  locale: Locale;
};

export function Search({ locale }: SearchProps) {
  const searchRef = useRef<HTMLFormElement>(null);
  const search = useArticleSearch(locale);

  useClickOutside(searchRef, search.closeResults);

  return (
    <form
      ref={searchRef}
      className={styles.search}
      role="search"
      action={`/${locale}/articles`}
      method="get"
      onSubmit={search.closeResults}
    >
      <label className={styles.label} htmlFor={search.inputId}>
        Поиск по статьям
      </label>
      <span className={styles.icon} aria-hidden>
        <Image src="/icons/search.svg" alt="" width={16} height={16} aria-hidden />
      </span>
      <input
        id={search.inputId}
        name="query"
        type="search"
        value={search.query}
        placeholder="Поиск"
        autoComplete="off"
        onChange={search.handleChange}
        onFocus={search.openResults}
      />

      <SearchResults
        articles={search.results}
        isVisible={search.isPanelVisible}
        listboxId={search.listboxId}
        locale={locale}
        onSelect={search.closeResults}
      />
    </form>
  );
}
