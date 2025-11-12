import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import { Link } from "react-router-dom";

/**
 * ProductItem represents a single product with image, title,
 * price, rating, discount and "Add to Cart" button
 */
function ProductItem({ product }) {
  const dispatch = useDispatch();

  // Dispatch addItem action to add product to cart with quantity 1
  const handleAddToCart = () => {
    dispatch(addItem({ id: product.id, product, quantity: 1 }));
  };

  // Calculate discounted price if discountPercentage is available
  const discountedPrice = product.discountPercentage
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <div className="product-item">
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>

      <div className="price-section">
        {product.discountPercentage && (
          <p className="discounted-price">${discountedPrice.toFixed(2)}</p>
        )}
        <p
          className={`price ${
            product.discountPercentage ? "strikethrough" : ""
          }`}
        >
          ${product.price.toFixed(2)}
        </p>
      </div>

      <div className="rating">
        <span>⭐ {product.rating.toFixed(1)}</span>
      </div>

      <button onClick={handleAddToCart} className="add-to-cart-btn">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductItem;
