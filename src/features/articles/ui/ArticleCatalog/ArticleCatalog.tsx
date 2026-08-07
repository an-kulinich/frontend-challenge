"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import type { Locale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";

import { articlesQueryOptions } from "../../api/articles-query";
import {
  filterArticles,
  type ArticleFilters as ArticleFiltersValue,
} from "../../model/filter-articles";
import { ArticleFilters } from "../ArticleFilters/ArticleFilters";
import styles from "./article-catalog.module.scss";

type ArticleCatalogProps = {
  locale: Locale;
};

export function ArticleCatalog({ locale }: ArticleCatalogProps) {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<ArticleFiltersValue>({
    category: "",
    region: "",
    query: searchParams.get("query") ?? "",
  });
  const articles = useQuery(articlesQueryOptions);
  const filteredArticles = filterArticles(articles.data ?? [], filters, locale);

  const handleFilterChange = (name: "category" | "region", value: string) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFilters({ category: "", region: "", query: "" });
  };

  if (articles.isPending) {
    return (
      <p className={styles.status} role="status">
        Загружаем статьи…
      </p>
    );
  }

  if (articles.isError) {
    return (
      <p className={styles.status} role="alert">
        Не удалось загрузить статьи.
      </p>
    );
  }

  return (
    <>
      <ArticleFilters
        filters={filters}
        locale={locale}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      {filteredArticles.length === 0 ? (
        <div className={styles.empty} role="status">
          <p>По выбранным параметрам статьи не найдены.</p>
          <button type="button" onClick={handleReset}>
            Сбросить все фильтры
          </button>
        </div>
      ) : (
        <>
          <p className={styles.summary} aria-live="polite">
            Найдено статей: {filteredArticles.length}
          </p>
          <div className={styles.grid}>
            {filteredArticles.map((article) => (
              <Card key={article.id} article={article} locale={locale} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
