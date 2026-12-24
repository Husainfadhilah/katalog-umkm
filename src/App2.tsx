// src/App.tsx
import { Routes, Route, Link } from 'react-router-dom'
import MerchantsPage from './pages/MerchantsPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'


// Komponen mini contoh untuk memahami rute statis
function AboutPage() {
  return (
    <div>
      <h2>Tentang Mini Katalog UMKM</h2>
      <p>Aplikasi kurasi produk lokal karya pengusaha UMKM Nusantara.</p>
      <Link to="/">← Kembali ke Beranda</Link>
    </div>
  )
}

function App2() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1>Katalog UMKM Nusantara</h1>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/">Daftar Produk</Link>
          <Link to="/merchants">Daftar Merchant</Link>
          <Link to="/about">Tentang Kami</Link>
        </nav>
      </header>

      {/* TODO: Definisikan rute menggunakan Routes dan Route */}
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/merchants" element={<MerchantsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="*" element={<p>Halaman tidak ditemukan. <Link to="/">Kembali ke Katalog</Link></p>} />
      </Routes>
    </main>
  )
}



export default App2