import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axiosClient";
const initialState = {
  loading: false,
  products: [],
  error: null,
  firstProduct: {},
};
export const fetchProducts = createAsyncThunk(
  "product/fetchproducts",
  async () => {
    const response = await api.get("/products");
    return response.data;
  },
);
export const editProductByID = createAsyncThunk(
  "product/editproduct",
  async () => {
    const response = await api.put("/products/1", {
      title: "Chair",
    });
    return response.data;
  },
);
export const addProduct = createAsyncThunk("product/addproduct", async () => {
  const response = await api.post("/products", {
    title: "fridge",
    price: 50000,
  });
  return response.data;
});
export const fetchProductByID = createAsyncThunk(
  "product/fetchproductbyid",
  async () => {
    const response = await api.get("/products/1");
    return response.data;
  },
);
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(fetchProductByID.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductByID.fulfilled, (state, action) => {
        state.loading = false;
        state.firstProduct = action.payload;
      })

      .addCase(fetchProductByID.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(editProductByID.pending, (state) => {
        state.loading = true;
      })

      .addCase(editProductByID.fulfilled, (state, action) => {
        state.loading = false;

        state.firstProduct = action.payload;
      })

      .addCase(editProductByID.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
      })

      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products.push(action.payload);
      })

      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export default productSlice.reducer;
