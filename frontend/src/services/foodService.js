import api from "../api/axios";

export const getAllFoods = async () => {

  const response = await api.get("/food-items");

  return response.data;

};

export const addToCart = async (foodItemId, quantity = 1) => {

  const response = await api.post("/cart/add", {
    foodItemId,
    quantity,
  });

  return response.data;

};