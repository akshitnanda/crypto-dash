import { DashboardClient } from "@/src/components/dashboard/dashboard-client";
import { SiteHeader } from "@/src/components/layout/site-header";
import { DEFAULT_SELECTED_COIN_ID } from "@/src/config/coins";
import { getCoinHistory, getMarketSnapshot } from "@/src/services/crypto/coingecko";

export default async function DashboardPage() {
  const snapshotResult = await getMarketSnapshot();
  const selectedCoinId =
    snapshotResult.data.featured[0]?.id ?? DEFAULT_SELECTED_COIN_ID;
  const historyResult = await getCoinHistory(selectedCoinId);

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <SiteHeader />
        <DashboardClient
          initialSnapshot={snapshotResult.data}
          initialHistory={historyResult.data}
        />
      </div>
    </main>
  );
}
