// src/components/ProductCrudForm.tsx
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type {
  CreateProductInput,
  Product,
  ProductStatus,
} from "../types/product";

interface ProductCrudFormProps {
  mode: "create" | "edit";
  initialProduct?: Product;
  onSubmit: (input: CreateProductInput) => Promise<void>;
}

interface FormValues {
  name: string;
  description: string;
  price: string;
  stock: string;
  status: ProductStatus;
  merchant_name: string;
  sku: string;
}

function getInitialValues(product?: Product): FormValues {
  if (!product) {
    return {
      name: "",
      description: "",
      price: "",
      stock: "",
      status: "active",
      merchant_name: "",
      sku: "",
    };
  }

  return {
    name: product.name ?? "",
    description: product.description ?? "",
    price: String(product.price ?? 0),
    stock: String(product.stock ?? 0),
    status: product.status ?? "active",
    merchant_name: product.merchant_name ?? "",
    sku: product.sku ?? "",
  };
}

function ProductCrudForm({
  mode,
  initialProduct,
  onSubmit,
}: ProductCrudFormProps) {
  const isEdit = mode === "edit";
  const [values, setValues] = useState<FormValues>(() =>
    getInitialValues(initialProduct),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errorMessage) setErrorMessage(null);
    if (successMessage) setSuccessMessage(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = values.name.trim();
    const trimmedMerchant = values.merchant_name.trim();
    const parsedPrice = Number(values.price);
    const parsedStock = Number(values.stock);

    if (!trimmedName) {
      setErrorMessage("Nama produk wajib diisi.");
      return;
    }
    if (!trimmedMerchant) {
      setErrorMessage("Nama UMKM wajib diisi.");
      return;
    }
    if (
      values.price.trim() === "" ||
      Number.isNaN(parsedPrice) ||
      parsedPrice < 0
    ) {
      setErrorMessage("Harga harus berupa angka 0 atau lebih.");
      return;
    }
    if (
      values.stock.trim() === "" ||
      Number.isNaN(parsedStock) ||
      parsedStock < 0
    ) {
      setErrorMessage("Stok harus berupa angka 0 atau lebih.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      await onSubmit({
        name: trimmedName,
        description: values.description.trim(),
        price: parsedPrice,
        stock: parsedStock,
        status: values.status,
        category_id: initialProduct?.category_id ?? 1,
        merchant_name: trimmedMerchant,
        sku: values.sku.trim(),
      });

      if (!isEdit) {
        setValues(getInitialValues());
        setSuccessMessage("Produk baru berhasil ditambahkan.");
      } else {
        setSuccessMessage("Perubahan produk berhasil disimpan.");
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menyimpan data produk.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="product-crud-form" onSubmit={handleSubmit}>
      <div className="product-crud-grid">
        <label>
          Nama Produk
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Contoh: Keripik Tempe Original"
            required
          />
        </label>

        <label>
          Nama UMKM
          <input
            type="text"
            name="merchant_name"
            value={values.merchant_name}
            onChange={handleChange}
            placeholder="Contoh: Dapur Bu Sari"
            required
          />
        </label>

        <label>
          Harga (Rp)
          <input
            type="number"
            name="price"
            min="0"
            value={values.price}
            onChange={handleChange}
            placeholder="0"
            required
          />
        </label>

        <label>
          Stok
          <input
            type="number"
            name="stock"
            min="0"
            value={values.stock}
            onChange={handleChange}
            placeholder="0"
            required
          />
        </label>

        <label>
          Status
          <select name="status" value={values.status} onChange={handleChange}>
            <option value="active">Aktif</option>
            <option value="draft">Draft</option>
          </select>
        </label>

        <label>
          Kode SKU
          <input
            type="text"
            name="sku"
            value={values.sku}
            onChange={handleChange}
            placeholder="Opsional (contoh: SKU-001)"
          />
        </label>
      </div>

      <label className="product-crud-full">
        Deskripsi
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Deskripsi singkat produk..."
        />
      </label>

      {errorMessage !== null && (
        <p role="alert" className="crud-feedback crud-feedback-error">
          {errorMessage}
        </p>
      )}

      {successMessage !== null && (
        <p role="status" className="crud-feedback crud-feedback-success">
          {successMessage}
        </p>
      )}

      <div className="product-crud-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Menyimpan..."
            : isEdit
              ? "Simpan Perubahan"
              : "Simpan Produk"}
        </button>
      </div>
    </form>
  );
}

export default ProductCrudForm;
