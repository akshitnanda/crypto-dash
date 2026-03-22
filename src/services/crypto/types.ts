export type DataSource = "live" | "fallback";

export interface CoinGeckoMarketItem {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number | null;
  total_volume: number;
  price_change_percentage_24h: number | null;
  last_updated: string;
}

export interface CoinGeckoMarketChart {
  prices: [number, number][];
}

export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  currentPrice: number;
  marketCap: number;
  marketCapRank: number | null;
  totalVolume: number;
  priceChange24h: number;
  lastUpdated: string;
}

export interface HistoryPoint {
  timestamp: number;
  price: number;
}

export interface CoinHistory {
  coinId: string;
  points: HistoryPoint[];
  lastUpdated: string;
  source: DataSource;
  note?: string;
}

export interface DashboardSnapshot {
  coins: CoinMarket[];
  featured: CoinMarket[];
  topGainers: CoinMarket[];
  topLosers: CoinMarket[];
  lastUpdated: string;
  source: DataSource;
  note?: string;
}

export interface ServiceResult<T> {
  data: T;
  source: DataSource;
  note?: string;
}
