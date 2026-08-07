import "server-only";

import articlesData from "../../../../public/mock-articles.json";
import type { Article } from "@/features/articles/model/types";

const articles = articlesData as Article[];

export function getStaticArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
