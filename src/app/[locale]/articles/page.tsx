import type { Metadata } from "next";

import { ArticleCatalog } from "@/features/articles/ui/ArticleCatalog";
import { pageContent } from "@/lib/i18n/content";
import { assertLocale } from "@/lib/i18n/routing";

import styles from "./articles.module.scss";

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
  const content = pageContent[locale].articles;

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{content.eyebrow}</p>
      <h1 className={styles.title}>{content.title}</h1>
      <ArticleCatalog locale={locale} />
    </section>
  );
}
