import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { pageContent } from "@/lib/i18n/content";
import { assertLocale } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/articles">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);

  return { title: pageContent[locale].articles.title };
}

export default async function ArticlesPage({ params }: PageProps<"/[locale]/articles">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/articles`}
      {...pageContent[locale].articles}
    />
  );
}
