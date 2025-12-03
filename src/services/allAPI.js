import commonAPI from "./commonAPI";
import SERVER_URL from "./serverUrl";

export const registerAPI = (reqBody) =>
  commonAPI("POST", `${SERVER_URL}/auth/register`, reqBody);

export const loginAPI = (reqBody) =>
  commonAPI("POST", `${SERVER_URL}/auth/login`, reqBody);

export const getProductsAPI = () =>
  commonAPI("GET", `${SERVER_URL}/products`);

export const addProductAPI = (data) =>
  commonAPI("POST", `${SERVER_URL}/products`, data, true);

export const updateProductAPI = (id, data) =>
  commonAPI("PUT", `${SERVER_URL}/products/${id}`, data, true);

export const deleteProductAPI = (id) =>
  commonAPI("DELETE", `${SERVER_URL}/products/${id}`, null, true);


export const getProductByIdAPI = (id) =>
  commonAPI("GET", `${SERVER_URL}/products/${id}`);

export const addToCartAPI = (product) =>
  commonAPI("POST", `${SERVER_URL}/cart/add`, product, true);

export const getCartAPI = () =>
  commonAPI("GET", `${SERVER_URL}/cart`, null, true);

export const removeCartItemAPI = (productId) =>
  commonAPI("DELETE", `${SERVER_URL}/cart/remove/${productId}`, null, true);

export const clearCartAPI = () =>
  commonAPI("DELETE", `${SERVER_URL}/cart/clear`, null, true);
