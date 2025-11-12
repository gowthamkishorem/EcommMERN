import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleProceedToPayment = () => {
    if (cartItems.length > 0) {
      // Pass total amount via state or use global store
      navigate("/payment", { state: { totalAmount } });
    }
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="checkout-items">
            {cartItems.map(({ id, product, quantity }) => (
              <li key={id} className="checkout-item">
                <img src={product.thumbnail} alt={product.title} />
                <div className="item-details">
                  <h3>{product.title}</h3>
                  <p>Price: ${product.price.toFixed(2)}</p>
                  <p>Quantity: {quantity}</p>
                </div>
                <button onClick={() => handleRemove(id)} className="remove-btn">
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="checkout-total">
            <h3>Total Amount: ${totalAmount.toFixed(2)}</h3>
            <button onClick={handleClearCart} className="clear-btn">
              Clear Cart
            </button>
            <button
              className="pay-btn"
              disabled={cartItems.length === 0}
              onClick={handleProceedToPayment}
            >
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CheckoutPage;
