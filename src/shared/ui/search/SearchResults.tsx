import Link from "next/link";

import type { SearchResultsStatus } from "@/hooks/useArticleSearch";
import type { Locale } from "@/lib/locale/routing";
import type { Article } from "@/types/article";

import styles from "./search.module.scss";

type SearchResultsProps = {
  activeIndex: number;
  articles: Article[];
  isVisible: boolean;
  isRetrying: boolean;
  listboxId: string;
  locale: Locale;
  onActivate: (index: number) => void;
  onRetry: () => void;
  onSelect: () => void;
  status: SearchResultsStatus;
};

export function SearchResults({
  activeIndex,
  articles,
  isVisible,
  isRetrying,
  listboxId,
  locale,
  onActivate,
  onRetry,
  onSelect,
  status,
}: SearchResultsProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.results}>
      {status === "loading" && (
        <p className={styles.status} role="status">
          Ищем статьи…
        </p>
      )}

      {status === "error" && (
        <div className={styles.status} role="alert">
          <p>Не удалось загрузить статьи.</p>
          <button type="button" disabled={isRetrying} onClick={onRetry}>
            {isRetrying ? "Повторяем загрузку…" : "Попробовать ещё раз"}
          </button>
        </div>
      )}

      {status === "empty" && (
        <p className={styles.status} role="status">
          Ничего не найдено.
        </p>
      )}

      {status === "success" && (
        <ul id={listboxId} className={styles.list} role="listbox">
          {articles.map((article, index) => {
            const optionId = `${listboxId}-option-${article.id}`;
            const isActive = activeIndex === index;

            return (
              <li key={article.id} role="none">
                <Link
                  id={optionId}
                  role="option"
                  aria-selected={isActive}
                  className={isActive ? styles.activeResult : undefined}
                  href={`/${locale}/article/${article.slug}`}
                  lang={locale}
                  onFocus={() => onActivate(index)}
                  onMouseEnter={() => onActivate(index)}
                  onClick={onSelect}
                >
                  {article.title[locale]}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
