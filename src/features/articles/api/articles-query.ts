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
  networkMode: "always",
  retry: false,
});

export function articleQueryOptions(slug: string | undefined) {
  return queryOptions({
    queryKey: articleQueryKeys.detail(slug),
    queryFn: async ({ client, signal }) => {
      if (!slug?.trim()) {
        return getArticle([], slug);
      }

      const cachedArticles = client.getQueryData(
        articlesQueryOptions.queryKey,
      );
      const articles = cachedArticles ?? (await getArticles({ signal }));

      if (cachedArticles === undefined) {
        client.setQueryData(articlesQueryOptions.queryKey, articles);
      }

      return getArticle(articles, slug);
    },
    networkMode: "always",
    retry: false,
  });
}
