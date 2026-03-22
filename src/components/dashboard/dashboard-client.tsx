"use client";

import dynamic from "next/dynamic";
import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { CoinDetailPanel } from "@/src/components/dashboard/coin-detail-panel";
import {
  CoinTable,
  type SortDirection,
  type SortKey,
} from "@/src/components/dashboard/coin-table";
import { SummaryCards } from "@/src/components/dashboard/summary-cards";
import { TopMovers } from "@/src/components/dashboard/top-movers";
import { WatchlistPanel } from "@/src/components/dashboard/watchlist-panel";
import { Card } from "@/src/components/ui/card";
import { StatusPill } from "@/src/components/ui/status-pill";
import { useCoinHistory } from "@/src/hooks/use-coin-history";
import { useMarketSnapshot } from "@/src/hooks/use-market-snapshot";
import { useWatchlist } from "@/src/hooks/use-watchlist";
import { formatDateTime, formatRelativeTime } from "@/src/lib/time";
import type {
  CoinHistory,
  CoinMarket,
  DashboardSnapshot,
} from "@/src/services/crypto/types";

const HistoryChartCard = dynamic(
  () =>
    import("@/src/components/dashboard/history-chart-card").then(
      (module) => module.HistoryChartCard,
    ),
  {
    ssr: false,
  },
);

interface DashboardClientProps {
  initialSnapshot: DashboardSnapshot;
  initialHistory: CoinHistory;
}

function sortCoins(
  coins: CoinMarket[],
  sortKey: SortKey,
  sortDirection: SortDirection,
) {
  const direction = sortDirection === "desc" ? -1 : 1;

  return [...coins].sort((left, right) => {
    if (sortKey === "name") {
      return left.name.localeCompare(right.name) * direction;
    }

    return (left[sortKey] - right[sortKey]) * direction;
  });
}

export function DashboardClient({
  initialSnapshot,
  initialHistory,
}: DashboardClientProps) {
  const { snapshot, isRefreshing, refreshError, refresh } =
    useMarketSnapshot(initialSnapshot);
  const { watchlist, isFavorite, toggleWatchlist } = useWatchlist();
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [sortKey, setSortKey] = useState<SortKey>("marketCap");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedCoinId, setSelectedCoinId] = useState(initialHistory.coinId);
  const { history, isLoading: isHistoryLoading, error: historyError } = useCoinHistory(
    selectedCoinId,
    initialHistory,
  );

  useEffect(() => {
    if (snapshot.coins.some((coin) => coin.id === selectedCoinId)) {
      return;
    }

    if (snapshot.coins[0]) {
      startTransition(() => {
        setSelectedCoinId(snapshot.coins[0].id);
      });
    }
  }, [selectedCoinId, snapshot.coins]);

  const normalizedSearch = deferredSearch.trim().toLowerCase();
  const filteredCoins = snapshot.coins.filter((coin) => {
    if (!normalizedSearch) {
      return true;
    }

    return (
      coin.name.toLowerCase().includes(normalizedSearch) ||
      coin.symbol.toLowerCase().includes(normalizedSearch)
    );
  });
  const sortedCoins = sortCoins(filteredCoins, sortKey, sortDirection);
  const selectedCoin =
    snapshot.coins.find((coin) => coin.id === selectedCoinId) ?? snapshot.coins[0] ?? null;
  const watchlistCoins = watchlist
    .map((coinId) => snapshot.coins.find((coin) => coin.id === coinId))
    .filter((coin): coin is CoinMarket => Boolean(coin));

  function handleSortChange(nextSortKey: SortKey) {
    if (sortKey === nextSortKey) {
      setSortDirection((current) => (current === "desc" ? "asc" : "desc"));
      return;
    }

    setSortKey(nextSortKey);
    setSortDirection(nextSortKey === "name" ? "asc" : "desc");
  }

  function handleSelectCoin(coinId: string) {
    startTransition(() => {
      setSelectedCoinId(coinId);
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill tone={snapshot.source === "live" ? "success" : "warning"}>
            {snapshot.source === "live" ? "Live snapshot" : "Fallback mode"}
          </StatusPill>
          <StatusPill tone="neutral">{snapshot.coins.length} tracked assets</StatusPill>
          <p className="text-sm text-slate-300">
            Last updated {formatRelativeTime(snapshot.lastUpdated)} ·{" "}
            <span className="text-slate-400">{formatDateTime(snapshot.lastUpdated)}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          className="inline-flex items-center gap-2 self-start rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-medium text-white transition hover:border-cyan-200/30 hover:bg-cyan-200/10"
        >
          <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} />
          {isRefreshing ? "Refreshing..." : "Refresh snapshot"}
        </button>
      </div>

      {snapshot.note ? (
        <Card className="border-amber-300/20 bg-amber-300/[0.08] p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 text-amber-100" size={18} />
            <p className="text-sm leading-6 text-amber-50">{snapshot.note}</p>
          </div>
        </Card>
      ) : null}

      {refreshError ? (
        <Card className="border-rose-400/20 bg-rose-400/[0.06] p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 text-rose-100" size={18} />
            <p className="text-sm leading-6 text-rose-100">{refreshError}</p>
          </div>
        </Card>
      ) : null}

      <SummaryCards snapshot={snapshot} watchlistCount={watchlist.length} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_24rem]">
        <CoinTable
          coins={sortedCoins}
          search={search}
          selectedCoinId={selectedCoin?.id ?? null}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSearchChange={setSearch}
          onSortChange={handleSortChange}
          onSelectCoin={handleSelectCoin}
          onToggleFavorite={toggleWatchlist}
          isFavorite={isFavorite}
        />

        <div className="space-y-6">
          {selectedCoin ? (
            <>
              <CoinDetailPanel
                coin={selectedCoin}
                isFavorite={isFavorite(selectedCoin.id)}
                onToggleFavorite={toggleWatchlist}
              />
              <HistoryChartCard
                coin={selectedCoin}
                history={history}
                isLoading={isHistoryLoading}
                error={historyError}
              />
            </>
          ) : (
            <Card className="p-5">
              <p className="text-lg font-medium text-white">No coin selected</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Choose an asset from the table to load its detail panel and chart.
              </p>
            </Card>
          )}

          <TopMovers
            topGainers={snapshot.topGainers}
            topLosers={snapshot.topLosers}
          />
          <WatchlistPanel
            coins={watchlistCoins}
            selectedCoinId={selectedCoin?.id ?? null}
            onSelectCoin={handleSelectCoin}
          />
        </div>
      </div>
    </div>
  );
}
