import React, { useState, useContext } from "react";
import axios from "axios";
import { ProductContext } from "../Context/ProductContext";

function Admindashboard() {
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    inventory: "",
  });

  const { fetchProducts } = useContext(ProductContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/products", product);
      alert("Product added!");

      fetchProducts(); // refresh home + products page

      setProduct({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        inventory: "",
      });

    } catch (error) {
      console.log(error);
      alert("Failed to add product");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Product</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          <label style={styles.label}>Product Name</label>
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={product.title}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Price</label>
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            required
          />

          <label style={styles.label}>Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
          />

          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
          />

          <label style={styles.label}>Category</label>
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={product.category}
            onChange={handleChange}
          />

          <label style={styles.label}>Stock</label>
          <input
            type="number"
            name="inventory"
            placeholder="Inventory"
            value={product.inventory}
            onChange={handleChange}
          />

          <button style={styles.button} type="submit">
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
}

export default Admindashboard;

// 🔥 ADD THIS (you forgot this part)
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa",
    padding: "20px",
  },
  card: {
    width: "420px",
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
};
