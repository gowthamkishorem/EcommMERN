import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}?compat=dummy`);
        if (!res.ok) {
          throw new Error(`Error fetching product: ${res.statusText}`);
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addItem({ id: product.id, product, quantity: 1 }));
  };

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!product) return <p>Product not found.</p>;

  const discountedPrice = product.discountPercentage
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <div className="product-detail">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-detail-image"
      />
      <div className="product-detail-info">
        <div className="detail-heading">
          <span>Name:</span> <h2>{product.title}</h2>
        </div>
        <div className="detail-section">
          <h3>Description:</h3>
          <p className="product-detail-description">{product.description}</p>
        </div>
        <div className="detail-section price-block">
          <h3>Price:</h3>
          <div className="detail-price-rating">
            {product.discountPercentage && (
              <p className="discounted-price">
                ${discountedPrice.toFixed(2)}
                <span className="discount-label">
                  -{product.discountPercentage}%
                </span>
              </p>
            )}
            <p
              className={`product-detail-price ${
                product.discountPercentage ? "strikethrough" : ""
              }`}
            >
              ${product.price.toFixed(2)}
            </p>
          </div>
        </div>
        <div className="detail-section">
          <h3>Rating:</h3>
          <div className="rating-block">
            <span className="rating-star">⭐</span>
            <span className="rating-value">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="detail-section">
          <h3>Stock:</h3>
          <p className="stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">In Stock: {product.stock}</span>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </p>
        </div>
        <button
          onClick={handleAddToCart}
          className="add-to-cart-btn"
          disabled={product.stock === 0}
          title={product.stock === 0 ? "Out of stock" : "Add to Cart"}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
