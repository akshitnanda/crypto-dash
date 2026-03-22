"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CoinDetailPanel } from "@/src/components/dashboard/coin-detail-panel";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";
import { useCoinHistory } from "@/src/hooks/use-coin-history";
import { useWatchlist } from "@/src/hooks/use-watchlist";
import type { CoinHistory, CoinMarket } from "@/src/services/crypto/types";

const HistoryChartCard = dynamic(
  () =>
    import("@/src/components/dashboard/history-chart-card").then(
      (module) => module.HistoryChartCard,
    ),
  {
    ssr: false,
  },
);

interface CoinDetailPageClientProps {
  coin: CoinMarket;
  initialHistory: CoinHistory;
}

export function CoinDetailPageClient({
  coin,
  initialHistory,
}: CoinDetailPageClientProps) {
  const { isFavorite, toggleWatchlist } = useWatchlist();
  const { history, isLoading, error } = useCoinHistory(coin.id, initialHistory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/10"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>
        <StatusPill tone="neutral">Focused asset view</StatusPill>
      </div>

      <div className="grid gap-6 xl:grid-cols-[24rem_minmax(0,1fr)]">
        <CoinDetailPanel
          coin={coin}
          isFavorite={isFavorite(coin.id)}
          onToggleFavorite={toggleWatchlist}
          showDetailLink={false}
        />
        <HistoryChartCard
          coin={coin}
          history={history}
          isLoading={isLoading}
          error={error}
        />
      </div>

      <Card className="p-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
          Why keep this route?
        </p>
        <h2 className="mt-2 text-xl font-semibold text-white">
          It gives you a clean seam for future depth.
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
          Detail routes make it easier to add alerts, news, portfolio notes, or richer
          charts later without overloading the main dashboard. That is a small MVP
          investment now that pays off once you start the AWS deployment phase.
        </p>
      </Card>
    </div>
  );
}
