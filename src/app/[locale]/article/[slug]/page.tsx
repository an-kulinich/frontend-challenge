import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { pageContent } from "@/lib/i18n/content";
import { assertLocale } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  assertLocale(locale);

  return { title: `${pageContent[locale].article.title}: ${slug}` };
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
      {...pageContent[locale].article}
    />
  );
}
