import products from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductCatalog() {
  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <p>Discover amazing products</p>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;
