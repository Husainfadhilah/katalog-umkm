import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CreateMerchantInput, Merchant, MerchantFormValues } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantFormProps {
  onSubmit: (input: CreateMerchantInput) => Promise<void>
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

function validate(values: MerchantFormValues): FormErrors {
  const errors: FormErrors = {}
  const minOrder = Number(values.min_order)

  if (!values.name.trim()) errors.name = 'Nama toko wajib diisi'
  if (!values.city.trim()) errors.city = 'Kota wajib diisi'
  if (values.min_order.trim() === '' || Number.isNaN(minOrder) || minOrder < 0) {
    errors.min_order = 'Minimal order harus angka 0 atau lebih'
  }
  if (!values.agree) errors.agree = 'Kamu harus menyetujui syarat kemitraan'

  return errors
}

function toInput(values: MerchantFormValues): CreateMerchantInput {
  const promo = values.promo_text.trim()

  return {
    name: values.name.trim(),
    city: values.city.trim(),
    tier: values.tier,
    min_order: Number(values.min_order),
    is_open: true,
    rating: 0,
    ...(promo ? { promo_text: promo } : {}),
  }
}

export default function MerchantForm({ onSubmit }: MerchantFormProps) {
  const [formValues, setFormValues] = useState<MerchantFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const newErrors = validate(formValues)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setIsSubmitting(true)
    setSubmitError('')

    try {
      await onSubmit(toInput(formValues))
      setFormValues(initialValues)
    } catch (error) {
      console.error(error)
      setSubmitError('Gagal menyimpan mitra. Pastikan server berjalan, lalu coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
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

        {submitError && (
          <p role="alert" className="form-error">
            {submitError}
          </p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Menyimpan...' : 'Daftar'}
        </button>
      </form>

      <div className="merchant-preview">
        <MerchantCard merchant={previewMerchant} />
      </div>
    </div>
  )
}