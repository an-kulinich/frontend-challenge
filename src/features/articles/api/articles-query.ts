import { queryOptions } from "@tanstack/react-query";

import { getArticle, getArticles } from "./get-articles";

export const articleQueryKeys = {
  all: ["articles"] as const,
  list: () => [...articleQueryKeys.all, "list"] as const,
  detail: (slug: string | undefined) =>
    [...articleQueryKeys.all, "detail", slug?.trim() || null] as const,
};

export const articlesQueryOptions = queryOptions({
  queryKey: articleQueryKeys.list(),
  queryFn: ({ signal }) => getArticles({ signal }),
  retry: false,
});

export function articleQueryOptions(slug: string | undefined) {
  return queryOptions({
    queryKey: articleQueryKeys.detail(slug),
    queryFn: async ({ client }) => {
      if (!slug?.trim()) {
        return getArticle([], slug);
      }

      const articles = await client.ensureQueryData(articlesQueryOptions);

      return getArticle(articles, slug);
    },
    retry: false,
  });
}
