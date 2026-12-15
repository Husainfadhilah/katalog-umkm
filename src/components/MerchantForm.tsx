import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Merchant, MerchantFormValues } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantFormProps {
  onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void
}

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>

const initialValues: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
}

export default function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
  const [formValues, setFormValues] = useState<MerchantFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    const nextValue =
      event.target instanceof HTMLInputElement && event.target.type === 'checkbox'
        ? event.target.checked
        : value

    setFormValues((prev) => ({ ...prev, [name]: nextValue }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newErrors: FormErrors = {}
    const minOrder = Number(formValues.min_order)

    if (!formValues.name.trim()) newErrors.name = 'Nama toko wajib diisi'
    if (!formValues.city.trim()) newErrors.city = 'Kota wajib diisi'
    if (formValues.min_order.trim() === '' || Number.isNaN(minOrder) || minOrder < 0) {
      newErrors.min_order = 'Minimal order harus angka 0 atau lebih'
    }
    if (!formValues.agree) newErrors.agree = 'Kamu harus menyetujui syarat kemitraan'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const promo = formValues.promo_text.trim()

    onSubmitMerchant({
      name: formValues.name.trim(),
      city: formValues.city.trim(),
      tier: formValues.tier,
      rating: 0,
      is_open: true,
      min_order: minOrder,
      ...(promo ? { promo_text: promo } : {}),
    })

    setFormValues(initialValues)
    setErrors({})
  }

  const previewMinOrder = Number(formValues.min_order)

  const previewMerchant: Merchant = {
    id: 0,
    name: formValues.name.trim() || '(belum diisi)',
    city: formValues.city,
    tier: formValues.tier,
    rating: 0,
    is_open: true,
    min_order: previewMinOrder >= 0 ? previewMinOrder : 0,
    promo_text: formValues.promo_text.trim() || undefined,
  }

  return (
    <div className="merchant-form-layout">
      <form className="merchant-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Nama Toko</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formValues.name}
            onChange={handleChange}
            className={errors.name ? 'input-invalid' : ''}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="city">Kota</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formValues.city}
            onChange={handleChange}
            className={errors.city ? 'input-invalid' : ''}
          />
          {errors.city && <p className="form-error">{errors.city}</p>}
        </div>

        <div>
          <label htmlFor="tier">Tier</label>
          <select id="tier" name="tier" value={formValues.tier} onChange={handleChange}>
            <option value="reguler">Reguler</option>
            <option value="unggulan">Unggulan</option>
            <option value="verified">Verified</option>
          </select>
        </div>

        <div>
          <label htmlFor="min_order">Minimal Order (Rp)</label>
          <input
            id="min_order"
            name="min_order"
            type="number"
            value={formValues.min_order}
            onChange={handleChange}
            className={errors.min_order ? 'input-invalid' : ''}
          />
          {errors.min_order && <p className="form-error">{errors.min_order}</p>}
        </div>

        <div>
          <label htmlFor="promo_text">Teks Promo (opsional)</label>
          <textarea
            id="promo_text"
            name="promo_text"
            value={formValues.promo_text}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            id="agree"
            name="agree"
            type="checkbox"
            checked={formValues.agree}
            onChange={handleChange}
            className={errors.agree ? 'input-invalid' : ''}
          />
          <label htmlFor="agree">Saya menyetujui syarat kemitraan</label>
          {errors.agree && <p className="form-error">{errors.agree}</p>}
        </div>

        <button type="submit">Daftar</button>
      </form>

      <div className="merchant-preview">
        <MerchantCard merchant={previewMerchant} />
      </div>
    </div>
  )
}