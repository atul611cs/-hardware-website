import api from "./axios.js";

export const getProducts = async (params) => {
  const { data } = await api.get("/products", { params });
  return data;
};

export const getProductBySlug = async (slug) => {
  const { data } = await api.get(`/products/${slug}`);
  return data;
};

export const createProduct = async (productData) => {
  const { data } = await api.post("/products", productData);
  return data;
};

export const updateProduct = async (id, productData) => {
  const { data } = await api.put(`/products/${id}`, productData);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

export const uploadProductImage = async (productId, file) => {
  const formData = new FormData();
  formData.append("image", file);
  const { data } = await api.post(`/upload/product/${productId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteProductImage = async (productId, imageId) => {
  const { data } = await api.delete(`/upload/product/${productId}/image/${imageId}`);
  return data;
};
