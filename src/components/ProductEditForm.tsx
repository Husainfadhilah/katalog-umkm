
import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import type { Product, UpdateProductInput } from '../types/product'

interface ProductEditFormProps {
  product: Product
  onSave: (input: UpdateProductInput) => Promise<void>
  onCancel: () => void
}

function ProductEditForm({ product, onSave, onCancel }: ProductEditFormProps) {
  const [field, setField] = useState({
    name: String(product.name),
    price: String(product.price),
    stock: String(product.stock),
    description: String(product.description),
    merchant_name: String(product.merchant_name),
  })

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const fields = [
    { name: 'name', label: 'Nama', type: 'text' },
    { name: 'price', label: 'Harga (Rp)', type: 'number' },
    { name: 'stock', label: 'Stok', type: 'number' },
    { name: 'description', label: 'Deskripsi', type: 'text' },
    { name: 'merchant_name', label: 'Nama Merchant', type: 'text' },
  ] as const

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target

    setField((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      await onSave({
        name: field.name,
        price: Number(field.price),
        stock: Number(field.stock),
        description: field.description,
        merchant_name: field.merchant_name,
      })
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Gagal menyimpan perubahan'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="product-edit-form" onSubmit={handleSubmit}>
      <h4>Edit Produk</h4>

      {fields.map((fieldItem) => (
        <div key={fieldItem.name}>
          <label>
            {fieldItem.label}:
            <input
              type={fieldItem.type}
              name={fieldItem.name}
              value={field[fieldItem.name]}
              onChange={handleChange}
              min={fieldItem.type === 'number' ? '0' : undefined}
              required
            />
          </label>
        </div>
      ))}

      {errorMessage && (
        <p role="alert" style={{ color: 'red' }}>
          {errorMessage}
        </p>
      )}

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </button>

        <button type="button" onClick={onCancel} disabled={isSubmitting}>
          Batal
        </button>
      </div>
    </form>
  )
}

export default ProductEditForm
