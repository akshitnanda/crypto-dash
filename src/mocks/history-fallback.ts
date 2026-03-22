import { fallbackMarkets } from "@/src/mocks/market-fallback";
import type { CoinHistory, HistoryPoint } from "@/src/services/crypto/types";

const dayMs = 24 * 60 * 60 * 1000;
const fallbackCurves = [
  [0.93, 0.95, 0.97, 0.96, 0.99, 1.01, 1],
  [0.97, 0.96, 0.98, 1.01, 0.99, 1.03, 1],
  [0.91, 0.94, 0.96, 0.98, 0.97, 1.02, 1],
  [0.95, 0.94, 0.97, 0.99, 1.02, 1.01, 1],
];

function hashCoinId(coinId: string) {
  return coinId.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function normalizePrice(price: number) {
  if (price >= 1000) {
    return Number(price.toFixed(2));
  }

  if (price >= 1) {
    return Number(price.toFixed(3));
  }

  if (price >= 0.01) {
    return Number(price.toFixed(5));
  }

  return Number(price.toFixed(8));
}

export function buildFallbackHistory(coinId: string) {
  const coin = fallbackMarkets.find((item) => item.id === coinId) ?? fallbackMarkets[0];
  const curve = fallbackCurves[hashCoinId(coinId) % fallbackCurves.length];
  const end = new Date(coin.lastUpdated).getTime();

  const points: HistoryPoint[] = curve.map((multiplier, index) => ({
    timestamp: end - (curve.length - index - 1) * dayMs,
    price: normalizePrice(coin.currentPrice * multiplier),
  }));

  const history: CoinHistory = {
    coinId,
    points,
    lastUpdated: coin.lastUpdated,
    source: "fallback",
    note: "Fallback chart data generated locally from the last known mock snapshot.",
  };

  return history;
}
