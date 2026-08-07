import type { Locale } from "@/lib/locale/routing";

export const articleCategories = [
  "cities",
  "personalities",
  "history",
  "culture",
] as const;

export const articleRegions = [
  "minsk",
  "brest",
  "grodno",
  "vitebsk",
  "mogilev",
  "gomel",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];
export type ArticleRegion = (typeof articleRegions)[number];
export type LocalizedText = Record<Locale, string>;

export type Article = {
  id: number;
  slug: string;
  category: ArticleCategory;
  region: ArticleRegion;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText;
};
