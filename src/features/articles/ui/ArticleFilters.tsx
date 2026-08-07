import type { ChangeEvent } from "react";

import {
  categoryLabels,
  regionLabels,
} from "@/features/articles/model/article-labels";
import type { ArticleFilters as ArticleFiltersValue } from "@/features/articles/model/filter-articles";
import type { Locale } from "@/lib/locale/routing";
import { articleCategories, articleRegions } from "@/types/article";

import styles from "./article-filters.module.scss";

type FilterName = "category" | "region";

type ArticleFiltersProps = {
  filters: ArticleFiltersValue;
  locale: Locale;
  isPending: boolean;
  onChange: (name: FilterName, value: string) => void;
  onReset: () => void;
};

export function ArticleFilters({
  filters,
  locale,
  isPending,
  onChange,
  onReset,
}: ArticleFiltersProps) {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    onChange(event.target.name as FilterName, event.target.value);
  };

  return (
    <form
      className={styles.filters}
      aria-busy={isPending}
      aria-label="Фильтры каталога"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className={styles.field}>
        <span>Категория</span>
        <select
          name="category"
          disabled={isPending}
          value={filters.category ?? ""}
          onChange={handleChange}
        >
          <option value="">Все категории</option>
          {articleCategories.map((category) => (
            <option key={category} value={category} lang={locale}>
              {categoryLabels[category][locale]}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Регион</span>
        <select
          name="region"
          disabled={isPending}
          value={filters.region ?? ""}
          onChange={handleChange}
        >
          <option value="">Вся Беларусь</option>
          {articleRegions.map((region) => (
            <option key={region} value={region} lang={locale}>
              {regionLabels[region][locale]}
            </option>
          ))}
        </select>
      </label>

      <button
        className={styles.reset}
        type="button"
        onClick={onReset}
        disabled={isPending}
      >
        Сбросить фильтры
      </button>
    </form>
  );
}
