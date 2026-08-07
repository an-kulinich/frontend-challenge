import Link from "next/link";

import type { Article } from "@/features/articles";
import type { Locale } from "@/lib/locale/routing";

import styles from "./search-results.module.scss";

type SearchResultsProps = {
  articles: Article[];
  isVisible: boolean;
  listboxId: string;
  locale: Locale;
  onSelect: () => void;
};

export function SearchResults({
  articles,
  isVisible,
  listboxId,
  locale,
  onSelect,
}: SearchResultsProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.results}>
      {articles.length === 0 ? (
        <p className={styles.status} role="status">
          Ничего не найдено.
        </p>
      ) : (
        <ul id={listboxId} className={styles.list}>
          {articles.map((article) => (
            <li key={article.id}>
              <Link
                href={`/${locale}/article/${article.slug}`}
                lang={locale}
                onClick={onSelect}
              >
                {article.title[locale]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
