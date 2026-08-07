import type { Metadata } from "next";
import { Suspense } from "react";

import { ArticleCatalog } from "@/features/articles/ui/ArticleCatalog/ArticleCatalog";
import { assertLocale } from "@/lib/locale/routing";

import styles from "./articles.module.scss";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/articles">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);

  return {
    title: "Все статьи",
    description: "Каталог материалов об истории и культуре Беларуси.",
  };
}

export default async function ArticlesPage({ params }: PageProps<"/[locale]/articles">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>Каталог</p>
      <h1 className={styles.title}>Все статьи</h1>
      <Suspense
        fallback={
          <p className={styles.loading} role="status">
            Загружаем каталог…
          </p>
        }
      >
        <ArticleCatalog locale={locale} />
      </Suspense>
    </section>
  );
}
