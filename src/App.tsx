import ProductCounter from "./components/ProductCounter";
import SimpleFormPreview from "./components/SimpleFormPreview";
import MerchantsPage from "./pages/MerchantsPage";
import ProductsPage from "./pages/ProductsPage";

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
      <MerchantsPage />
      <ProductCounter />
      <SimpleFormPreview />
    </main>
  );
}

export default App;