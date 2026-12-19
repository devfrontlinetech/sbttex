import { FaHeart, FaShoppingCart } from "react-icons/fa";
import "../../../assets/css/element/product-overlay.css";

const ProductOverlay = ({ product, onWishlist, onCart }) => {
  return (
    <div className="product-overlay">
      <h3 className="product-name">{product.name}</h3>
      <p className="price">${product.price}</p>

      <div className="overlay-actions">
        <button
          className="icon-btn wish"
          onClick={(e) => {
            e.stopPropagation();
            onWishlist(product);
          }}
        >
          <FaHeart />
        </button>
 
        <button
          className="icon-btn cart"
          onClick={(e) => {
            e.stopPropagation();
            onCart(product);
          }}
        >
          <FaShoppingCart />
        </button>
      </div>
    </div>
  );
};

export default ProductOverlay;
