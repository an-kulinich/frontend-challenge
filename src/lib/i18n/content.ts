import type { Locale } from "./routing";

export type PageCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

const belarusianPageContent = {
  home: {
    eyebrow: "Галоўная",
    title: "Гісторыя і культура Беларусі",
    description: "Тут будзе галоўная старонка з пошукам і выбранымі матэрыяламі.",
  },
  articles: {
    eyebrow: "Каталог",
    title: "Усе артыкулы",
    description: "Тут з’явяцца артыкулы і фільтры па катэгорыях і рэгіёнах.",
  },
  article: {
    eyebrow: "Артыкул",
    title: "Старонка артыкула",
    description: "Тут будзе загружацца матэрыял па яго ідэнтыфікатары.",
  },
  bookmarks: {
    eyebrow: "Закладкі",
    title: "Захаваныя артыкулы",
    description: "Тут будзе спіс артыкулаў, захаваных у гэтым браўзеры.",
  },
} as const satisfies Record<string, PageCopy>;

export const pageContent = {
  be: belarusianPageContent,
  ru: belarusianPageContent,
  en: belarusianPageContent,
} as const satisfies Record<Locale, Record<string, PageCopy>>;

const belarusianNavigationContent = {
  home: "Галоўная",
  articles: "Усе артыкулы",
  bookmarks: "Закладкі",
} as const;

export const navigationContent = {
  be: belarusianNavigationContent,
  ru: belarusianNavigationContent,
  en: belarusianNavigationContent,
} as const satisfies Record<Locale, typeof belarusianNavigationContent>;
