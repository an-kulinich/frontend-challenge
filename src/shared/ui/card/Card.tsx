import Image from "next/image";
import Link from "next/link";

import {
  categoryLabels,
  regionLabels,
} from "@/features/articles/model/article-labels";
import type { Article } from "@/features/articles";
import { BookmarkButton } from "@/features/bookmarks/ui/BookmarkButton/BookmarkButton";
import type { Locale } from "@/lib/locale/routing";

import styles from "./card.module.scss";

type CardProps = {
  article: Article;
  locale: Locale;
  imageSrc?: string;
};

export function Card({
  article,
  locale,
  imageSrc = "/img/article-placeholder.png",
}: CardProps) {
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
        <div className={styles.bookmark}>
          <BookmarkButton
            articleId={article.id}
            articleTitle={article.title[locale]}
            variant="icon"
          />
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.meta} lang={locale}>
          {regionLabels[article.region][locale]}
          <span aria-hidden> | </span>
          <span className={styles.category}>
            #{categoryLabels[article.category][locale]}
          </span>
        </p>
        <h2 className={styles.title} lang={locale}>
          <Link href={articleHref}>{article.title[locale]}</Link>
        </h2>
        <p className={styles.excerpt} lang={locale}>
          {article.excerpt[locale]}
        </p>
      </div>
    </article>
  );
}
