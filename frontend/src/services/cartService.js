import api from "../api/axios";

// Get Cart
export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

// Add Item
export const addToCart = async (foodItemId, quantity = 1) => {
  const response = await api.post("/cart/add", {
    foodItemId,
    quantity,
  });

  return response.data;
};

// Update Quantity
export const updateCartItem = async (cartItemId, quantity) => {
  const response = await api.put(
    `/cart/item/${cartItemId}?quantity=${quantity}`
  );

  return response.data;
};

// Remove Item
export const removeCartItem = async (cartItemId) => {
  const response = await api.delete(
    `/cart/item/${cartItemId}`
  );

  return response.data;
};

// Clear Cart
export const clearCart = async () => {
  const response = await api.delete("/cart/clear");

  return response.data;
};