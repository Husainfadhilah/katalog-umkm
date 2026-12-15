export type MerchantTier = 'reguler' | 'unggulan' | 'verified'

export interface Merchant {
  id: number
  name: string
  city: string
  tier: MerchantTier
  rating: number
  is_open: boolean
  min_order: number
  promo_text?: string
}

export interface MerchantFormValues {
  name: string
  city: string
  tier: MerchantTier
  min_order: string
  promo_text: string
  agree: boolean
}

export type statusProduct = 'open'|'closed'

export interface Product {
  id: number
  sku: string // Kolom tambahan kode unik barang
  name: string
  description: string
  price: number
  stock: number
  status: statusProduct
  category_id: number
  merchant_name: string
  created_at: string
}

export interface CreateMerchantInput {
  name: string
  city: string
  tier: MerchantTier
  min_order: number
  promo_text?: string
  is_open: boolean
  rating: number
}

