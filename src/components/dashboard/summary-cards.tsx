import { CandlestickChart, Coins, Scale, Star } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import { formatCompactCurrency, formatPercent } from "@/src/lib/formatters";
import type { DashboardSnapshot } from "@/src/services/crypto/types";

interface SummaryCardsProps {
  snapshot: DashboardSnapshot;
  watchlistCount: number;
}

const summaryCardStyles = [
  "from-cyan-400/14 to-cyan-400/2",
  "from-emerald-400/14 to-emerald-400/2",
  "from-blue-400/14 to-blue-400/2",
  "from-amber-300/14 to-amber-300/2",
];

export function SummaryCards({
  snapshot,
  watchlistCount,
}: SummaryCardsProps) {
  const combinedMarketCap = snapshot.coins.reduce(
    (sum, coin) => sum + coin.marketCap,
    0,
  );
  const averageMove =
    snapshot.coins.reduce((sum, coin) => sum + coin.priceChange24h, 0) /
    Math.max(snapshot.coins.length, 1);
  const strongestMover = snapshot.topGainers[0];

  const items = [
    {
      label: "Tracked assets",
      value: String(snapshot.coins.length),
      caption: "Curated list of majors + liquid mid caps",
      icon: Coins,
    },
    {
      label: "Combined market cap",
      value: formatCompactCurrency(combinedMarketCap),
      caption: "Approximate footprint of the tracked basket",
      icon: Scale,
    },
    {
      label: "Average 24h move",
      value: formatPercent(averageMove),
      caption: "Quick pulse across all tracked assets",
      icon: CandlestickChart,
    },
    {
      label: "Watchlist size",
      value: String(watchlistCount),
      caption: strongestMover
        ? `Top gainer today: ${strongestMover.symbol} ${formatPercent(strongestMover.priceChange24h)}`
        : "Pin your highest conviction names here",
      icon: Star,
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.label}
            className={`bg-gradient-to-br ${summaryCardStyles[index]} p-5`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-300">{item.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{item.value}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.08] p-3 text-slate-100">
                  <Icon size={18} />
                </div>
              </div>
              <p className="text-sm leading-6 text-slate-400">{item.caption}</p>
            </div>
          </Card>
        );
      })}
    </section>
  );
}
