import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="details-container">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back to Products
      </button>

      <div className="details-card">
        <img src={product.image} alt={product.name} />
        <div className="info">
          <h2>{product.name}</h2>
          <p className="brand">{product.brand}</p>

          {/* Rating */}
          {product.rating && <p>⭐ {product.rating} / 5</p>}

          <p>{product.description}</p>

          {/* Price + Discount */}
          <h3>
            ${product.price}
            {product.discount && (
              <span className="discount"> {product.discount}</span>
            )}
          </h3>

          {/* Product Details Section */}
          <div className="product-details">
            <h4>Product Details</h4>
            <p>
              <b>Category:</b> Beauty
            </p>
            <p>
              <b>Stock:</b> {product.stock ? product.stock + " available" : "N/A"}
            </p>
            <p>
              <b>SKU:</b> {product.sku || "N/A"}
            </p>
            <p>
              <b>Weight:</b> {product.weight || "N/A"}
            </p>
          </div>

          {/* Tags */}
          <div className="tags">
            <span className="tag">beauty</span>
            <span className="tag">
              {product.name.toLowerCase().split(" ")[1] || "product"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
