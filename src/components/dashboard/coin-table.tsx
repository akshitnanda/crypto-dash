import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpDown, Search, Star } from "lucide-react";
import { Card } from "@/src/components/ui/card";
import {
  cx,
  formatCompactCurrency,
  formatPercent,
  formatPrice,
} from "@/src/lib/formatters";
import type { CoinMarket } from "@/src/services/crypto/types";

export type SortKey =
  | "name"
  | "currentPrice"
  | "priceChange24h"
  | "marketCap"
  | "totalVolume";

export type SortDirection = "asc" | "desc";

interface CoinTableProps {
  coins: CoinMarket[];
  search: string;
  selectedCoinId: string | null;
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSearchChange: (value: string) => void;
  onSortChange: (nextSortKey: SortKey) => void;
  onSelectCoin: (coinId: string) => void;
  onToggleFavorite: (coinId: string) => void;
  isFavorite: (coinId: string) => boolean;
}

const columnConfig: Array<{
  key: SortKey;
  label: string;
}> = [
  { key: "name", label: "Name" },
  { key: "currentPrice", label: "Price" },
  { key: "priceChange24h", label: "24h %" },
  { key: "marketCap", label: "Market cap" },
  { key: "totalVolume", label: "Volume" },
];

export function CoinTable({
  coins,
  search,
  selectedCoinId,
  sortKey,
  sortDirection,
  onSearchChange,
  onSortChange,
  onSelectCoin,
  onToggleFavorite,
  isFavorite,
}: CoinTableProps) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-white/8 px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              Market board
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Search and sort the tracked basket
            </h2>
          </div>

          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3 text-slate-300 focus-within:border-cyan-200/30 focus-within:ring-2 focus-within:ring-cyan-200/20 lg:min-w-80">
            <Search size={18} className="text-slate-500" />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by name or symbol"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </label>
        </div>
      </div>

      {coins.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="text-left">
                {columnConfig.map((column) => {
                  const isActive = sortKey === column.key;
                  const SortIcon = !isActive
                    ? ArrowUpDown
                    : sortDirection === "desc"
                      ? ArrowDown
                      : ArrowUp;

                  return (
                    <th
                      key={column.key}
                      className="border-b border-white/8 px-5 py-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 sm:px-6"
                    >
                      <button
                        type="button"
                        onClick={() => onSortChange(column.key)}
                        className="inline-flex items-center gap-2 transition hover:text-white"
                      >
                        {column.label}
                        <SortIcon size={14} />
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <tr
                  key={coin.id}
                  className={cx(
                    "cursor-pointer transition hover:bg-white/[0.03]",
                    selectedCoinId === coin.id ? "bg-cyan-200/[0.06]" : "",
                  )}
                  onClick={() => onSelectCoin(coin.id)}
                >
                  <td className="border-b border-white/6 px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onToggleFavorite(coin.id);
                        }}
                        className={cx(
                          "rounded-full border p-2 transition hover:border-amber-200/30 hover:bg-amber-300/10",
                          isFavorite(coin.id)
                            ? "border-amber-200/30 bg-amber-300/[0.12] text-amber-100"
                            : "border-white/10 bg-white/[0.06] text-slate-500",
                        )}
                        aria-label={
                          isFavorite(coin.id)
                            ? `Remove ${coin.name} from favorites`
                            : `Add ${coin.name} to favorites`
                        }
                      >
                        <Star size={14} fill={isFavorite(coin.id) ? "currentColor" : "none"} />
                      </button>
                      <Image
                        src={coin.image}
                        alt={coin.name}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-white">{coin.name}</p>
                        <p className="text-sm text-slate-400">{coin.symbol}</p>
                      </div>
                    </div>
                  </td>
                  <td className="border-b border-white/6 px-5 py-4 text-white sm:px-6">
                    {formatPrice(coin.currentPrice)}
                  </td>
                  <td
                    className={cx(
                      "border-b border-white/6 px-5 py-4 font-medium sm:px-6",
                      coin.priceChange24h >= 0 ? "text-emerald-300" : "text-rose-300",
                    )}
                  >
                    {formatPercent(coin.priceChange24h)}
                  </td>
                  <td className="border-b border-white/6 px-5 py-4 text-slate-200 sm:px-6">
                    {formatCompactCurrency(coin.marketCap)}
                  </td>
                  <td className="border-b border-white/6 px-5 py-4 text-slate-200 sm:px-6">
                    {formatCompactCurrency(coin.totalVolume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-6 py-12">
          <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/30 p-6">
            <p className="font-medium text-white">No matching coins found</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Try a symbol like BTC or ETH, or clear the search input to restore the
              full list.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
