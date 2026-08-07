import type { Metadata } from "next";

import { ArticleCatalog } from "@/features/articles/ui/ArticleCatalog";
import { assertLocale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import styles from "./articles.module.scss";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/articles">): Promise<Metadata> {
  const { locale } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return {
    title: t("pages.articles.title"),
    description: t("pages.articles.description"),
  };
}

export default async function ArticlesPage({ params }: PageProps<"/[locale]/articles">) {
  const { locale } = await params;
  assertLocale(locale);
  const t = await getTranslation(locale);

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{t("pages.articles.eyebrow")}</p>
      <h1 className={styles.title}>{t("pages.articles.title")}</h1>
      <ArticleCatalog locale={locale} />
    </section>
  );
}
