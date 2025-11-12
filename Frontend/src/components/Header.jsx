import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  // Get total quantity of items in cart from Redux store
  const cartItemsCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header>
      <h1>
        <Link to="/" style={{ color: "white" }}>
          ShoppyGlobe
        </Link>
      </h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart" className="cart-icon">
          Cart
          {cartItemsCount > 0 && (
            <span className="cart-count">{cartItemsCount}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
