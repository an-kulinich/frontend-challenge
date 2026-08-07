"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import type { Locale } from "@/lib/i18n/routing";
import type { Article } from "@/types/article";

import styles from "./card.module.scss";

type CardProps = {
  article: Article;
  locale: Locale;
  imageSrc?: string;
};

export function Card({
  article,
  locale,
  imageSrc = "/article-placeholder.png",
}: CardProps) {
  const { t } = useTranslation();
  const articleHref = `/${locale}/article/${article.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link href={articleHref} tabIndex={-1} aria-hidden>
          <Image
            className={styles.image}
            src={imageSrc}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 976px"
          />
        </Link>
        <span className={styles.bookmark} aria-hidden>
          <Image src="/heart.svg" alt="" width={40} height={40} aria-hidden />
        </span>
      </div>

      <div className={styles.content}>
        <p className={styles.meta}>
          {t(`articles.regions.${article.region}`)}
          <span aria-hidden> | </span>
          <span className={styles.category}>
            #{t(`articles.categories.${article.category}`)}
          </span>
        </p>
        <h2 className={styles.title}>
          <Link href={articleHref}>{article.title[locale]}</Link>
        </h2>
        <p className={styles.excerpt}>{article.excerpt[locale]}</p>
      </div>
    </article>
  );
}
