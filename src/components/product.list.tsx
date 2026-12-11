// src/components/ProductList.tsx
import type { Product } from "../types/product";
import ProductCard from "./Product.Card";

function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;