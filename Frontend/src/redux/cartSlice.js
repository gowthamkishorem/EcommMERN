import { createSlice } from "@reduxjs/toolkit";

/**
 * Redux slice for managing cart items state.
 * Actions:
 *  - addItem: Adds product to cart or increases quantity if exists.
 *  - removeItem: Removes a product from cart by id.
 *  - increaseQuantity: Increases quantity of a cart item.
 *  - decreaseQuantity: Decreases quantity, removes item if quantity reaches 0.
 */

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // Array of { id, product, quantity }
  },
  reducers: {
    addItem(state, action) {
      const { id, product, quantity } = action.payload;
      const existing = state.items.find((item) => item.id === id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ id, product, quantity });
      }
    },
    removeItem(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },
    increaseQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity += 1;
      }
    },
    decreaseQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find((item) => item.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addItem,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
