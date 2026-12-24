// src/pages/MerchantsPage.tsx
import { useEffect, useState } from "react";
import type { Merchant } from "../types/merchant";
import MerchantList from "../components/MerchantList";
import { createMerchant, deleteMerchant, getMerchants } from "../api/merchant"

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getMerchants();

        if (!ignore) {
          setMerchants(data);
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

  async function handleCreateMerchant() {
    try {
      const newMerchant = await createMerchant({
        name: "UMKM Baru",
        city: "Yogyakarta",
        tier: "reguler",
        min_order: 0,
        is_open: true,
        rating: 0,
      });
      setMerchants((current) => [...current, newMerchant]);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Gagal menambah UMKM");
    }
  }

  async function handleDeleteMerchant(id: number) {
    try {
      await deleteMerchant(id);
      setMerchants((current) => current.filter((m) => m.id !== id));
    } catch (error) {
      alert(error instanceof Error ? error.message : "Gagal menghapus UMKM");
    }
  }

  if (isLoading)
    return <p className="loading-state">Sedang memuat data UMKM...</p>;

  if (errorMessage !== null)
    return (
      <p role="alert" className="error-state">
        Gagal memuat UMKM: {errorMessage}
      </p>
    );

  return (
    <section>
      <p>Menampilkan {merchants.length} UMKM dari server</p>
      <button onClick={handleCreateMerchant}>Tambah UMKM</button>
      <MerchantList merchants={merchants} onDelete={handleDeleteMerchant} />
    </section>
  );
}