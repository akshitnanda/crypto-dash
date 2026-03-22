import "server-only";

import { DEFAULT_COIN_IDS } from "@/src/config/coins";
import { buildFallbackHistory } from "@/src/mocks/history-fallback";
import { getFallbackMarkets } from "@/src/mocks/market-fallback";
import {
  buildDashboardSnapshot,
  mapCoinMarket,
  mapHistorySeries,
} from "@/src/services/crypto/mapper";
import type {
  CoinGeckoMarketChart,
  CoinGeckoMarketItem,
  ServiceResult,
} from "@/src/services/crypto/types";

const baseUrl = process.env.COINGECKO_BASE_URL ?? "https://api.coingecko.com/api/v3";
const timeoutMs = 12000;
const defaultRevalidateSeconds = 45;

function buildRequestHeaders() {
  const headers: HeadersInit = {
    accept: "application/json",
  };

  if (process.env.COINGECKO_DEMO_API_KEY) {
    headers["x-cg-demo-api-key"] = process.env.COINGECKO_DEMO_API_KEY;
  }

  return headers;
}

async function coingeckoFetch<T>(path: string) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: buildRequestHeaders(),
    next: { revalidate: defaultRevalidateSeconds },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`CoinGecko request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getMarketSnapshot(
  requestedIds: string[] = DEFAULT_COIN_IDS,
): Promise<ServiceResult<ReturnType<typeof buildDashboardSnapshot>>> {
  const ids = requestedIds.length > 0 ? requestedIds : DEFAULT_COIN_IDS;

  try {
    const search = new URLSearchParams({
      vs_currency: "usd",
      ids: ids.join(","),
      order: "market_cap_desc",
      per_page: String(ids.length),
      page: "1",
      sparkline: "false",
      price_change_percentage: "24h",
    });

    const payload = await coingeckoFetch<CoinGeckoMarketItem[]>(
      `/coins/markets?${search.toString()}`,
    );
    const coins = payload.map(mapCoinMarket);

    return {
      data: buildDashboardSnapshot(coins, "live"),
      source: "live",
    };
  } catch {
    const fallbackCoins = getFallbackMarkets(ids);
    const note =
      "Live market data is temporarily unavailable. Showing the local fallback snapshot.";

    return {
      data: buildDashboardSnapshot(fallbackCoins, "fallback", note),
      source: "fallback",
      note,
    };
  }
}

export async function getCoinHistory(
  coinId: string,
  days = 7,
): Promise<ServiceResult<ReturnType<typeof mapHistorySeries>>> {
  const safeDays = Math.min(Math.max(days, 1), 30);

  try {
    const search = new URLSearchParams({
      vs_currency: "usd",
      days: String(safeDays),
      interval: safeDays <= 7 ? "hourly" : "daily",
    });
    const payload = await coingeckoFetch<CoinGeckoMarketChart>(
      `/coins/${coinId}/market_chart?${search.toString()}`,
    );

    return {
      data: mapHistorySeries(coinId, payload, "live"),
      source: "live",
    };
  } catch {
    const fallback = buildFallbackHistory(coinId);

    return {
      data: fallback,
      source: "fallback",
      note: fallback.note,
    };
  }
}
