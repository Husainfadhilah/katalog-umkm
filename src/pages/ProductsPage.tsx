// src/pages/ProductsPage.tsx
import { useEffect, useRef, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../api/product";
import type { UpdateProductInput } from "../types/product";
import ProductCrudForm from "../components/ProductCrudForm";
import ProductList from "../components/product.list";
import type { CreateProductInput, Product } from "../types/product";
import { formatRupiah } from "../utils/format";

type FeatureMode = "tambah" | "edit" | "hapus";

const featureOptions: {
  id: FeatureMode;
  label: string;
  description: string;
}[] = [
  {
    id: "tambah",
    label: "Tambah Produk",
    description: "Buat entri produk baru",
  },
  {
    id: "edit",
    label: "Edit Produk",
    description: "Perbarui data produk",
  },
  {
    id: "hapus",
    label: "Hapus Produk",
    description: "Kelola & hapus produk",
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<FeatureMode>("tambah");
  const [selectedEditId, setSelectedEditId] = useState<number | null>(null);

  const tambahRef = useRef<HTMLDivElement | null>(null);
  const editRef = useRef<HTMLDivElement | null>(null);
  const hapusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProducts();

        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Terjadi kesalahan jaringan",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      ignore = true;
    };
  }, []);

  function navigateToSection(mode: FeatureMode) {
    setActiveMode(mode);

    const targetRef =
      mode === "tambah" ? tambahRef : mode === "edit" ? editRef : hapusRef;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    targetRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  async function handleCreateProduct(input: CreateProductInput) {
    const newProduct = await createProduct(input);
    setProducts((current) => [...current, newProduct]);
  }

  async function handleSaveProduct(id: number, input: UpdateProductInput) {
    const updatedProduct = await updateProduct(id, input);
    setProducts((current) =>
      current.map((product) => (product.id === id ? updatedProduct : product)),
    );
  }

  async function handleDeleteProduct(id: number) {
    try {
      await deleteProduct(id);
      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (error) {
      alert(error instanceof Error ? error.message : "Gagal menghapus produk");
    }
  }


  const selectedProduct =
    products.find((product) => product.id === selectedEditId) ??
    products[0] ??
    null;

  if (isLoading)
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;

  if (errorMessage !== null)
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );

  return (
    <section className="product-crud-page">
      <div className="crud-toolbar">
        <div>
          <h2>Kategori Fitur Produk</h2>
          <p className="crud-subtitle">
            Menampilkan {products.length} produk dari server — pilih fitur untuk
            bergeser ke bagian yang dituju
          </p>
        </div>

        <nav className="crud-nav" aria-label="Pilihan fitur produk">
          {featureOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={
                activeMode === option.id
                  ? "crud-nav-btn is-active"
                  : "crud-nav-btn"
              }
              aria-pressed={activeMode === option.id}
              onClick={() => navigateToSection(option.id)}
            >
              <span className="crud-nav-title">{option.label}</span>
              <span className="crud-nav-desc">{option.description}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="crud-sections-stack">
        <div
          id="bagian-tambah"
          ref={tambahRef}
          className={
            activeMode === "tambah" ? "crud-panel is-active" : "crud-panel"
          }
        >
          <div className="crud-panel-header">
            <div>
              <h3>Tambah Produk</h3>
              <p>Tambahkan produk UMKM baru ke dalam katalog server.</p>
            </div>
          </div>

          <ProductCrudForm mode="create" onSubmit={handleCreateProduct} />
        </div>

        <div
          id="bagian-edit"
          ref={editRef}
          className={
            activeMode === "edit" ? "crud-panel is-active" : "crud-panel"
          }
        >
          <div className="crud-panel-header">
            <div>
              <h3>Edit Produk</h3>
              <p>Pilih produk di bawah ini lalu ubah detail yang diperlukan.</p>
            </div>
          </div>

          {selectedProduct === null ? (
            <p className="crud-empty">Belum ada produk yang dapat diedit.</p>
          ) : (
            <>
              <div
                className="edit-product-picker"
                role="listbox"
                aria-label="Pilih produk untuk diedit"
              >
                {products.map((product) => {
                  const isSelected = product.id === selectedProduct.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={
                        isSelected
                          ? "picker-item is-selected"
                          : "picker-item"
                      }
                      onClick={() => setSelectedEditId(product.id)}
                    >
                      <span className="picker-item-name">{product.name}</span>
                      <span className="picker-item-meta">
                        <span>{formatRupiah(product.price)}</span>
                        <span>Stok {product.stock}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <ProductCrudForm
                key={selectedProduct.id}
                mode="edit"
                initialProduct={selectedProduct}
                onSubmit={(input) =>
                  handleSaveProduct(selectedProduct.id, input)
                }
              />
            </>
          )}
        </div>

        <div
          id="bagian-hapus"
          ref={hapusRef}
          className={
            activeMode === "hapus" ? "crud-panel is-active" : "crud-panel"
          }
        >
          <div className="crud-panel-header">
            <div>
              <h3>Hapus Produk</h3>
              <p>
                Menampilkan {products.length} produk terdaftar. Klik tombol Hapus
                pada kartu produk untuk menghapusnya dari server.
              </p>
            </div>
          </div>

          {products.length === 0 ? (
            <p className="crud-empty">Belum ada produk di server.</p>
          ) : (
            <ProductList
              products={products}
              onDelete={handleDeleteProduct}
              onSave={handleSaveProduct}
            />
          )}
        </div>
      </div>
    </section>
  );
}
