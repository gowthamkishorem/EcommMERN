import React from "react";
import { useDispatch } from "react-redux";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

/**
 * CartItem component to display a single item in the cart with quantity controls.
 * Props:
 *  - item: { id, product, quantity }
 */
function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product, quantity } = item;

  const handleRemove = () => {
    dispatch(removeItem(item.id));
  };

  const handleIncrease = () => {
    dispatch(increaseQuantity(item.id));
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(item.id));
  };

  return (
    <div className="cart-item">
      <img src={product.thumbnail} alt={product.title} />
      <div className="cart-item-info">
        <h4>{product.title}</h4>
        <p>${product.price.toFixed(2)}</p>
        <div className="quantity-control">
          <button onClick={handleDecrease} aria-label="Decrease quantity">
            -
          </button>
          <span>{quantity}</span>
          <button onClick={handleIncrease} aria-label="Increase quantity">
            +
          </button>
        </div>
        <button className="remove-btn" onClick={handleRemove}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
