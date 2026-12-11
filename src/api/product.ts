// src/api/products.ts
import type { Product } from '../types/product'
import  fetchJson from './http'

// Fungsi bersih dan terisolasi untuk mengambil daftar produk
export function getProducts(): Promise<Product[]> {
  return fetchJson<Product[]>('/products')
}