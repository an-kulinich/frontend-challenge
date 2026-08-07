"use client";

import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import type { Locale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";

import { articlesQueryOptions } from "../api/articles-query";
import {
  filterArticles,
  isArticleCategory,
  isArticleRegion,
  type ArticleFilters as ArticleFiltersValue,
} from "../model/filter-articles";
import { ArticleFilters } from "./ArticleFilters";
import styles from "./article-catalog.module.scss";

type ArticleCatalogProps = {
  locale: Locale;
};

export function ArticleCatalog({ locale }: ArticleCatalogProps) {
  const articles = useQuery(articlesQueryOptions);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isNavigationPending, startTransition] = useTransition();
  const category = searchParams.get("category");
  const region = searchParams.get("region");
  const filters: ArticleFiltersValue = {
    category: isArticleCategory(category) ? category : null,
    region: isArticleRegion(region) ? region : null,
    query: searchParams.get("query") ?? "",
  };

  const filteredArticles =
    articles.data === undefined
      ? []
      : filterArticles(articles.data, filters, locale);

  const replaceSearchParams = (nextSearchParams: URLSearchParams) => {
    const queryString = nextSearchParams.toString();

    startTransition(() => {
      router.replace(`${pathname}${queryString ? `?${queryString}` : ""}`, {
        scroll: false,
      });
    });
  };

  const handleFilterChange = (
    name: "category" | "region",
    value: string,
  ) => {
    const nextSearchParams = new URLSearchParams(searchParams.toString());

    if (value.trim()) {
      nextSearchParams.set(name, value);
    } else {
      nextSearchParams.delete(name);
    }

    replaceSearchParams(nextSearchParams);
  };

  const handleReset = () => {
    const nextSearchParams = new URLSearchParams(searchParams.toString());

    nextSearchParams.delete("category");
    nextSearchParams.delete("region");
    nextSearchParams.delete("query");
    replaceSearchParams(nextSearchParams);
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
      <div className={styles.status} role="alert">
        <p>Не удалось загрузить статьи.</p>
        <button
          type="button"
          disabled={articles.isFetching}
          onClick={() => articles.refetch()}
        >
          {articles.isFetching ? "Повторяем загрузку…" : "Попробовать ещё раз"}
        </button>
      </div>
    );
  }

  if (articles.data.length === 0) {
    return <p className={styles.status}>Статьи не найдены.</p>;
  }

  return (
    <>
      <ArticleFilters
        filters={filters}
        locale={locale}
        isPending={isNavigationPending}
        onChange={handleFilterChange}
        onReset={handleReset}
      />

      {filteredArticles.length === 0 ? (
        <div className={styles.empty} role="status">
          <p>По выбранным параметрам статьи не найдены.</p>
          <button
            type="button"
            disabled={isNavigationPending}
            onClick={handleReset}
          >
            Сбросить все фильтры
          </button>
        </div>
      ) : (
        <>
          <p className={styles.summary} aria-live="polite">
            Найдено статей: {filteredArticles.length}
          </p>
          <div className={styles.grid} aria-busy={isNavigationPending}>
            {filteredArticles.map((article) => (
              <Card key={article.id} article={article} locale={locale} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
