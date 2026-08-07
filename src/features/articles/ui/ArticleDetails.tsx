"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/locale/routing";
import { BookmarkButton } from "@/features/bookmarks/ui/BookmarkButton";

import { articleQueryOptions } from "../api/articles-query";
import {
  ArticleNotFoundError,
  ArticlesFormatError,
  ArticlesRequestError,
  ArticleSlugError,
} from "../api/get-articles";
import { categoryLabels, regionLabels } from "../model/article-labels";
import styles from "./article-details.module.scss";

type ArticleDetailsProps = {
  locale: Locale;
  slug?: string;
};

type ArticleErrorContent = {
  title: string;
  description: string;
  canRetry: boolean;
};

function getArticleErrorContent(error: Error): ArticleErrorContent {
  if (error instanceof ArticleSlugError) {
    return {
      title: "Не указан адрес статьи",
      description: "В адресе страницы отсутствует обязательный slug статьи.",
      canRetry: false,
    };
  }

  if (error instanceof ArticleNotFoundError) {
    return {
      title: "Статья не найдена",
      description: `Материал со slug «${error.slug}» отсутствует в каталоге.`,
      canRetry: false,
    };
  }

  if (error instanceof ArticlesRequestError) {
    return {
      title: "Не удалось загрузить статью",
      description: `Сервер вернул ошибку HTTP ${error.status}.`,
      canRetry: true,
    };
  }

  if (error instanceof ArticlesFormatError) {
    return {
      title: "Не удалось прочитать статью",
      description: "Файл с материалами имеет неверный формат.",
      canRetry: true,
    };
  }

  return {
    title: "Не удалось загрузить статью",
    description: "Произошла непредвиденная ошибка. Попробуйте ещё раз.",
    canRetry: true,
  };
}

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
    const errorContent = getArticleErrorContent(articleQuery.error);

    return (
      <section className={styles.container}>
        <div className={styles.error} role="alert">
          <p className={styles.eyebrow}>Ошибка</p>
          <h1>{errorContent.title}</h1>
          <p>{errorContent.description}</p>
          <div className={styles.errorActions}>
            {errorContent.canRetry && (
              <button
                type="button"
                disabled={articleQuery.isFetching}
                onClick={() => articleQuery.refetch()}
              >
                {articleQuery.isFetching
                  ? "Повторяем загрузку…"
                  : "Попробовать ещё раз"}
              </button>
            )}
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
