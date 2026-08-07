import type { Locale } from "@/lib/locale/routing";
import {
  articleCategories,
  articleRegions,
  type Article,
  type ArticleCategory,
  type ArticleRegion,
} from "@/types/article";

import { normalizeSearchValue } from "./search-articles";

export type ArticleFilters = {
  category: ArticleCategory | null;
  region: ArticleRegion | null;
  query: string;
};

export function isArticleCategory(value: string | null): value is ArticleCategory {
  return articleCategories.some((category) => category === value);
}

export function isArticleRegion(value: string | null): value is ArticleRegion {
  return articleRegions.some((region) => region === value);
}

export function filterArticles(
  articles: readonly Article[],
  filters: ArticleFilters,
  locale: Locale,
) {
  const normalizedQuery = normalizeSearchValue(filters.query, locale);

  return articles.filter((article) => {
    const matchesCategory =
      filters.category === null || article.category === filters.category;
    const matchesRegion =
      filters.region === null || article.region === filters.region;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      normalizeSearchValue(article.title[locale], locale).includes(
        normalizedQuery,
      );

    return matchesCategory && matchesRegion && matchesQuery;
  });
}
