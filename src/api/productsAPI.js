import api from "../services/api";

export const productsAPI = {
  getAllProducts: (params = {}) => 
    api.get("/products", { params }),

  getProductById: (id) => 
    api.get(`/products/${id}`),

  createProduct: (productData) => 
    api.post("/products", productData),

  updateProduct: (id, productData) => 
    api.put(`/products/${id}`, productData),

  deleteProduct: (id) => 
    api.delete(`/products/${id}`),

  searchProducts: (searchTerm, params = {}) => 
    api.get("/products/search", { 
      params: { q: searchTerm, ...params } 
    }),

  getProductsByCategory: (category) => 
    api.get("/products/category", { params: { category } }),

  updateStock: (id, quantity) => 
    api.patch(`/products/${id}/stock`, { quantity }),

  uploadImage: (id, imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);
    return api.post(`/products/${id}/image`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  getStats: () => 
    api.get("/products/stats"),

  exportProducts: (format = "csv") => 
    api.get("/products/export", { 
      params: { format },
      responseType: "blob" 
    }),
};