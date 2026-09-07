import api from "../api/axios";

export const getAllCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};

// Create Category
export const createCategory = async (categoryData) => {
  const response = await api.post("/categories", categoryData);
  return response.data;
};

// Delete Category
export const deleteCategory = async (categoryId) => {
  const response = await api.delete(`/categories/${categoryId}`);
  return response.data;
};

// Toggle Category Active / Inactive
export const toggleCategoryStatus = async (categoryId) => {
  const response = await api.put(
    `/categories/${categoryId}/toggle-status`
  );

  return response.data;
};