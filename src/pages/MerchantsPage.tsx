// src/pages/MerchantsPage.tsx
import MerchantList from "../components/MerchantList";
import { merchants } from "../data/merchants";

export default function MerchantsPage() {
  return (
    <div>
      <h2>Daftar Mitra UMKM</h2>
      <MerchantList merchants={merchants} />
    </div>
  );
}
