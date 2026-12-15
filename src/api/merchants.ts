import type { Merchant } from "../types/merchant";
import { fetchJson } from "./http";

export function getMerchants(): Promise<Merchant[]> {
  return fetchJson<Merchant[]>("/merchants");
}