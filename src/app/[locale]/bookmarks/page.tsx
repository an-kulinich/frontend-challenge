import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder/PagePlaceholder";
import { assertLocale } from "@/lib/locale/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/bookmarks">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);

  return {
    title: "Сохранённые статьи",
    description: "Список статей, сохранённых в этом браузере.",
  };
}

export default async function BookmarksPage({ params }: PageProps<"/[locale]/bookmarks">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <PagePlaceholder
      locale={locale}
      route={`/${locale}/bookmarks`}
      eyebrow="Закладки"
      title="Сохранённые статьи"
      description="Список статей, сохранённых в этом браузере."
      backLabel="На главную"
    />
  );
}
