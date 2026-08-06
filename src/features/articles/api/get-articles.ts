import {
  articleCategories,
  articleRegions,
  type Article,
  type LocalizedText,
} from "@/types/article";

const articlesUrl = "/mock-articles.json";

function isLocalizedText(value: unknown): value is LocalizedText {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return ["be", "ru", "en"].every(
    (locale) =>
      locale in value &&
      typeof (value as Record<string, unknown>)[locale] === "string",
  );
}

function isArticle(value: unknown): value is Article {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const article = value as Record<string, unknown>;

  return (
    typeof article.id === "number" &&
    typeof article.slug === "string" &&
    typeof article.category === "string" &&
    articleCategories.includes(article.category as Article["category"]) &&
    typeof article.region === "string" &&
    articleRegions.includes(article.region as Article["region"]) &&
    isLocalizedText(article.title) &&
    isLocalizedText(article.excerpt) &&
    isLocalizedText(article.content)
  );
}

export async function getArticles(): Promise<Article[]> {
  const response = await fetch(articlesUrl);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить статьи: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isArticle)) {
    throw new Error("Файл со статьями имеет неверный формат");
  }

  return data;
}
