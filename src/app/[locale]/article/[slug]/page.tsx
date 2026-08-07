import type { Metadata } from "next";

import { ArticleNotFoundError } from "@/features/articles/api/get-articles";
import { getStaticArticle } from "@/features/articles/api/get-static-article";
import { ArticleDetails } from "@/features/articles/ui/ArticleDetails";
import { assertLocale } from "@/lib/locale/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  assertLocale(locale);

  try {
    const article = getStaticArticle(slug);

    return {
      title: article.title[locale],
      description: article.excerpt[locale],
    };
  } catch (error) {
    if (error instanceof ArticleNotFoundError) {
      return {
        title: "Статья не найдена",
        description: "Запрошенный материал отсутствует в каталоге.",
        robots: { index: false, follow: false },
      };
    }

    return {
      title: "Ошибка загрузки статьи",
      description: "Не удалось получить данные материала.",
    };
  }
}

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/article/[slug]">) {
  const { locale, slug } = await params;
  assertLocale(locale);

  return <ArticleDetails locale={locale} slug={slug} />;
}
