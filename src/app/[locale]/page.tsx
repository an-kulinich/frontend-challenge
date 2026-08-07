import articlesData from "../../../public/mock-articles.json";

import { assertLocale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";
import type { Article } from "@/types/article";

import styles from "./home.module.scss";

const [featuredArticle] = articlesData as Article[];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);

  return (
    <div className={styles.page}>
      <Card article={featuredArticle} locale={locale} />
    </div>
  );
}
