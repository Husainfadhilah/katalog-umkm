// src/api/merchant.ts
import type { CreateMerchantInput, Merchant } from "../types/merchant";
import request from "./http";

export async function getMerchants(): Promise<Merchant[]> {
  return await request<Merchant[]>({
    method: "GET",
    url: "/merchants",
  });
}

export async function createMerchant(
  input: CreateMerchantInput,
): Promise<Merchant> {
  return await request<Merchant>({
    method: "POST",
    url: "/merchants",
    data: input,
  });
}

export async function deleteMerchant(id: number): Promise<void> {
  return await request<void>({
    method: "DELETE",
    url: `/merchants/${id}`,
  });
}