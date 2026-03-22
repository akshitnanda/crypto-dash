import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoinDetailPageClient } from "@/src/components/dashboard/coin-detail-page-client";
import { getSupportedCoin, isSupportedCoin } from "@/src/config/coins";
import { getCoinHistory, getMarketSnapshot } from "@/src/services/crypto/coingecko";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ coinId: string }>;
}): Promise<Metadata> {
  const { coinId } = await params;
  const coin = getSupportedCoin(coinId);

  return {
    title: coin ? `${coin.name} | Pulse Ledger` : "Pulse Ledger",
  };
}

export default async function CoinPage({
  params,
}: {
  params: Promise<{ coinId: string }>;
}) {
  const { coinId } = await params;

  if (!isSupportedCoin(coinId)) {
    notFound();
  }

  const [snapshotResult, historyResult] = await Promise.all([
    getMarketSnapshot([coinId]),
    getCoinHistory(coinId),
  ]);
  const coin = snapshotResult.data.coins[0];

  if (!coin) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
            Asset focus
          </p>
          <h1 className="mt-2 text-4xl font-semibold text-white">{coin.name}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            This route reuses the same typed service layer as the dashboard, which is
            the kind of clean seam you want before splitting services for a cloud
            deployment exercise.
          </p>
        </div>

        <CoinDetailPageClient coin={coin} initialHistory={historyResult.data} />
      </div>
    </main>
  );
}
