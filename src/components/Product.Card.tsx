import type { Product } from "../types/product";
import { formatRupiah } from "../utils/format";
import { Link } from 'react-router-dom'

interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    return (
        <article className="product-card">
            <h3>
            <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: '#2b6cb0' }}>
                {product.name}
            </Link>
            </h3>

            {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}

            <p>{product.description}</p>

            <p>
                <strong>{formatRupiah(product.price)}</strong>
            </p>

            {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
          tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
            <p className={isOutOfStock ? "stock warning" : ""}>
                {isOutOfStock ? "stock-habis" : `stock : ${product.stock}`}
            </p>

            <p>
                <small>UMKM: {product.merchant_name}</small>
            </p>
            <p className="product-sku">
                <small>Kode SKU: {product.sku}</small>            
            </p>

            
        </article>
    )
}

export default ProductCard