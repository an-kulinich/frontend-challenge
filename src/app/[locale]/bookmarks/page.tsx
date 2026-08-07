import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { assertLocale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/bookmarks">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return {
    title: t("pages.bookmarks.title"),
    description: t("pages.bookmarks.description"),
  };
}

export default async function BookmarksPage({ params }: PageProps<"/[locale]/bookmarks">) {
  const { locale } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/bookmarks`}
      eyebrow={t("pages.bookmarks.eyebrow")}
      title={t("pages.bookmarks.title")}
      description={t("pages.bookmarks.description")}
      backLabel={t("navigation.backHome")}
    />
  );
}
