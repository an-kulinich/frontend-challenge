import type { Metadata } from "next";

import { BookmarksList } from "@/features/bookmarks/ui/BookmarksList";
import { assertLocale } from "@/lib/locale/routing";

import styles from "./bookmarks.module.scss";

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
    <section className={styles.page} aria-labelledby="bookmarks-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Закладки</p>
        <h1 id="bookmarks-title">Сохранённые статьи</h1>
        <p className={styles.description}>
          Материалы, сохранённые в этом браузере для дальнейшего чтения.
        </p>
      </header>
      <BookmarksList locale={locale} />
    </section>
  );
}
