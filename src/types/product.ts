// src/types/product.ts

// Union type: status hanya boleh salah satu dari dua kata ini persis
export type ProductStatus = 'active' | 'draft'

// Interface: mendeskripsikan bentuk lengkap data satu produk
export interface Product {
  id: number
  sku: string 
  name: string
  description: string
  price: number
  stock: number
  status: ProductStatus
  category_id: number
  merchant_name: string
  created_at: string
}

export interface CreateProductInput {
  name: string
  description: string
  price: number
  sku:string
  stock: number
  status: ProductStatus
  category_id: number
  merchant_name: string
}

export type UpdateProductInput = Partial<Product>;

// export interface updateProductInput{
//   name?: string
//   description?: string
//   price?: number
//   stock?: number
//   status?: ProductStatus
//   category_id?: number
//   merchant_name?: string
// }