import Image from "next/image";
import Link from "next/link";

import { navigationContent } from "@/lib/i18n/content";
import type { Locale } from "@/lib/i18n/routing";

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

export const Footer = ({ locale }: FooterProps) => {
  const labels = navigationContent[locale];

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Link
          className={styles.logoLink}
          href={`/${locale}`}
          aria-label={`${labels.home} — Sporthub`}
        >
          <span>sport</span>
          <span>hub</span>
        </Link>

        <nav className={styles.navigation} aria-label="Навігацыя ў падвале">
          <Link href={`/${locale}/articles`}>{labels.articles}</Link>
          <Link href={`/${locale}/bookmarks`}>{labels.bookmarks}</Link>
          <Link href="mailto:info@sporthub.news">Зваротная сувязь</Link>
        </nav>

        <address className={styles.advertisement}>
          <span>Рэклама:</span>
          <a href="mailto:ads@sporthub.news">ads@sporthub.news</a>
        </address>

        <ul className={styles.socials} aria-label="Sporthub у сацыяльных сетках">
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

        <small className={styles.copyright}>© 2022 «Спортхаб»</small>

        <a
          className={styles.developer}
          href="https://pras.by"
          target="_blank"
          rel="noreferrer"
        >
          <Image src="/pras-logo.svg" alt="PRAS" width={73} height={17} />
          <span>Распрацоўка сайта — кампанія PRAS</span>
        </a>
      </div>
    </footer>
  );
};
