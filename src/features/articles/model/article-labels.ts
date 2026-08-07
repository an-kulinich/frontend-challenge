import type { ArticleCategory, ArticleRegion } from "@/types/article";

export const categoryLabels: Record<ArticleCategory, string> = {
  cities: "Города",
  personalities: "Личности",
  history: "История",
  culture: "Культура",
};

export const regionLabels: Record<ArticleRegion, string> = {
  minsk: "Минск",
  brest: "Брест",
  grodno: "Гродно",
  vitebsk: "Витебск",
  mogilev: "Могилёв",
  gomel: "Гомель",
};
