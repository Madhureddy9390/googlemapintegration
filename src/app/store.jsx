import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/products/ProductSlice";

export const store = configureStore({
  reducer: {
    product: productReducer, // from this product we can access the values using useSelector
  },
});

export default store;
