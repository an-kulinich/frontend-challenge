import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { assertLocale } from "@/lib/locale/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  assertLocale(locale);

  return {
    title: `Страница статьи: ${slug}`,
    description: "Материал об истории и культуре Беларуси.",
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/article/[slug]">) {
  const { locale, slug } = await params;
  assertLocale(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/article/${slug}`}
      slug={slug}
      eyebrow="Статья"
      title="Страница статьи"
      description="Материал об истории и культуре Беларуси."
      identifier={`Идентификатор: ${slug}`}
      backLabel="На главную"
    />
  );
}
