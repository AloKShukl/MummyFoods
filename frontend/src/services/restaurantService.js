import api from "../api/axios";

// =========================
// GET ALL RESTAURANTS
// =========================

export const getAllRestaurants = async () => {
  const response = await api.get("/restaurants");

  return response.data;
};


// =========================
// GET RESTAURANT BY ID
// =========================

export const getRestaurantById = async (restaurantId) => {
  const response = await api.get(
    `/restaurants/${restaurantId}`
  );

  return response.data;
};


// =========================
// GET RESTAURANT FOODS
// =========================

export const getRestaurantFoods = async (restaurantId) => {
  const response = await api.get(
    `/food-items/restaurant/${restaurantId}`
  );

  return response.data;
};


// =========================
// CREATE RESTAURANT
// =========================

export const createRestaurant = async (restaurantData) => {
  const response = await api.post(
    "/restaurants",
    restaurantData
  );

  return response.data;
};


// =========================
// UPDATE RESTAURANT
// =========================

export const updateRestaurant = async (
  restaurantId,
  restaurantData
) => {
  const response = await api.put(
    `/restaurants/${restaurantId}`,
    restaurantData
  );

  return response.data;
};


// =========================
// DELETE RESTAURANT
// =========================

export const deleteRestaurant = async (restaurantId) => {
  const response = await api.delete(
    `/restaurants/${restaurantId}`
  );

  return response.data;
};
// Toggle Restaurant Active / Inactive
export const toggleRestaurantStatus = async (restaurantId) => {
  const response = await api.put(
    `/restaurants/${restaurantId}/toggle-status`
  );

  return response.data;
};