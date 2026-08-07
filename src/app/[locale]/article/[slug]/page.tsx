import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { assertLocale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return {
    title: `${t("pages.article.title")}: ${slug}`,
    description: t("pages.article.description"),
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/article/[slug]">) {
  const { locale, slug } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/article/${slug}`}
      slug={slug}
      eyebrow={t("pages.article.eyebrow")}
      title={t("pages.article.title")}
      description={t("pages.article.description")}
      identifier={t("articles.identifier", { slug })}
      backLabel={t("navigation.backHome")}
    />
  );
}
