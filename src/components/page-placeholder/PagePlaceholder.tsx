import Link from "next/link";

import type { Locale } from "@/lib/i18n/routing";
import type { PageCopy } from "@/lib/i18n/content";

import styles from "./page-placeholder.module.scss";

type PagePlaceholderProps = PageCopy & {
  locale: Locale;
  route: string;
  slug?: string;
};

export function PagePlaceholder({
  locale,
  route,
  eyebrow,
  title,
  description,
  slug,
}: PagePlaceholderProps) {
  return (
    <section className={styles.placeholder}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p className={styles.description}>{description}</p>
      {slug && <p className={styles.slug}>Ідэнтыфікатар: {slug}</p>}
      <code className={styles.route}>{route}</code>
      {route !== `/${locale}` && (
        <Link className={styles.backLink} href={`/${locale}`}>
          ← {navigationBackLabels[locale]}
        </Link>
      )}
    </section>
  );
}

const navigationBackLabels: Record<Locale, string> = {
  be: "На галоўную",
  ru: "На галоўную",
  en: "На галоўную",
};
