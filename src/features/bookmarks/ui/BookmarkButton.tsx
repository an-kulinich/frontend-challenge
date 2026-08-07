"use client";

import { useBookmarksStore } from "@/stores/bookmarks-store";

import styles from "./bookmark-button.module.scss";

type BookmarkButtonProps = {
  articleId: number;
  articleTitle: string;
  variant?: "text" | "icon";
};

export function BookmarkButton({
  articleId,
  articleTitle,
  variant = "text",
}: BookmarkButtonProps) {
  const hasHydrated = useBookmarksStore((state) => state.hasHydrated);
  const isBookmarked = useBookmarksStore((state) =>
    state.bookmarkedArticleIds.includes(articleId),
  );
  const toggle = useBookmarksStore((state) => state.toggle);
  const actionLabel = isBookmarked
    ? `Удалить «${articleTitle}» из закладок`
    : `Добавить «${articleTitle}» в закладки`;

  return (
    <button
      className={`${styles.button} ${styles[variant]} ${isBookmarked ? styles.active : ""}`}
      type="button"
      aria-label={variant === "icon" ? actionLabel : undefined}
      aria-pressed={isBookmarked}
      disabled={!hasHydrated}
      onClick={() => toggle(articleId)}
    >
      {variant === "icon" ? (
        <svg
          className={styles.heart}
          width="24"
          height="24"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M10 6.41188C8.33333 2.49985 2.5 2.91651 2.5 7.91654C2.5 12.9166 10 17.0834 10 17.0834C10 17.0834 17.5 12.9166 17.5 7.91654C17.5 2.91651 11.6667 2.49985 10 6.41188Z" />
        </svg>
      ) : isBookmarked ? (
        "Удалить из закладок"
      ) : (
        "В закладки"
      )}
    </button>
  );
}
