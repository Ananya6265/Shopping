import commonAPI from "./commonAPI";

// -------- AUTH APIs --------
export const registerAPI = (data) =>
  commonAPI("POST", "/auth/register", data);

export const loginAPI = (data) =>
  commonAPI("POST", "/auth/login", data);

// -------- PRODUCT APIs --------
export const getProductsAPI = () =>
  commonAPI("GET", "/products");

export const getProductByIdAPI = (id) =>
  commonAPI("GET", `/products/${id}`);

export const createProductAPI = (data) =>
  commonAPI("POST", "/products", data);

export const updateProductAPI = (id, data) =>
  commonAPI("PUT", `/products/${id}`, data);

export const deleteProductAPI = (id) =>
  commonAPI("DELETE", `/products/${id}`);

// -------- CART APIs --------
export const addToCartAPI = (product) =>
  commonAPI("POST", "/cart/add", product);

export const getCartAPI = () =>
  commonAPI("GET", "/cart");

export const removeCartItemAPI = (id) =>
  commonAPI("DELETE", `/cart/remove/${id}`);

export const clearCartAPI = () =>
  commonAPI("DELETE", "/cart/clear");
