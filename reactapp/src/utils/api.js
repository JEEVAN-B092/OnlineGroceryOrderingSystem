/*// src/utils/api.js
import axios from "axios";
import { API_BASE } from "./constants";




// ------------------ Product APIs ------------------
export const getProducts = async () => {
  const res = await axios.get(`${API_BASE}/api/products`);
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axios.get(`${API_BASE}/api/products/${id}`);
  return res.data;
};

export const getAllProducts = async () => {
  return getProducts();
};

export const getProductsByCategory = async (category) => {
  const res = await axios.get(`${API_BASE}/api/products`, {
    params: { category },
  });
  return res.data;
};

export const addProduct = async (product) => {
  const res = await axios.post(`${API_BASE}/api/products`, product);
  return res.data;
};

export const updateProduct = async (id, product) => {
  const res = await axios.put(`${API_BASE}/api/products/${id}`, product);
  return res.data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_BASE}/api/products/${id}`);
};

// ------------------ Order APIs ------------------
export const getOrders = async () => {
  const res = await axios.get(`${API_BASE}/api/orders`);
  return res.data;
};

export const createOrder = async (orderData) => {
  const res = await axios.post(`${API_BASE}/api/orders`, orderData);
  return res.data;
};

export const placeOrder = createOrder;*/




import axios from "axios";
import { API_BASE } from "./constants";

// ------------------ Product APIs ------------------
export const getProducts = async () => {
  const res = await axios.get(`${API_BASE}/api/products`);
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axios.get(`${API_BASE}/api/products/${id}`);
  return res.data;
};

export const getAllProducts = async () => {
  return getProducts();
};

export const getProductsByCategory = async (category) => {
  const res = await axios.get(`${API_BASE}/api/products/category/${category}`);
  return res.data;
};

export const addProduct = async (product) => {
  const res = await axios.post(`${API_BASE}/api/products`, product);
  return res.data;
};

export const updateProduct = async (id, product) => {
  const res = await axios.put(`${API_BASE}/api/products/${id}`, product);
  return res.data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_BASE}/api/products/${id}`);
};

// ------------------ Order APIs ------------------
export const getOrders = async () => {
  const res = await axios.get(`${API_BASE}/api/orders`);
  return res.data;
};

export const createOrder = async (orderData) => {
  const res = await axios.post(`${API_BASE}/api/orders`, orderData);
  return res.data;
};

export const placeOrder = createOrder;
