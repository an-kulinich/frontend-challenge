"use client";

import { useQuery } from "@tanstack/react-query";
import { useId, useMemo, useState, type ChangeEvent } from "react";

import { articlesQueryOptions } from "@/features/articles/api/articles-query";
import {
  normalizeSearchValue,
  searchArticles,
} from "@/features/articles/model/search-articles";
import type { Locale } from "@/lib/locale/routing";

import { useDebouncedValue } from "./useDebouncedValue";

const debounceDelay = 300;
const resultLimit = 6;

export function useArticleSearch(locale: Locale) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const inputId = useId();
  const listboxId = useId();
  const debouncedQuery = useDebouncedValue(query, debounceDelay);
  const normalizedQuery = normalizeSearchValue(debouncedQuery, locale);
  const { data: articles = [] } = useQuery(articlesQueryOptions);
  const results = useMemo(
    () => searchArticles(articles, normalizedQuery, locale, resultLimit),
    [articles, locale, normalizedQuery],
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    setIsOpen(true);
  };

  const closeResults = () => setIsOpen(false);

  return {
    closeResults,
    handleChange,
    inputId,
    isPanelVisible: isOpen && normalizedQuery.length > 0,
    listboxId,
    openResults: () => setIsOpen(true),
    query,
    results,
  };
}
