import type {
  ArticleCategory,
  ArticleRegion,
  LocalizedText,
} from "@/features/articles/model/types";

export const categoryLabels: Record<ArticleCategory, LocalizedText> = {
  cities: { be: "Гарады", ru: "Города", en: "Cities" },
  personalities: { be: "Асобы", ru: "Личности", en: "Personalities" },
  history: { be: "Гісторыя", ru: "История", en: "History" },
  culture: { be: "Культура", ru: "Культура", en: "Culture" },
};

export const regionLabels: Record<ArticleRegion, LocalizedText> = {
  minsk: { be: "Мінск", ru: "Минск", en: "Minsk" },
  brest: { be: "Брэст", ru: "Брест", en: "Brest" },
  grodno: { be: "Гродна", ru: "Гродно", en: "Grodno" },
  vitebsk: { be: "Віцебск", ru: "Витебск", en: "Vitebsk" },
  mogilev: { be: "Магілёў", ru: "Могилёв", en: "Mogilev" },
  gomel: { be: "Гомель", ru: "Гомель", en: "Gomel" },
};
