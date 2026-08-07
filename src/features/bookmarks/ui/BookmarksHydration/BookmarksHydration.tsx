"use client";

import { useEffect } from "react";

import { useBookmarksStore } from "@/stores/bookmarks-store";

export function BookmarksHydration() {
  useEffect(() => {
    const hydrate = async () => {
      await useBookmarksStore.persist.rehydrate();
      useBookmarksStore.getState().setHasHydrated(true);
    };

    void hydrate();
  }, []);

  return null;
}
