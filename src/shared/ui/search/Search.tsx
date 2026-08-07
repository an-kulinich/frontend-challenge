"use client";

import Image from "next/image";
import { useRef } from "react";

import { useArticleSearch } from "@/hooks/useArticleSearch";
import { useClickOutside } from "@/hooks/useClickOutside";
import type { Locale } from "@/lib/locale/routing";

import { SearchResults } from "./SearchResults";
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
      onSubmit={search.handleSubmit}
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
        role="combobox"
        value={search.query}
        placeholder="Поиск"
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls={
          search.isPanelVisible && search.resultsStatus === "success"
            ? search.listboxId
            : undefined
        }
        aria-expanded={search.isPanelVisible}
        aria-activedescendant={search.activeOptionId}
        onChange={search.handleChange}
        onFocus={search.openResults}
        onKeyDown={search.handleKeyDown}
      />

      <SearchResults
        activeIndex={search.activeResultIndex}
        articles={search.results}
        isVisible={search.isPanelVisible}
        isRetrying={search.isRetrying}
        listboxId={search.listboxId}
        locale={locale}
        status={search.resultsStatus}
        onActivate={search.setActiveIndex}
        onRetry={search.retry}
        onSelect={search.clearSearch}
      />
    </form>
  );
}
