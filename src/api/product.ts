// src/api/products.ts
import type { CreateProductInput, Product } from '../types/product'
import request from './http'


// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<Product[]> {
  return request<Product[]>({
    method: "GET",
    url: "/products",
  })
}

export async function createProduct2(
  data: CreateProductInput,
): Promise<Product> {
  return await request<Product>({
    method: "POST",
    url: "/products",
    data: {
      ...data,
      created_at: new Date().toISOString(),
      id: Math.floor(Math.random() * 99999),
    }
  })
}