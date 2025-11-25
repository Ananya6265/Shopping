import React, { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { products } = useContext(ProductContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "40px",
        paddingBottom: "50px",
      }}
    >
      <div className="container">
        <h2 className="fw-bold mb-4 text-center" style={{color:"rgba(238, 67, 135, 1)"}}> Products</h2>

        <div className="row g-4">
          {products.length === 0 ? (
            <p className="text-center">No products found</p>
          ) : (
            products.map((item) => (
              <div className="col-md-3" key={item._id}>
                <div
                  className="card shadow-sm"
                  style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    transition: "0.3s",
                    cursor: "pointer",
                    border: "none",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 20px rgba(0,0,0,0.2)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 10px rgba(0,0,0,0.1)";
                  }}
                >
                  <img
                    src={
                      item.image ||
                      item.images?.[0] ||
                      "https://placehold.co/300x300"
                    }
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "cover" }}
                    alt={item.title}
                  />

                  <div className="card-body text-center">
                    <h5
                      className="card-title fw-bold"
                      style={{ fontSize: "1.2rem", color: "#2d2d2d" }}
                    >
                      {item.title}
                    </h5>

                    <p
                      style={{
                        fontSize: "1.1rem",
                        color: "#ff4d6d",
                        fontWeight: "bold",
                      }}
                    >
                      ₹{item.price}
                    </p>

                    <Link to={`/products`}>
                      <button
                        className="btn w-100"
                        style={{
                          background:
                            "linear-gradient(90deg, #ff9a9e, #fad0c4)",
                          border: "none",
                          color: "#fff",
                          padding: "10px 0",
                          borderRadius: "30px",
                          fontWeight: "bold",
                          fontSize: "1rem",
                          transition: "0.3s",
                        }}
                        onMouseOver={(e) => {
                          e.target.style.boxShadow =
                            "0 4px 12px rgba(0,0,0,0.25)";
                          e.target.style.transform = "scale(1.05)";
                        }}
                        onMouseOut={(e) => {
                          e.target.style.boxShadow = "none";
                          e.target.style.transform = "scale(1)";
                        }}
                      >
                        View Product
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
