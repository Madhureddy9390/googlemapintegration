import { Button, Spin } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  editProductByID,
  fetchProductByID,
  fetchProducts,
} from "../features/products/ProductSlice";
import GoogleComponent from "./GoogleComponent";

function ProductList() {
  const dispatch = useDispatch();

  const { loading, products, error } = useSelector((state) => state.product);
  const { firstProduct } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProductByID());
  }, [dispatch]);
  function handleEditProduct() {
    dispatch(editProductByID());
  }
  function handleAddProduct() {
    dispatch(addProduct());
  }
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "80px",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
        </div>
      ))}
      {firstProduct && (
        <div>
          <h2>{firstProduct.title}</h2>
        </div>
      )}
      <Button type="primary" onClick={handleEditProduct}>
        Update Product
      </Button>
      <Button type="primary" onClick={handleAddProduct}>
        Add Product
      </Button>
      <GoogleComponent />
    </>
  );
}

export default ProductList;
