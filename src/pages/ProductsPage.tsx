// src/pages/ProductsPage.tsx
import { useEffect, useState } from "react";
import { createProduct2, getProducts } from "../api/product";
import ProductList from "../components/product.list";
import ProductForm from "../components/ProductForm";
import type { CreateProductInput, Product } from "../types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreateProduct(input: CreateProductInput) {
    // Kirim ke server, lalu tambahkan ke daftar tanpa reload
    const newProduct = await createProduct2(input);
    setProducts((currentProducts) => [...currentProducts, newProduct]);
  }

  if (isLoading)
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;

  if (errorMessage !== null)
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );

  return (
    <section>
      <ProductForm onSubmit={handleCreateProduct} />
      <hr style={{ margin: "24px 0", border: "none", borderTop: "1px solid #e2e8f0" }} />
      <p>Menampilkan {products.length} produk dari server</p>
      <ProductList products={products} />
    </section>
  );
}