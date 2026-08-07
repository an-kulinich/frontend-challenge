"use client";

import { useEffect } from "react";

import { useBookmarksStore } from "@/stores/bookmarks-store";

export function BookmarksHydration() {
  useEffect(() => {
    if (useBookmarksStore.persist.hasHydrated()) {
      useBookmarksStore.getState().setHasHydrated(true);
      return;
    }

    const hydration = useBookmarksStore.persist.rehydrate();

    Promise.resolve(hydration).finally(() => {
      useBookmarksStore.getState().setHasHydrated(true);
    });
  }, []);

  return null;
}
