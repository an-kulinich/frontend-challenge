import {
  articleCategories,
  articleRegions,
  type Article,
  type LocalizedText,
} from "@/types/article";

const articlesUrl = "/mock-articles.json";

export class ArticlesRequestError extends Error {
  constructor(public readonly status: number) {
    super(`Не удалось загрузить статьи: HTTP ${status}`);
    this.name = "ArticlesRequestError";
  }
}

export class ArticlesFormatError extends Error {
  constructor(message = "Файл со статьями имеет неверный формат") {
    super(message);
    this.name = "ArticlesFormatError";
  }
}

export class ArticleSlugError extends Error {
  constructor() {
    super("Slug статьи не указан");
    this.name = "ArticleSlugError";
  }
}

export class ArticleNotFoundError extends Error {
  constructor(public readonly slug: string) {
    super(`Статья со slug «${slug}» не найдена`);
    this.name = "ArticleNotFoundError";
  }
}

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
    Number.isInteger(article.id) &&
    article.id > 0 &&
    typeof article.slug === "string" &&
    article.slug.trim().length > 0 &&
    typeof article.category === "string" &&
    articleCategories.includes(article.category as Article["category"]) &&
    typeof article.region === "string" &&
    articleRegions.includes(article.region as Article["region"]) &&
    isLocalizedText(article.title) &&
    isLocalizedText(article.excerpt) &&
    isLocalizedText(article.content)
  );
}

function hasUniqueArticleIdentifiers(articles: readonly Article[]) {
  const ids = new Set<number>();
  const slugs = new Set<string>();

  return articles.every((article) => {
    if (ids.has(article.id) || slugs.has(article.slug)) {
      return false;
    }

    ids.add(article.id);
    slugs.add(article.slug);
    return true;
  });
}

export function parseArticles(data: unknown): Article[] {
  if (
    !Array.isArray(data) ||
    !data.every(isArticle) ||
    !hasUniqueArticleIdentifiers(data)
  ) {
    throw new ArticlesFormatError();
  }

  return data;
}

type GetArticlesOptions = {
  signal?: AbortSignal;
};

export async function getArticles({
  signal,
}: GetArticlesOptions = {}): Promise<Article[]> {
  const response = await fetch(articlesUrl, { signal });

  if (!response.ok) {
    throw new ArticlesRequestError(response.status);
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new ArticlesFormatError(
      "Файл со статьями не является корректным JSON",
    );
  }

  return parseArticles(data);
}

export function getArticle(
  articles: readonly Article[],
  slug: string | undefined,
): Article {
  const normalizedSlug = slug?.trim();

  if (!normalizedSlug) {
    throw new ArticleSlugError();
  }

  const article = articles.find((item) => item.slug === normalizedSlug);

  if (!article) {
    throw new ArticleNotFoundError(normalizedSlug);
  }

  return article;
}
