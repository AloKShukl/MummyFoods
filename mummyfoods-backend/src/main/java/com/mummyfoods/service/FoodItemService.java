package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.FoodItemRequest;
import com.mummyfoods.dto.FoodItemResponse;

public interface FoodItemService {

    FoodItemResponse createFoodItem(FoodItemRequest request);

    List<FoodItemResponse> getAllFoodItems();

    FoodItemResponse getFoodItemById(Long id);

    List<FoodItemResponse> getFoodItemsByRestaurant(Long restaurantId);

    List<FoodItemResponse> getFoodItemsByCategory(Long categoryId);

    List<FoodItemResponse> getFoodItemsByRestaurantAndCategory(Long restaurantId, Long categoryId);

    List<FoodItemResponse> getAvailableFoodItems();

    FoodItemResponse updateFoodItem(Long id, FoodItemRequest request);

    void deleteFoodItem(Long id);
    FoodItemResponse toggleFoodItemAvailability(Long id);
}