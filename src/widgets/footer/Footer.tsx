import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/i18n/routing";
import { getTranslation } from "@/lib/i18n/server";

import styles from "./footer.module.scss";

const socialLinks = [
  { href: "https://vk.com", icon: "/vk.svg", label: "ВКонтакте" },
  { href: "https://facebook.com", icon: "/facebook.svg", label: "Facebook" },
  { href: "https://instagram.com", icon: "/instagram.svg", label: "Instagram" },
  { href: "https://youtube.com", icon: "/youtube.svg", label: "YouTube" },
  { href: "https://telegram.org", icon: "/telegram.svg", label: "Telegram" },
  { href: "https://tiktok.com", icon: "/tiktok.svg", label: "TikTok" },
  { href: "https://x.com", icon: "/twitter.svg", label: "X" },
] as const;

type FooterProps = {
  locale: Locale;
};

export const Footer = async ({ locale }: FooterProps) => {
  const t = await getTranslation(locale);

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Link
          className={styles.logoLink}
          href={`/${locale}`}
          aria-label={`${t("navigation.home")} — Sporthub`}
        >
          <span>sport</span>
          <span>hub</span>
        </Link>

        <nav className={styles.navigation} aria-label={t("navigation.footerLabel")}>
          <Link href={`/${locale}/articles`}>{t("navigation.articles")}</Link>
          <Link href={`/${locale}/bookmarks`}>{t("navigation.bookmarks")}</Link>
          <Link href="mailto:info@sporthub.news">{t("footer.feedback")}</Link>
        </nav>

        <address className={styles.advertisement}>
          <span>{t("advertisement.contactLabel")}</span>
          <a href="mailto:ads@sporthub.news">ads@sporthub.news</a>
        </address>

        <ul className={styles.socials} aria-label={t("footer.socialsLabel")}>
          {socialLinks.map((socialLink) => (
            <li key={socialLink.label}>
              <a
                className={styles.socialLink}
                href={socialLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label={socialLink.label}
              >
                <Image src={socialLink.icon} alt="" width={24} height={24} />
              </a>
            </li>
          ))}
        </ul>

        <small className={styles.copyright}>{t("footer.copyright")}</small>

        <a
          className={styles.developer}
          href="https://pras.by"
          target="_blank"
          rel="noreferrer"
        >
          <Image src="/pras-logo.svg" alt="PRAS" width={73} height={17} />
          <span>{t("footer.developer")}</span>
        </a>
      </div>
    </footer>
  );
};
