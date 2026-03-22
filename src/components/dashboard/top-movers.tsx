import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";
import { cx, formatPercent, formatPrice } from "@/src/lib/formatters";
import type { CoinMarket } from "@/src/services/crypto/types";

interface TopMoversProps {
  topGainers: CoinMarket[];
  topLosers: CoinMarket[];
}

function MoverList({
  title,
  items,
  tone,
}: {
  title: string;
  items: CoinMarket[];
  tone: "success" | "danger";
}) {
  const Icon = tone === "success" ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-white">{title}</h3>
        <StatusPill tone={tone}>{tone === "success" ? "Momentum" : "Pressure"}</StatusPill>
      </div>
      <div className="space-y-3">
        {items.map((coin) => (
          <div
            key={coin.id}
            className="flex items-center justify-between gap-4 rounded-3xl border border-white/8 bg-slate-950/35 px-4 py-3"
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
                <p className="text-sm text-slate-400">
                  {coin.symbol} | {formatPrice(coin.currentPrice)}
                </p>
              </div>
            </div>
            <div
              className={cx(
                "flex items-center gap-1 text-sm font-medium",
                tone === "success" ? "text-emerald-300" : "text-rose-300",
              )}
            >
              <Icon size={16} />
              {formatPercent(coin.priceChange24h)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TopMovers({ topGainers, topLosers }: TopMoversProps) {
  return (
    <Card className="p-5">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
          Leaders & Laggards
        </p>
        <h2 className="mt-2 text-xl font-semibold text-white">Top movers</h2>
      </div>

      <div className="space-y-5">
        <MoverList title="Top gainers" items={topGainers} tone="success" />
        <MoverList title="Top losers" items={topLosers} tone="danger" />
      </div>
    </Card>
  );
}
