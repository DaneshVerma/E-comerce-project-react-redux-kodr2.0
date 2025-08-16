import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/AuthReducer";
const Store = configureStore({
  reducer: {
    auth:authReducer,
  },
});

export default Store;
