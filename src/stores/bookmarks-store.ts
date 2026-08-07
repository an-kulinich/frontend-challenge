import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookmarksState = {
  bookmarkedArticleIds: number[];
  hasHydrated: boolean;
};

type BookmarksActions = {
  toggle: (articleId: number) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

type BookmarksStore = BookmarksState & BookmarksActions;

export const useBookmarksStore = create<BookmarksStore>()(
  persist(
    (set) => ({
      bookmarkedArticleIds: [],
      hasHydrated: false,
      toggle: (articleId) =>
        set((state) => ({
          bookmarkedArticleIds: state.bookmarkedArticleIds.includes(articleId)
            ? state.bookmarkedArticleIds.filter((id) => id !== articleId)
            : [...state.bookmarkedArticleIds, articleId],
        })),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "belarus-history-bookmarks",
      partialize: (state) => ({
        bookmarkedArticleIds: state.bookmarkedArticleIds,
      }),
      skipHydration: true,
    },
  ),
);
