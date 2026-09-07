package com.mummyfoods.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.dto.FoodItemRequest;
import com.mummyfoods.dto.FoodItemResponse;
import com.mummyfoods.service.FoodItemService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/food-items")
public class FoodItemController {

    private final FoodItemService foodItemService;

    public FoodItemController(FoodItemService foodItemService) {
        this.foodItemService = foodItemService;
    }

    // Create Food Item
    @PostMapping
    public ResponseEntity<FoodItemResponse> createFoodItem(
            @Valid @RequestBody FoodItemRequest request) {

        return ResponseEntity.ok(foodItemService.createFoodItem(request));
    }

    // Get All Food Items
    @GetMapping
    public ResponseEntity<List<FoodItemResponse>> getAllFoodItems() {

        return ResponseEntity.ok(foodItemService.getAllFoodItems());
    }

    // Get Food Item By Id
    @GetMapping("/{id}")
    public ResponseEntity<FoodItemResponse> getFoodItemById(
            @PathVariable Long id) {

        return ResponseEntity.ok(foodItemService.getFoodItemById(id));
    }

    // Get Food Items By Restaurant
    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<FoodItemResponse>> getFoodItemsByRestaurant(
            @PathVariable Long restaurantId) {

        return ResponseEntity.ok(
                foodItemService.getFoodItemsByRestaurant(restaurantId));
    }

    // Get Food Items By Category
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<FoodItemResponse>> getFoodItemsByCategory(
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                foodItemService.getFoodItemsByCategory(categoryId));
    }

    // Get Food Items By Restaurant And Category
    @GetMapping("/restaurant/{restaurantId}/category/{categoryId}")
    public ResponseEntity<List<FoodItemResponse>> getFoodItemsByRestaurantAndCategory(
            @PathVariable Long restaurantId,
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                foodItemService.getFoodItemsByRestaurantAndCategory(
                        restaurantId, categoryId));
    }

    // Get Available Food Items
    @GetMapping("/available")
    public ResponseEntity<List<FoodItemResponse>> getAvailableFoodItems() {

        return ResponseEntity.ok(
                foodItemService.getAvailableFoodItems());
    }

    // Update Food Item
    @PutMapping("/{id}")
    public ResponseEntity<FoodItemResponse> updateFoodItem(
            @PathVariable Long id,
            @Valid @RequestBody FoodItemRequest request) {

        return ResponseEntity.ok(
                foodItemService.updateFoodItem(id, request));
    }

    // Delete Food Item
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFoodItem(
            @PathVariable Long id) {

        foodItemService.deleteFoodItem(id);

        return ResponseEntity.ok("Food Item Deleted Successfully");
    }

    // Toggle Food Item Available / Unavailable
    @PutMapping("/{id}/toggle-status")
    public ResponseEntity<FoodItemResponse> toggleFoodItemAvailability(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                foodItemService.toggleFoodItemAvailability(id));
    }
}