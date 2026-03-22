import type { DataSource } from "@/src/services/crypto/types";

export interface ApiMeta {
  source: DataSource;
  generatedAt: string;
  note?: string;
}

export interface ApiResponse<T> {
  data: T;
  meta: ApiMeta;
}
