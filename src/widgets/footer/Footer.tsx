import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/lib/locale/routing";

import styles from "./footer.module.scss";

const socialLinks = [
  { href: "https://vk.com", icon: "/icons/vk.svg", label: "ВКонтакте" },
  { href: "https://facebook.com", icon: "/icons/facebook.svg", label: "Facebook" },
  { href: "https://instagram.com", icon: "/icons/instagram.svg", label: "Instagram" },
  { href: "https://youtube.com", icon: "/icons/youtube.svg", label: "YouTube" },
  { href: "https://telegram.org", icon: "/icons/telegram.svg", label: "Telegram" },
  { href: "https://tiktok.com", icon: "/icons/tiktok.svg", label: "TikTok" },
  { href: "https://x.com", icon: "/icons/twitter.svg", label: "X" },
] as const;

type FooterProps = {
  locale: Locale;
};

export const Footer = ({ locale }: FooterProps) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <Link
          className={styles.logoLink}
          href={`/${locale}`}
          aria-label="Главная — Sporthub"
        >
          <span>sport</span>
          <span>hub</span>
        </Link>

        <nav className={styles.navigation} aria-label="Навигация в подвале">
          <Link href={`/${locale}/articles`}>Все статьи</Link>
          <Link href={`/${locale}/bookmarks`}>Закладки</Link>
          <Link href="mailto:info@sporthub.news">Обратная связь</Link>
        </nav>

        <address className={styles.advertisement}>
          <span>Реклама:</span>
          <a href="mailto:ads@sporthub.news">ads@sporthub.news</a>
        </address>

        <ul className={styles.socials} aria-label="Sporthub в социальных сетях">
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
          <Image src="/icons/pras-logo.svg" alt="PRAS" width={73} height={17} />
          <span>Разработка сайта — компания PRAS</span>
        </a>
      </div>
    </footer>
  );
};
