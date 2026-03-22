"use client";

import { useEffect, useEffectEvent, useState } from "react";
import type { CoinHistory } from "@/src/services/crypto/types";
import type { ApiResponse } from "@/src/types/api";

export function useCoinHistory(coinId: string, initialHistory?: CoinHistory) {
  const [history, setHistory] = useState<CoinHistory | null>(
    initialHistory?.coinId === coinId ? initialHistory : null,
  );
  const [isLoading, setIsLoading] = useState(initialHistory?.coinId !== coinId);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useEffectEvent(async (requestedCoinId: string) => {
    setIsLoading(true);

    try {
      const response = await fetch(`/api/crypto/history/${requestedCoinId}?days=7`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("History request failed");
      }

      const payload = (await response.json()) as ApiResponse<CoinHistory>;
      setHistory(payload.data);
      setError(null);
    } catch {
      setError("The chart could not be refreshed for this asset.");
    } finally {
      setIsLoading(false);
    }
  });

  useEffect(() => {
    if (initialHistory?.coinId === coinId) {
      setHistory(initialHistory);
      setIsLoading(false);
      setError(null);
      return;
    }

    setHistory(null);
    void loadHistory(coinId);
  }, [coinId, initialHistory]);

  return {
    history,
    isLoading,
    error,
  };
}
