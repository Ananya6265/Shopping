import { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { products } = useContext(ProductContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "50px",
        paddingBottom: "50px",
      }}
    >
      <div className="container">
        <h2 className="fw-bold mb-4 text-white text-center">All Products</h2>

        <div className="row g-4">
          {products.length === 0 ? (
            <p className="text-center text-white">No products found</p>
          ) : (
            products.map((item) => (
              <div className="col-md-4" key={item._id}>
                <ProductCard data={item} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
