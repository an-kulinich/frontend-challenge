import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { pageContent } from "@/lib/i18n/content";
import { assertLocale } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/bookmarks">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);

  return { title: pageContent[locale].bookmarks.title };
}

export default async function BookmarksPage({ params }: PageProps<"/[locale]/bookmarks">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/bookmarks`}
      {...pageContent[locale].bookmarks}
    />
  );
}
