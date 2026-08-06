import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/i18n/routing";
import type { Article, ArticleCategory, ArticleRegion } from "@/types/article";

import styles from "./card.module.scss";

type CardProps = {
  article: Article;
  locale: Locale;
  imageSrc?: string;
};

const categoryLabels: Record<ArticleCategory, Record<Locale, string>> = {
  cities: { be: "Гарады", ru: "Города", en: "Cities" },
  personalities: { be: "Асобы", ru: "Личности", en: "People" },
  history: { be: "Гісторыя", ru: "История", en: "History" },
  culture: { be: "Культура", ru: "Культура", en: "Culture" },
};

const regionLabels: Record<ArticleRegion, Record<Locale, string>> = {
  minsk: { be: "Мінск", ru: "Минск", en: "Minsk" },
  brest: { be: "Брэст", ru: "Брест", en: "Brest" },
  grodno: { be: "Гродна", ru: "Гродно", en: "Grodno" },
  vitebsk: { be: "Віцебск", ru: "Витебск", en: "Vitebsk" },
  mogilev: { be: "Магілёў", ru: "Могилёв", en: "Mogilev" },
  gomel: { be: "Гомель", ru: "Гомель", en: "Gomel" },
};

export function Card({
  article,
  locale,
  imageSrc = "/article-placeholder.png",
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
        <span className={styles.bookmark} aria-hidden>
          <Image src="/heart.svg" alt="" width={40} height={40} aria-hidden />
        </span>
      </div>

      <div className={styles.content}>
        <p className={styles.meta}>
          {regionLabels[article.region][locale]}
          <span aria-hidden> | </span>
          <span className={styles.category}>
            #{categoryLabels[article.category][locale]}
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
