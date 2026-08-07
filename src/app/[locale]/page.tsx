import articlesData from "../../../public/mock-articles.json";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";

import type { Article } from "@/features/articles";
import { assertLocale } from "@/lib/locale/routing";
import { Card } from "@/shared/ui/card/Card";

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

export const metadata: Metadata = {
  title: "Главная",
  description:
    "Избранные материалы об истории, культуре, городах и людях Беларуси.",
};

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  assertLocale(locale);
  await connection();

  const randomArticles = getRandomArticles(articles, 4);

  return (
    <section className={styles.page} aria-labelledby="featured-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>История и культура Беларуси</p>
          <h1 id="featured-title">Подборка статей</h1>
        </div>
        <Link className={styles.catalogLink} href={`/${locale}/articles`}>
          Смотреть все статьи
          <span aria-hidden>→</span>
        </Link>
      </header>

      <div className={styles.grid}>
        {randomArticles.map((article) => (
          <Card key={article.id} article={article} locale={locale} />
        ))}
      </div>
    </section>
  );
}
