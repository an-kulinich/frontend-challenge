import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookmarksState = {
  bookmarkedArticleIds: number[];
  hasHydrated: boolean;
};

type BookmarksActions = {
  add: (articleId: number) => void;
  remove: (articleId: number) => void;
  toggle: (articleId: number) => void;
  isBookmarked: (articleId: number) => boolean;
  setHasHydrated: (hasHydrated: boolean) => void;
};

type BookmarksStore = BookmarksState & BookmarksActions;

function getPersistedArticleIds(persistedState: unknown): number[] {
  if (typeof persistedState !== "object" || persistedState === null) {
    return [];
  }

  const articleIds = (persistedState as Record<string, unknown>)[
    "bookmarkedArticleIds"
  ];

  if (!Array.isArray(articleIds)) {
    return [];
  }

  return [
    ...new Set(
      articleIds.filter(
        (articleId): articleId is number =>
          typeof articleId === "number" &&
          Number.isInteger(articleId) &&
          articleId > 0,
      ),
    ),
  ];
}

export const useBookmarksStore = create<BookmarksStore>()(
  persist(
    (set, get) => ({
      bookmarkedArticleIds: [],
      hasHydrated: false,
      add: (articleId) =>
        set((state) => ({
          bookmarkedArticleIds: state.bookmarkedArticleIds.includes(articleId)
            ? state.bookmarkedArticleIds
            : [...state.bookmarkedArticleIds, articleId],
        })),
      remove: (articleId) =>
        set((state) => ({
          bookmarkedArticleIds: state.bookmarkedArticleIds.filter(
            (savedArticleId) => savedArticleId !== articleId,
          ),
        })),
      toggle: (articleId) => {
        if (get().isBookmarked(articleId)) {
          get().remove(articleId);
        } else {
          get().add(articleId);
        }
      },
      isBookmarked: (articleId) =>
        get().bookmarkedArticleIds.includes(articleId),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "belarus-history-bookmarks",
      partialize: (state) => ({
        bookmarkedArticleIds: state.bookmarkedArticleIds,
      }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        bookmarkedArticleIds: getPersistedArticleIds(persistedState),
      }),
      skipHydration: true,
    },
  ),
);
