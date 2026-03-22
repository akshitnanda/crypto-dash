import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";
import {
  cx,
  formatCompactCurrency,
  formatPercent,
  formatPrice,
  formatRank,
} from "@/src/lib/formatters";
import { formatDateTime } from "@/src/lib/time";
import type { CoinMarket } from "@/src/services/crypto/types";

interface CoinDetailPanelProps {
  coin: CoinMarket;
  isFavorite: boolean;
  onToggleFavorite: (coinId: string) => void;
  showDetailLink?: boolean;
}

export function CoinDetailPanel({
  coin,
  isFavorite,
  onToggleFavorite,
  showDetailLink = true,
}: CoinDetailPanelProps) {
  return (
    <Card className="overflow-hidden p-5">
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Image
              src={coin.image}
              alt={coin.name}
              width={52}
              height={52}
              className="h-[52px] w-[52px] rounded-full"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-2xl font-semibold text-white">{coin.name}</h2>
                <StatusPill
                  tone={coin.priceChange24h >= 0 ? "success" : "danger"}
                  className="tracking-[0.15em]"
                >
                  {formatPercent(coin.priceChange24h)}
                </StatusPill>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                {coin.symbol} | {formatRank(coin.marketCapRank)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(coin.id)}
            className={cx(
              "rounded-2xl border p-3 transition hover:border-amber-200/30 hover:bg-amber-300/10",
              isFavorite
                ? "border-amber-200/30 bg-amber-300/[0.12] text-amber-100"
                : "border-white/10 bg-white/[0.08] text-slate-200",
            )}
            aria-label={isFavorite ? `Remove ${coin.name} from favorites` : `Add ${coin.name} to favorites`}
          >
            <Star size={18} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Spot price
          </p>
          <p className="mt-3 text-4xl font-semibold tracking-tight text-white">
            {formatPrice(coin.currentPrice)}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Last updated {formatDateTime(coin.lastUpdated)}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/8 bg-slate-950/35 p-4">
            <p className="text-sm text-slate-400">Market cap</p>
            <p className="mt-2 text-lg font-medium text-white">
              {formatCompactCurrency(coin.marketCap)}
            </p>
          </div>
          <div className="rounded-3xl border border-white/8 bg-slate-950/35 p-4">
            <p className="text-sm text-slate-400">24h volume</p>
            <p className="mt-2 text-lg font-medium text-white">
              {formatCompactCurrency(coin.totalVolume)}
            </p>
          </div>
          <div className="rounded-3xl border border-white/8 bg-slate-950/35 p-4">
            <p className="text-sm text-slate-400">24h change</p>
            <p
              className={cx(
                "mt-2 text-lg font-medium",
                coin.priceChange24h >= 0 ? "text-emerald-300" : "text-rose-300",
              )}
            >
              {formatPercent(coin.priceChange24h)}
            </p>
          </div>
        </div>

        {showDetailLink ? (
          <Link
            href={`/coin/${coin.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white"
          >
            Open full detail page
            <ExternalLink size={16} />
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
