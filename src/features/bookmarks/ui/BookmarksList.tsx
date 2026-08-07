"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

import { articlesQueryOptions } from "@/features/articles/api/articles-query";
import type { Locale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";
import { useBookmarksStore } from "@/stores/bookmarks-store";

import styles from "./bookmarks-list.module.scss";

type BookmarksListProps = {
  locale: Locale;
};

export function BookmarksList({ locale }: BookmarksListProps) {
  const articles = useQuery(articlesQueryOptions);
  const bookmarkedArticleIds = useBookmarksStore(
    (state) => state.bookmarkedArticleIds,
  );
  const hasHydrated = useBookmarksStore((state) => state.hasHydrated);
  const bookmarkedArticles =
    articles.data?.filter((article) =>
      bookmarkedArticleIds.includes(article.id),
    ) ?? [];

  if (!hasHydrated || articles.isPending) {
    return (
      <p className={styles.status} role="status">
        Загружаем сохранённые статьи…
      </p>
    );
  }

  if (articles.isError) {
    return (
      <div className={styles.status} role="alert">
        <p>Не удалось загрузить сохранённые статьи.</p>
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

  if (bookmarkedArticles.length === 0) {
    return (
      <div className={styles.empty} role="status">
        <p>В закладках пока нет статей.</p>
        <Link href={`/${locale}/articles`}>Перейти ко всем статьям</Link>
      </div>
    );
  }

  return (
    <>
      <p className={styles.summary} aria-live="polite">
        Сохранено статей: {bookmarkedArticles.length}
      </p>
      <div className={styles.grid} aria-busy={articles.isFetching}>
        {bookmarkedArticles.map((article) => (
          <Card key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </>
  );
}
