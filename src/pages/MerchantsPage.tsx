import { useEffect, useState } from "react";
import { getMerchants } from "../api/merchants";
import MerchantForm from "../components/MerchantForm";
import MerchantList from "../components/MerchantList";
import type { Merchant } from "../types/merchant";

type StatusFilter = "semua" | "buka" | "tutup";

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: "semua", label: "Semua" },
  { value: "buka", label: "Buka" },
  { value: "tutup", label: "Tutup" },
];

const emptyMessages: Record<StatusFilter, string> = {
  semua: "Belum ada mitra UMKM yang terdaftar.",
  buka: "Tidak ada mitra yang sedang buka.",
  tutup: "Tidak ada mitra yang sedang tutup.",
};

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("semua");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    let ignore = false;

    async function loadMerchants() {
      try {
        const data = await getMerchants();
        if (!ignore) setMerchants(data);
      } catch (error) {
        console.error(error);
        if (!ignore) {
          setErrorMessage(
            "Gagal memuat data mitra. Pastikan server berjalan, lalu muat ulang halaman.",
          );
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    void loadMerchants();

    return () => {
      ignore = true;
    };
  }, []);

  // Sementara hanya masuk ke state. Diganti POST di Tahap 5.
  const handleAddMerchant = (merchant: Omit<Merchant, "id">) => {
    setMerchants((current) => [...current, { ...merchant, id: Date.now() }]);
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  };

  // Dihitung saat render, bukan disimpan di state
  const visibleMerchants = merchants.filter((merchant) => {
    if (statusFilter === "buka") return merchant.is_open;
    if (statusFilter === "tutup") return !merchant.is_open;
    return true;
  });

    const visibleCount = visibleMerchants.length;

  useEffect(() => {
    document.title = `Direktori Mitra (${visibleCount})`;

    return () => {
      document.title = "Katalog UMKM";
    };
  }, [visibleCount]);
  
  if (isLoading) return <p>Sedang memuat data mitra...</p>;
  if (errorMessage) return <p role="alert">{errorMessage}</p>;

  return (
    <>
      <MerchantForm onSubmitMerchant={handleAddMerchant} />

      <div className="merchant-filters">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={
              option.value === statusFilter ? "filter-btn filter-active" : "filter-btn"
            }
            onClick={() => setStatusFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p>Favorit: {favoriteIds.length} mitra</p>

      <MerchantList
        merchants={visibleMerchants}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
        emptyMessage={emptyMessages[statusFilter]}
      />
    </>
  );
}