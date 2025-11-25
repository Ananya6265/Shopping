export default function ProductCard({ data }) {
  return (
    <div
      className="card shadow-sm"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        transition: "0.3s",
        cursor: "pointer",
        border: "none",
      }}
    >
      <img
        src={data.image || data.images?.[0] || "https://placehold.co/300x300"}
        className="card-img-top"
        style={{ height: "260px", objectFit: "cover" }}
        alt={data.title}
      />

      <div className="card-body text-center">
        <h5 className="card-title fw-bold" style={{ color: "#2d2d2d", fontSize: "1.3rem" }}>
          {data.title}
        </h5>

        <p className="card-text" style={{
          fontSize: "1.2rem",
          color: "#ff4d6d",
          fontWeight: "bold",
          marginBottom: "15px"
        }}>
          ₹{data.price}

        </p>

        <p>{data.description}</p>
              <p>Stock:{data.inventory}</p>

        <button className="btn w-100" style={{
          background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
          border: "none",
          color: "#fff",
          padding: "10px 0",
          borderRadius: "30px",
          fontWeight: "bold",
          fontSize: "1rem",
          transition: "0.3s",
        }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
