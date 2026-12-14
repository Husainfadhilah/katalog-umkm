// src/App.tsx
import MerchantList from "./components/MerchantList";
import ProductCounter from "./components/ProductCounter";
import { merchants } from "./data/merchants";
import ProductsPage from "./pages/ProductsPage";
import SimpleFormPreview from "./components/SimpleFormPreview";

function App() {
  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}
    >
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantList merchants={merchants} />

      <ProductCounter/>
      <SimpleFormPreview />
    </main>
  );
}

export default App;