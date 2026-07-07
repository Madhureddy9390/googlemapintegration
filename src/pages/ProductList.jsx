import { Spin } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/ProductSlice";
import GoogleComponent from "./GoogleComponent";

function ProductList() {
  const dispatch = useDispatch();

  const { loading, products, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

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
      <GoogleComponent />
    </>
  );
}

export default ProductList;
