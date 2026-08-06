import { queryOptions } from "@tanstack/react-query";

import { getArticles } from "./get-articles";

export const articlesQuery = queryOptions({
  queryKey: ["articles"],
  queryFn: getArticles,
});
