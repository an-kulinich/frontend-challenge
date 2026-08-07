"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useId,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { articlesQueryOptions } from "@/features/articles/api/articles-query";
import {
  normalizeSearchValue,
  searchArticles,
} from "@/features/articles/model/search-articles";
import type { Locale } from "@/lib/locale/routing";

import { useDebouncedValue } from "./useDebouncedValue";

const debounceDelay = 300;
const resultLimit = 6;

export type SearchResultsStatus = "loading" | "error" | "empty" | "success";

export function useArticleSearch(locale: Locale) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputId = useId();
  const listboxId = useId();
  const router = useRouter();
  const debouncedQuery = useDebouncedValue(query, debounceDelay);
  const normalizedInput = normalizeSearchValue(query, locale);
  const normalizedQuery = normalizeSearchValue(debouncedQuery, locale);
  const isDebouncing = normalizedInput !== normalizedQuery;
  const articles = useQuery({
    ...articlesQueryOptions,
    enabled: normalizedQuery.length > 0,
  });
  const results = useMemo(
    () =>
      searchArticles(
        articles.data ?? [],
        normalizedQuery,
        locale,
        resultLimit,
      ),
    [articles.data, locale, normalizedQuery],
  );
  const activeResultIndex = activeIndex < results.length ? activeIndex : -1;
  const isPanelVisible =
    isOpen && normalizedInput.length > 0 && normalizedQuery.length > 0;
  const activeOptionId =
    activeResultIndex >= 0
      ? `${listboxId}-option-${results[activeResultIndex].id}`
      : undefined;

  let resultsStatus: SearchResultsStatus = "success";

  if (isDebouncing || articles.isPending) {
    resultsStatus = "loading";
  } else if (articles.isError) {
    resultsStatus = "error";
  } else if (results.length === 0) {
    resultsStatus = "empty";
  }

  const closeResults = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  const clearSearch = useCallback(() => {
    setQuery("");
    closeResults();
  }, [closeResults]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const submittedQuery = query.trim().replace(/\s+/g, " ");

    clearSearch();

    if (!submittedQuery) {
      return;
    }

    router.push(
      `/${locale}/articles?${new URLSearchParams({
        query: submittedQuery,
      }).toString()}`,
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      closeResults();
      return;
    }

    if (
      !isPanelVisible ||
      resultsStatus !== "success" ||
      results.length === 0
    ) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((currentIndex) =>
        currentIndex >= results.length - 1 ? 0 : currentIndex + 1,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((currentIndex) =>
        currentIndex <= 0 ? results.length - 1 : currentIndex - 1,
      );
      return;
    }

    if (event.key === "Enter" && activeResultIndex >= 0) {
      event.preventDefault();
      clearSearch();
      router.push(`/${locale}/article/${results[activeResultIndex].slug}`);
    }
  }

  return {
    activeOptionId,
    activeResultIndex,
    clearSearch,
    closeResults,
    handleChange,
    handleKeyDown,
    handleSubmit,
    inputId,
    isPanelVisible,
    isRetrying: articles.isFetching,
    listboxId,
    openResults: () => setIsOpen(true),
    query,
    results,
    resultsStatus,
    retry: () => void articles.refetch(),
    setActiveIndex,
  };
}
