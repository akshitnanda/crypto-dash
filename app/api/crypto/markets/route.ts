import { DEFAULT_COIN_IDS, filterSupportedCoinIds } from "@/src/config/coins";
import { getMarketSnapshot } from "@/src/services/crypto/coingecko";
import type { DashboardSnapshot } from "@/src/services/crypto/types";
import type { ApiResponse } from "@/src/types/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const idsParam = searchParams.get("ids");
  const ids = idsParam
    ? filterSupportedCoinIds(
        idsParam
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
      )
    : DEFAULT_COIN_IDS;

  const result = await getMarketSnapshot(ids);
  const body: ApiResponse<DashboardSnapshot> = {
    data: result.data,
    meta: {
      source: result.source,
      generatedAt: new Date().toISOString(),
      note: result.note,
    },
  };

  return Response.json(body, {
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
