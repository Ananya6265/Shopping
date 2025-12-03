import { createContext, useState, useEffect } from "react";
import { getProductsAPI, addProductAPI } from "../services/allAPI";

export const ProductContext = createContext();

export default function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from backend
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getProductsAPI();
      setProducts(res || []);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Add a new product
  const addProduct = async (productData) => {
    try {
      const res = await addProductAPI(productData);
      // Update local state
      setProducts((prev) => [...prev, res]);
      return res;
    } catch (err) {
      throw err;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{ products, fetchProducts, addProduct, loading, error }}
    >
      {children}
    </ProductContext.Provider>
  );
}
