"use client";

import { useQuery } from "@tanstack/react-query";

import type { Locale } from "@/lib/i18n/routing";
import { Card } from "@/shared/ui/card/Card";

import { articlesQuery } from "../api/articles-query";
import styles from "./article-catalog.module.scss";

type ArticleCatalogProps = {
  locale: Locale;
};

const statusLabels: Record<
  Locale,
  { loading: string; error: string; retry: string; empty: string }
> = {
  be: {
    loading: "Загружаем артыкулы…",
    error: "Не ўдалося загрузіць артыкулы.",
    retry: "Паспрабаваць яшчэ раз",
    empty: "Артыкулы не знойдзены.",
  },
  ru: {
    loading: "Загружаем статьи…",
    error: "Не удалось загрузить статьи.",
    retry: "Попробовать ещё раз",
    empty: "Статьи не найдены.",
  },
  en: {
    loading: "Loading articles…",
    error: "Could not load the articles.",
    retry: "Try again",
    empty: "No articles found.",
  },
};

export function ArticleCatalog({ locale }: ArticleCatalogProps) {
  const labels = statusLabels[locale];
  const articles = useQuery(articlesQuery);

  if (articles.isPending) {
    return (
      <p className={styles.status} role="status">
        {labels.loading}
      </p>
    );
  }

  if (articles.isError) {
    return (
      <div className={styles.status} role="alert">
        <p>{labels.error}</p>
        <button type="button" onClick={() => articles.refetch()}>
          {labels.retry}
        </button>
      </div>
    );
  }

  if (articles.data.length === 0) {
    return <p className={styles.status}>{labels.empty}</p>;
  }

  return (
    <div className={styles.grid}>
      {articles.data.map((article) => (
        <Card key={article.id} article={article} locale={locale} />
      ))}
    </div>
  );
}
