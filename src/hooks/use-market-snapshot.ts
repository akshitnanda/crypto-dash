"use client";

import { useEffect, useEffectEvent, useState } from "react";
import type { DashboardSnapshot } from "@/src/services/crypto/types";
import type { ApiResponse } from "@/src/types/api";

type RefreshMode = "manual" | "silent";

export function useMarketSnapshot(initialSnapshot: DashboardSnapshot) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const refreshIntervalMs = Number(
    process.env.NEXT_PUBLIC_REFRESH_INTERVAL_MS ?? "45000",
  );

  async function loadSnapshot(mode: RefreshMode) {
    if (mode === "manual") {
      setIsRefreshing(true);
    }

    try {
      const response = await fetch("/api/crypto/markets", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const payload = (await response.json()) as ApiResponse<DashboardSnapshot>;
      setSnapshot(payload.data);
      setRefreshError(null);
    } catch {
      setRefreshError(
        "The dashboard could not refresh right now. The current snapshot is still available locally.",
      );
    } finally {
      if (mode === "manual") {
        setIsRefreshing(false);
      }
    }
  }

  const refreshSnapshot = useEffectEvent(async () => {
    await loadSnapshot("silent");
  });

  useEffect(() => {
    if (!Number.isFinite(refreshIntervalMs) || refreshIntervalMs < 10000) {
      return;
    }

    const intervalId = window.setInterval(() => {
      void refreshSnapshot();
    }, refreshIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [refreshIntervalMs]);

  async function refresh() {
    await loadSnapshot("manual");
  }

  return {
    snapshot,
    isRefreshing,
    refreshError,
    refresh,
  };
}
