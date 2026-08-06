import type { Locale } from "./routing";

export type PageCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

const russianPageContent = {
  home: {
    eyebrow: "Главная",
    title: "История и культура Беларуси",
    description: "Здесь будет главная страница с поиском и избранными материалами.",
  },
  articles: {
    eyebrow: "Каталог",
    title: "Все статьи",
    description: "Здесь появятся статьи и фильтры по категориям и регионам.",
  },
  article: {
    eyebrow: "Статья",
    title: "Страница статьи",
    description: "Здесь будет загружаться материал по его идентификатору.",
  },
  bookmarks: {
    eyebrow: "Закладки",
    title: "Сохранённые статьи",
    description: "Здесь будет список статей, сохранённых в этом браузере.",
  },
} as const satisfies Record<string, PageCopy>;

export const pageContent = {
  be: russianPageContent,
  ru: russianPageContent,
  en: russianPageContent,
} as const satisfies Record<Locale, Record<string, PageCopy>>;

const russianNavigationContent = {
  home: "Главная",
  articles: "Все статьи",
  bookmarks: "Закладки",
} as const;

export const navigationContent = {
  be: russianNavigationContent,
  ru: russianNavigationContent,
  en: russianNavigationContent,
} as const satisfies Record<Locale, typeof russianNavigationContent>;
