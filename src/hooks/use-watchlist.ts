"use client";

import { useEffect, useState } from "react";
import { getStoredStringArray, setStoredStringArray } from "@/src/lib/storage";

const storageKey = "pulse-ledger.watchlist";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>(() =>
    getStoredStringArray(storageKey),
  );

  useEffect(() => {
    setStoredStringArray(storageKey, watchlist);
  }, [watchlist]);

  function toggleWatchlist(coinId: string) {
    setWatchlist((current) =>
      current.includes(coinId)
        ? current.filter((id) => id !== coinId)
        : [coinId, ...current].slice(0, 10),
    );
  }

  function isFavorite(coinId: string) {
    return watchlist.includes(coinId);
  }

  return {
    watchlist,
    isFavorite,
    toggleWatchlist,
  };
}
