import articlesData from "../../../public/mock-articles.json";
import { connection } from "next/server";

import { assertLocale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";
import type { Article } from "@/types/article";

import styles from "./home.module.scss";

const articles = articlesData as Article[];

function getRandomArticles(items: readonly Article[], count: number) {
  const shuffledArticles = [...items];

  for (let index = shuffledArticles.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [shuffledArticles[index], shuffledArticles[randomIndex]] = [
      shuffledArticles[randomIndex],
      shuffledArticles[index],
    ];
  }

  return shuffledArticles.slice(0, count);
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);
  await connection();

  const randomArticles = getRandomArticles(articles, 4);

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {randomArticles.map((article) => (
          <Card key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </div>
  );
}
