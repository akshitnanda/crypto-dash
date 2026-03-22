import Image from "next/image";
import { Star } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { cx, formatPercent, formatPrice } from "@/src/lib/formatters";
import type { CoinMarket } from "@/src/services/crypto/types";

interface WatchlistPanelProps {
  coins: CoinMarket[];
  selectedCoinId: string | null;
  onSelectCoin: (coinId: string) => void;
}

export function WatchlistPanel({
  coins,
  selectedCoinId,
  onSelectCoin,
}: WatchlistPanelProps) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl border border-amber-300/10 bg-amber-300/10 p-2 text-amber-100">
          <Star size={18} />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Watchlist
          </p>
          <h2 className="mt-1 text-xl font-semibold text-white">Pinned assets</h2>
        </div>
      </div>

      {coins.length > 0 ? (
        <div className="space-y-3">
          {coins.map((coin) => (
            <button
              key={coin.id}
              type="button"
              onClick={() => onSelectCoin(coin.id)}
              className={cx(
                "flex w-full items-center justify-between gap-4 rounded-3xl border px-4 py-3 text-left transition hover:border-cyan-200/30 hover:bg-white/[0.06]",
                selectedCoinId === coin.id
                  ? "border-cyan-200/30 bg-cyan-200/10"
                  : "border-white/8 bg-slate-950/35",
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src={coin.image}
                  alt={coin.name}
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full"
                />
                <div className="min-w-0">
                  <p className="truncate font-medium text-white">{coin.name}</p>
                  <p className="text-sm text-slate-400">{coin.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-white">{formatPrice(coin.currentPrice)}</p>
                <p
                  className={cx(
                    "text-sm",
                    coin.priceChange24h >= 0 ? "text-emerald-300" : "text-rose-300",
                  )}
                >
                  {formatPercent(coin.priceChange24h)}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/30 p-5">
          <p className="font-medium text-white">No favorites yet</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Star coins in the table to build a quick watchlist. It is stored in your
            browser so the selection survives refreshes.
          </p>
        </div>
      )}
    </Card>
  );
}
