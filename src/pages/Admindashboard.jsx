import React, { useState, useContext, useEffect } from "react";
import { ProductContext } from "../Context/ProductContext";
import { addProductAPI } from "../services/allAPI";

export default function Admindashboard() {
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    inventory: "",
  });

  const { products, fetchProducts, loading } = useContext(ProductContext);

  // Load products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addProductAPI(product);
      alert("Product added successfully!");
      fetchProducts(); // refresh product list
      setProduct({ title: "", price: "", description: "", category: "", image: "", inventory: "" });
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.msg || err?.message || "Failed to add product");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Add New Product</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Product Name</label>
            <input type="text" name="title" placeholder="Product Title" value={product.title} onChange={handleChange} required />

            <label style={styles.label}>Price</label>
            <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required />

            <label style={styles.label}>Image URL</label>
            <input type="text" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />

            <label style={styles.label}>Description</label>
            <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} />

            <label style={styles.label}>Category</label>
            <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} />

            <label style={styles.label}>Stock</label>
            <input type="number" name="inventory" placeholder="Inventory" value={product.inventory} onChange={handleChange} />

            <button style={styles.button} type="submit">Add Product</button>
          </form>
        </div>

        {/* Live product list */}
        <div style={styles.productsList}>
          <h3 style={{ color: "#333", marginBottom: "15px" }}>Product List</h3>
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products available.</p>
          ) : (
            products.map((item) => (
              <div key={item._id} style={styles.productItem}>
                <img
                  src={item.image || item.images?.[0] || "https://placehold.co/300x300"}
                  alt={item.title}
                  style={styles.productImage}
                />
                <div>
                  <strong>{item.title}</strong>
                  <p>₹{item.price}</p>
                  <p>Stock: {item.inventory}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fa",
    padding: "20px",
  },
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    flex: "1 1 400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#444",
  },
  button: {
    padding: "12px",
    background: "#4b7bec",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
    marginTop: "10px",
  },
  productsList: {
    flex: "1 1 500px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    maxHeight: "80vh",
    overflowY: "auto",
  },
  productItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    borderBottom: "1px solid #eee",
    padding: "10px 0",
  },
  productImage: {
    width: "60px",
    height: "60px",
    objectFit: "cover",
    borderRadius: "8px",
  },
};
