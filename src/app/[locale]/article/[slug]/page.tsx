import type { Metadata } from "next";

import { getStaticArticle } from "@/features/articles/api/get-static-article";
import { ArticleDetails } from "@/features/articles/ui/ArticleDetails/ArticleDetails";
import { assertLocale } from "@/lib/locale/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  assertLocale(locale);

  const article = getStaticArticle(slug);

  if (!article) {
    return {
      title: "Статья не найдена",
    };
  }

  return {
    title: article.title[locale],
    description: article.excerpt[locale],
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/article/[slug]">) {
  const { locale, slug } = await params;
  assertLocale(locale);

  return <ArticleDetails locale={locale} slug={slug} />;
}
