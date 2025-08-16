import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthReducer";
import CartReducer from "../features/CartReducer";
const Store = configureStore({
  reducer: {
    auth:authReducer,
    cart: CartReducer
  },
});

export default Store;
