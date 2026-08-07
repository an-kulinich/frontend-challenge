"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/locale/routing";
import { BookmarkButton } from "@/features/bookmarks/ui/BookmarkButton/BookmarkButton";

import { articleQueryOptions } from "../../api/articles-query";
import { categoryLabels, regionLabels } from "../../model/article-labels";
import styles from "./article-details.module.scss";

type ArticleDetailsProps = {
  locale: Locale;
  slug: string;
};

export function ArticleDetails({ locale, slug }: ArticleDetailsProps) {
  const articleQuery = useQuery(articleQueryOptions(slug));
  const catalogHref = `/${locale}/articles`;

  if (articleQuery.isPending) {
    return (
      <section className={styles.container} aria-labelledby="article-loading">
        <p id="article-loading" className={styles.loading} role="status">
          Загружаем статью…
        </p>
        <div className={styles.skeleton} aria-hidden>
          <span className={styles.skeletonMeta} />
          <span className={styles.skeletonTitle} />
          <span className={styles.skeletonLead} />
          <span className={styles.skeletonText} />
          <span className={styles.skeletonTextShort} />
        </div>
      </section>
    );
  }

  if (articleQuery.isError) {
    return (
      <section className={styles.container}>
        <div className={styles.error} role="alert">
          <p className={styles.eyebrow}>Ошибка</p>
          <h1>Не удалось загрузить статью</h1>
          <p>Попробуйте открыть страницу ещё раз.</p>
          <div className={styles.errorActions}>
            <Link href={catalogHref}>Перейти ко всем статьям</Link>
          </div>
        </div>
      </section>
    );
  }

  const article = articleQuery.data;

  return (
    <article className={styles.container}>
      <Link className={styles.backLink} href={catalogHref}>
        ← Все статьи
      </Link>

      <header className={styles.header}>
        <p className={styles.meta} lang={locale}>
          {regionLabels[article.region][locale]}
          <span aria-hidden> | </span>
          <span>#{categoryLabels[article.category][locale]}</span>
        </p>
        <h1 lang={locale}>{article.title[locale]}</h1>
        <p className={styles.lead} lang={locale}>
          {article.excerpt[locale]}
        </p>
        <div className={styles.bookmarkSlot}>
          <BookmarkButton
            articleId={article.id}
            articleTitle={article.title[locale]}
          />
        </div>
      </header>

      <div className={styles.media}>
        <Image
          className={styles.image}
          src="/img/article-placeholder.png"
          alt=""
          width={1672}
          height={941}
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1128px) calc(100vw - 48px), 1080px"
        />
      </div>

      <div className={styles.content} lang={locale}>
        <p>{article.content[locale]}</p>
      </div>
    </article>
  );
}
