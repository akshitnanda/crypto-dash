export interface SupportedCoin {
  id: string;
  symbol: string;
  name: string;
}

export const SUPPORTED_COINS: SupportedCoin[] = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "solana", symbol: "SOL", name: "Solana" },
  { id: "cardano", symbol: "ADA", name: "Cardano" },
  { id: "ripple", symbol: "XRP", name: "XRP" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
  { id: "binancecoin", symbol: "BNB", name: "BNB" },
  { id: "tron", symbol: "TRX", name: "TRON" },
  { id: "chainlink", symbol: "LINK", name: "Chainlink" },
  { id: "avalanche-2", symbol: "AVAX", name: "Avalanche" },
  { id: "polkadot", symbol: "DOT", name: "Polkadot" },
  { id: "litecoin", symbol: "LTC", name: "Litecoin" },
  { id: "stellar", symbol: "XLM", name: "Stellar" },
  { id: "sui", symbol: "SUI", name: "Sui" },
  { id: "aptos", symbol: "APT", name: "Aptos" },
  { id: "near", symbol: "NEAR", name: "NEAR Protocol" },
  { id: "uniswap", symbol: "UNI", name: "Uniswap" },
  { id: "shiba-inu", symbol: "SHIB", name: "Shiba Inu" },
];

export const DEFAULT_COIN_IDS = SUPPORTED_COINS.map((coin) => coin.id);
export const FEATURED_COIN_IDS = ["bitcoin", "ethereum", "solana", "ripple"];
export const DEFAULT_SELECTED_COIN_ID = "bitcoin";

const supportedCoinIds = new Set(DEFAULT_COIN_IDS);

export function isSupportedCoin(coinId: string) {
  return supportedCoinIds.has(coinId);
}

export function getSupportedCoin(coinId: string) {
  return SUPPORTED_COINS.find((coin) => coin.id === coinId);
}

export function filterSupportedCoinIds(ids: string[]) {
  return ids.filter(isSupportedCoin);
}
