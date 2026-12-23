// src/App.tsx
import ContactForm from "./components/ContactForm";
import ProductCounter from "./components/ProductCounter";
import UserProfile from "./components/UserProfile";
import MerchantsPage from "./pages/MerchantPage"; // sesuaikan dengan nama file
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

      <MerchantsPage />

      <ProductCounter />
      <UserProfile />
      <ContactForm />
      <ProductCounter/>
      <SimpleFormPreview />
    </main>
  );
}

export default App;