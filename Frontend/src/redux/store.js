import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

/**
 * Redux store configuration with cart slice.
 */
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
