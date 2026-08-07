"use client";

import { useQuery } from "@tanstack/react-query";

import type { Locale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";

import { articlesQueryOptions } from "../api/articles-query";
import styles from "./article-catalog.module.scss";

type ArticleCatalogProps = {
  locale: Locale;
};

export function ArticleCatalog({ locale }: ArticleCatalogProps) {
  const articles = useQuery(articlesQueryOptions);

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
        <button type="button" onClick={() => articles.refetch()}>
          Попробовать ещё раз
        </button>
      </div>
    );
  }

  if (articles.data.length === 0) {
    return <p className={styles.status}>Статьи не найдены.</p>;
  }

  return (
    <div className={styles.grid}>
      {articles.data.map((article) => (
        <Card key={article.id} article={article} locale={locale} />
      ))}
    </div>
  );
}
