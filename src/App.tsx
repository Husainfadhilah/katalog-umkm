// src/App.tsx
import { useState } from "react";
import MerchantForm from "./components/MerchantForm";
import MerchantList from "./components/MerchantList";
import ProductCounter from "./components/ProductCounter";
import { merchants as initialMerchants } from "./data/merchants";
import ProductsPage from "./pages/ProductsPage";
import SimpleFormPreview from "./components/SimpleFormPreview";
import type { Merchant } from "./types/merchant";

function App() {
  const [merchants, setMerchants] = useState<Merchant[]>(initialMerchants);

  const handleAddMerchant = (merchant: Omit<Merchant, "id">) => {
    const newMerchant: Merchant = { ...merchant, id: Date.now() };
    setMerchants((prev) => [...prev, newMerchant]);
  };

  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}
    >
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantForm onSubmitMerchant={handleAddMerchant} />
      <MerchantList merchants={merchants} />

      <ProductCounter/>
      <SimpleFormPreview />
    </main>
  );
}

export default App;