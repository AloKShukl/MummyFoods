import api from "../api/axios";

// =========================
// GET WISHLIST
// =========================
export const getWishlist = async () => {
  const response = await api.get("/wishlist");

  console.log("Wishlist API Response:", response.data);

  // Backend direct array bheje
  if (Array.isArray(response.data)) {
    return response.data;
  }

  // Backend { data: [...] } bheje
  if (Array.isArray(response.data?.data)) {
    return response.data.data;
  }

  return [];
};

// =========================
// ADD TO WISHLIST
// =========================
export const addToWishlist = async (foodItemId) => {
  const response = await api.post(`/wishlist/${foodItemId}`);

  return response.data;
};

// =========================
// REMOVE FROM WISHLIST
// =========================
export const removeFromWishlist = async (foodItemId) => {
  const response = await api.delete(`/wishlist/${foodItemId}`);

  return response.data;
};

// =========================
// CHECK WISHLIST
// =========================
export const isInWishlist = async (foodItemId) => {
  const response = await api.get(`/wishlist/check/${foodItemId}`);

  return response.data;
};