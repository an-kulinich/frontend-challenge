import type { Locale } from "@/lib/locale/routing";
import {
  type Article,
} from "@/features/articles/model/types";

import { normalizeSearchValue } from "./search-articles";

export type ArticleFilters = {
  category: string;
  region: string;
  query: string;
};

export function filterArticles(
  articles: readonly Article[],
  filters: ArticleFilters,
  locale: Locale,
) {
  const normalizedQuery = normalizeSearchValue(filters.query, locale);

  return articles.filter((article) => {
    const matchesCategory =
      !filters.category || article.category === filters.category;
    const matchesRegion =
      !filters.region || article.region === filters.region;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      normalizeSearchValue(article.title[locale], locale).includes(
        normalizedQuery,
      );

    return matchesCategory && matchesRegion && matchesQuery;
  });
}
