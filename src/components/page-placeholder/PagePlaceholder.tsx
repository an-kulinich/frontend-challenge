import Link from "next/link";

import type { Locale } from "@/lib/locale/routing";

import styles from "./page-placeholder.module.scss";

type PagePlaceholderProps = {
  locale: Locale;
  route: string;
  eyebrow: string;
  title: string;
  description: string;
  backLabel: string;
  identifier?: string;
  slug?: string;
};

export function PagePlaceholder({
  locale,
  route,
  eyebrow,
  title,
  description,
  backLabel,
  identifier,
  slug,
}: PagePlaceholderProps) {
  return (
    <section className={styles.placeholder}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1>{title}</h1>
      <p className={styles.description}>{description}</p>
      {slug && identifier && <p className={styles.slug}>{identifier}</p>}
      <code className={styles.route}>{route}</code>
      {route !== `/${locale}` && (
        <Link className={styles.backLink} href={`/${locale}`}>
          ← {backLabel}
        </Link>
      )}
    </section>
  );
}
