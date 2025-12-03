import { useContext, useState, useEffect } from "react";
import { ProductContext } from "../Context/ProductContext";

export default function ProductCard({ data }) {
  const { addToCart } = useContext(ProductContext);
  const [imageSrc, setImageSrc] = useState("https://placehold.co/300x300");

  useEffect(() => {
    if (data.image) {
      setImageSrc(data.image);
    } else if (data.images?.length > 0) {
      setImageSrc(data.images[0]);
    }
  }, [data]);

  return (
    <div
      className="card shadow-sm"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        border: "none",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={imageSrc}
        className="card-img-top"
        style={{ height: "220px", objectFit: "cover", width: "100%" }}
        alt={data.title || "Product Image"}
      />
      <div className="card-body text-center">
        <h5
          className="card-title fw-bold"
          style={{
            color: "#2d2d2d",
            fontSize: "1.2rem",
            textTransform: "capitalize",
          }}
        >
          {data.title || "Untitled Product"}
        </h5>
        <p
          className="card-text"
          style={{
            fontSize: "1.1rem",
            color: "#2d2dff",
            fontWeight: "bold",
            marginBottom: "15px",
          }}
        >
          ₹{data.price ?? "N/A"}
        </p>
        <button
          className="btn w-100"
          style={{
            background: "linear-gradient(90deg, #f11d6fff, #ef78b9ff)",
            border: "none",
            color: "#fff",
            padding: "10px 0",
            borderRadius: "12px",
            fontWeight: "bold",
            fontSize: "1rem",
            transition: "0.3s",
          }}
          onClick={() => addToCart(data)}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
