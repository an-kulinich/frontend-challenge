import type { Locale } from "@/lib/locale/routing";
import type { Article } from "@/features/articles/model/types";

export function normalizeSearchValue(value: string, locale: Locale) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase(locale);
}

export function searchArticles(
  articles: readonly Article[],
  query: string,
  locale: Locale,
  limit: number,
) {
  if (!query) {
    return [];
  }

  return articles
    .filter((article) =>
      normalizeSearchValue(article.title[locale], locale).includes(query),
    )
    .slice(0, limit);
}
