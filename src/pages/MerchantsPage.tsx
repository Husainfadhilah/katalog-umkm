import { useEffect, useState } from "react";
import { getMerchants } from "../api/merchants";
import MerchantForm from "../components/MerchantForm";
import MerchantList from "../components/MerchantList";
import type { Merchant } from "../types/merchant";

export default function MerchantsPage() {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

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

  if (isLoading) return <p>Sedang memuat data mitra...</p>;
  if (errorMessage) return <p role="alert">{errorMessage}</p>;

  return (
    <>
      <MerchantForm onSubmitMerchant={handleAddMerchant} />
      <MerchantList merchants={merchants} />
    </>
  );
}