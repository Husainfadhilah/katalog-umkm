import type { Product } from "../types/product";
import { formatRupiah } from "../utils/format";
import { Link } from 'react-router-dom'
// src/components/ProductCard.tsx
import { useState } from 'react'
import type { Product } from '../types/product'
import type {UpdateProductInput } from '../types/product'
import { formatRupiah } from '../utils/format'
import ProductEditForm from './ProductEditForm'

interface ProductCardProps {
  product: Product
  onDelete: (id: number) => Promise<void>
  onSave: (id: number, input: UpdateProductInput) => Promise<void>
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    return (
        <article className="product-card">
            <h3>
            <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: '#2b6cb0' }}>
                {product.name}
            </Link>
            </h3>

            {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}
function ProductCard({ product, onDelete, onSave }: ProductCardProps) {
  // State lokal untuk menentukan apakah kartu ini sedang dalam mode edit
  const [isEditing, setIsEditing] = useState<boolean>(false)
  const isOutOfStock = product.stock === 0

  async function handleDeleteClick() {
    // Dialog konfirmasi bawaan browser untuk mencegah salah pencet
    const isConfirmed = window.confirm(`Apakah Anda yakin ingin menghapus "${product.name}"?`)
    if (isConfirmed) {
      await onDelete(product.id)
    }
  }

  // JIKA SEDANG DALAM MODE EDIT: Tampilkan formulir edit
  if (isEditing) {
    return (
      <article className="product-card">
        <h3>{product.name}</h3>
        <ProductEditForm
          product={product}
          onCancel={() => setIsEditing(false)}
          onSave={async (input) => {
            // TODO 1: Panggil prop onSave dengan mengirimkan product.id dan input baru
            await onSave(product.id, input)
            // Tutup kembali mode edit setelah berhasil
            setIsEditing(false)
          }}
        />
      </article>
    )
  }

  // TAMPILAN NORMAL KARTU
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      {product.status === 'draft' && <span className="badge">Draft</span>}
      <p>{product.description}</p>
      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>
      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>
      <p>
        <small>UMKM: {product.merchant_name}</small>
      </p>

            <p>
                <small>UMKM: {product.merchant_name}</small>
            </p>
            <p className="product-sku">
                <small>Kode SKU: {product.sku}</small>            
            </p>

            
        </article>
    )
      {/* Tombol Aksi Edit & Hapus */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
        <button type="button" onClick={handleDeleteClick}>
          Hapus
        </button>
      </div>
    </article>
  )
}

export default ProductCard