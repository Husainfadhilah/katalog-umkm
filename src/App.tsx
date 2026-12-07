import MerchantList from './components/MerchantList'
import { merchants } from './data/merchants'
import ProductList from './components/product.list'
import { products } from './data/product'
import ProductCounter from './components/ProductCounter'

import './App.css'
import UserProfile from './components/UserProfile'
import ContactForm from './components/ContactForm'



function App() {
  
  return (
    
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      <ProductList products={products} />

      <h2>Direktori Mitra UMKM</h2>
      <MerchantList merchants={merchants} />
      <ProductCounter />
      <UserProfile/>
      <ContactForm/>
    </main>
  )
}

export default App