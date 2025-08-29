import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="brand">{product.brand}</p>
      <p className="price">${product.price}</p>
      <span className="discount">{product.discount}</span>
      <Link to={`/product/${product.id}`}>
        <button className="btn">View Details</button>
      </Link>
    </div>
  );
}

export default ProductCard;
