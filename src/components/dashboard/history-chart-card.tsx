"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/src/components/ui/card";
import { formatPrice } from "@/src/lib/formatters";
import { formatDateTime } from "@/src/lib/time";
import type { CoinHistory, CoinMarket } from "@/src/services/crypto/types";

interface HistoryChartCardProps {
  coin: CoinMarket;
  history: CoinHistory | null;
  isLoading: boolean;
  error: string | null;
}

export function HistoryChartCard({
  coin,
  history,
  isLoading,
  error,
}: HistoryChartCardProps) {
  const chartData =
    history?.points.map((point) => ({
      price: point.price,
      label: new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
      }).format(point.timestamp),
    })) ?? [];

  const lineColor = coin.priceChange24h >= 0 ? "#4ade80" : "#fb7185";

  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Price action
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">
            {coin.name} 7 day view
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          {history ? `Updated ${formatDateTime(history.lastUpdated)}` : "Waiting for chart"}
        </p>
      </div>

      {isLoading ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/35 text-sm text-slate-400">
          Loading chart data...
        </div>
      ) : error ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-rose-400/20 bg-rose-400/[0.06] px-6 text-center text-sm leading-6 text-rose-100">
          {error}
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-white/10 bg-slate-950/35 text-sm text-slate-400">
          No chart points available for this asset yet.
        </div>
      ) : (
        <div className="h-72 rounded-3xl border border-white/8 bg-slate-950/35 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.14)" strokeDasharray="4 4" />
              <XAxis
                dataKey="label"
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                minTickGap={32}
              />
              <YAxis
                tick={{ fill: "#94a3b8", fontSize: 12 }}
                tickFormatter={(value: number) => formatPrice(value)}
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(8, 16, 27, 0.96)",
                  borderColor: "rgba(148, 163, 184, 0.18)",
                  borderRadius: "20px",
                }}
                labelStyle={{ color: "#cbd5e1" }}
                formatter={(value) => formatPrice(Number(value ?? 0))}
                labelFormatter={(label) => String(label ?? "")}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke={lineColor}
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 5, fill: lineColor, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
