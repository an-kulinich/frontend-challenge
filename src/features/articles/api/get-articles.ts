import type { Article } from "@/features/articles/model/types";

const articlesUrl = "/mock-articles.json";

export async function getArticles(): Promise<Article[]> {
  const response = await fetch(articlesUrl);

  if (!response.ok) {
    throw new Error("Не удалось загрузить статьи");
  }

  return response.json() as Promise<Article[]>;
}

export function getArticle(
  articles: readonly Article[],
  slug: string,
): Article {
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    throw new Error("Статья не найдена");
  }

  return article;
}
