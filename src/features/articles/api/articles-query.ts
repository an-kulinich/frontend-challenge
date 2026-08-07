import { queryOptions } from "@tanstack/react-query";

import { getArticle, getArticles } from "./get-articles";

export const articleQueryKeys = {
  all: ["articles"] as const,
  detail: (slug: string) => ["articles", slug] as const,
};

export const articlesQueryOptions = queryOptions({
  queryKey: articleQueryKeys.all,
  queryFn: getArticles,
});

export function articleQueryOptions(slug: string) {
  return queryOptions({
    queryKey: articleQueryKeys.detail(slug),
    queryFn: async ({ client }) => {
      const articles = await client.ensureQueryData(articlesQueryOptions);
      return getArticle(articles, slug);
    },
  });
}
