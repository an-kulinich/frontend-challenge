"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import type { Locale } from "@/lib/i18n/routing";
import { Card } from "@/shared/ui/card/Card";

import { articlesQueryOptions } from "../api/articles-query";
import styles from "./article-catalog.module.scss";

type ArticleCatalogProps = {
  locale: Locale;
};

export function ArticleCatalog({ locale }: ArticleCatalogProps) {
  const { t } = useTranslation();
  const articles = useQuery(articlesQueryOptions);

  if (articles.isPending) {
    return (
      <p className={styles.status} role="status">
        {t("articles.loading")}
      </p>
    );
  }

  if (articles.isError) {
    return (
      <div className={styles.status} role="alert">
        <p>{t("articles.error")}</p>
        <button type="button" onClick={() => articles.refetch()}>
          {t("articles.retry")}
        </button>
      </div>
    );
  }

  if (articles.data.length === 0) {
    return <p className={styles.status}>{t("articles.empty")}</p>;
  }

  return (
    <div className={styles.grid}>
      {articles.data.map((article) => (
        <Card key={article.id} article={article} locale={locale} />
      ))}
    </div>
  );
}
