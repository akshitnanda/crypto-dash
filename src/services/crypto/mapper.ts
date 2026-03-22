import { FEATURED_COIN_IDS } from "@/src/config/coins";
import type {
  CoinGeckoMarketChart,
  CoinGeckoMarketItem,
  CoinHistory,
  CoinMarket,
  DataSource,
  DashboardSnapshot,
} from "@/src/services/crypto/types";

export function mapCoinMarket(item: CoinGeckoMarketItem): CoinMarket {
  return {
    id: item.id,
    symbol: item.symbol.toUpperCase(),
    name: item.name,
    image: item.image,
    currentPrice: item.current_price,
    marketCap: item.market_cap,
    marketCapRank: item.market_cap_rank,
    totalVolume: item.total_volume,
    priceChange24h: item.price_change_percentage_24h ?? 0,
    lastUpdated: item.last_updated,
  };
}

export function mapHistorySeries(
  coinId: string,
  payload: CoinGeckoMarketChart,
  source: DataSource,
  note?: string,
) {
  const points = payload.prices
    .filter(
      (entry): entry is [number, number] =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        Number.isFinite(entry[0]) &&
        Number.isFinite(entry[1]),
    )
    .map(([timestamp, price]) => ({
      timestamp,
      price,
    }));

  const history: CoinHistory = {
    coinId,
    points,
    lastUpdated: new Date(points.at(-1)?.timestamp ?? Date.now()).toISOString(),
    source,
    note,
  };

  return history;
}

export function buildDashboardSnapshot(
  coins: CoinMarket[],
  source: DataSource,
  note?: string,
) {
  const rankedCoins = [...coins].sort((left, right) => {
    const leftRank = left.marketCapRank ?? Number.MAX_SAFE_INTEGER;
    const rightRank = right.marketCapRank ?? Number.MAX_SAFE_INTEGER;

    if (leftRank === rightRank) {
      return right.marketCap - left.marketCap;
    }

    return leftRank - rightRank;
  });

  const featured = FEATURED_COIN_IDS.map((coinId) =>
    rankedCoins.find((coin) => coin.id === coinId),
  )
    .filter((coin): coin is CoinMarket => Boolean(coin))
    .slice(0, 4);

  const fallbackFeatured = rankedCoins.slice(0, 4);
  const topGainers = [...rankedCoins]
    .sort((left, right) => right.priceChange24h - left.priceChange24h)
    .slice(0, 3);
  const topLosers = [...rankedCoins]
    .sort((left, right) => left.priceChange24h - right.priceChange24h)
    .slice(0, 3);

  const snapshot: DashboardSnapshot = {
    coins: rankedCoins,
    featured: featured.length > 0 ? featured : fallbackFeatured,
    topGainers,
    topLosers,
    lastUpdated:
      rankedCoins
        .map((coin) => coin.lastUpdated)
        .sort()
        .at(-1) ?? new Date().toISOString(),
    source,
    note,
  };

  return snapshot;
}
