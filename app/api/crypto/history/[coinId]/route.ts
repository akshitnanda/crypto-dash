import { isSupportedCoin } from "@/src/config/coins";
import { getCoinHistory } from "@/src/services/crypto/coingecko";
import type { CoinHistory } from "@/src/services/crypto/types";
import type { ApiResponse } from "@/src/types/api";

export async function GET(
  request: Request,
  context: { params: Promise<{ coinId: string }> },
) {
  const { coinId } = await context.params;

  if (!isSupportedCoin(coinId)) {
    return Response.json({ error: "Unsupported coin id." }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const days = Number(searchParams.get("days") ?? "7");
  const result = await getCoinHistory(coinId, Number.isFinite(days) ? days : 7);

  const body: ApiResponse<CoinHistory> = {
    data: result.data,
    meta: {
      source: result.source,
      generatedAt: new Date().toISOString(),
      note: result.note,
    },
  };

  return Response.json(body, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
