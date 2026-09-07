package com.mummyfoods.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.mummyfoods.dto.FoodItemRequest;
import com.mummyfoods.dto.FoodItemResponse;
import com.mummyfoods.entity.Category;
import com.mummyfoods.entity.FoodItem;
import com.mummyfoods.entity.Restaurant;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.CategoryRepository;
import com.mummyfoods.repository.FoodItemRepository;
import com.mummyfoods.repository.RestaurantRepository;
import com.mummyfoods.service.FoodItemService;

@Service
public class FoodItemServiceImpl implements FoodItemService {

    private final FoodItemRepository foodItemRepository;
    private final RestaurantRepository restaurantRepository;
    private final CategoryRepository categoryRepository;

    public FoodItemServiceImpl(
            FoodItemRepository foodItemRepository,
            RestaurantRepository restaurantRepository,
            CategoryRepository categoryRepository) {

        this.foodItemRepository = foodItemRepository;
        this.restaurantRepository = restaurantRepository;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public FoodItemResponse createFoodItem(FoodItemRequest request) {

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Restaurant not found with id : "
                                + request.getRestaurantId()));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : "
                                + request.getCategoryId()));

        FoodItem foodItem = new FoodItem();

        foodItem.setName(request.getName());
        foodItem.setDescription(request.getDescription());
        foodItem.setPrice(request.getPrice());
        foodItem.setDiscountPrice(request.getDiscountPrice());
        foodItem.setImageUrl(request.getImageUrl());
        foodItem.setAvailable(request.getAvailable());
        foodItem.setVeg(request.getVeg());

        foodItem.setRestaurant(restaurant);
        foodItem.setCategory(category);

        FoodItem savedFoodItem = foodItemRepository.save(foodItem);

        return mapToResponse(savedFoodItem);
    }

    @Override
    public List<FoodItemResponse> getAllFoodItems() {

        return foodItemRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public FoodItemResponse getFoodItemById(Long id) {

        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Food Item not found with id : " + id));

        return mapToResponse(foodItem);
    }

    @Override
    public List<FoodItemResponse> getFoodItemsByRestaurant(Long restaurantId) {

        return foodItemRepository.findByRestaurantId(restaurantId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FoodItemResponse> getFoodItemsByCategory(Long categoryId) {

        return foodItemRepository.findByCategoryId(categoryId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FoodItemResponse> getFoodItemsByRestaurantAndCategory(Long restaurantId, Long categoryId) {

        return foodItemRepository.findByRestaurantIdAndCategoryId(restaurantId, categoryId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FoodItemResponse> getAvailableFoodItems() {

        return foodItemRepository.findByAvailableTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public FoodItemResponse updateFoodItem(Long id, FoodItemRequest request) {

        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Food Item not found with id : " + id));

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Restaurant not found with id : "
                                + request.getRestaurantId()));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : "
                                + request.getCategoryId()));

        foodItem.setName(request.getName());
        foodItem.setDescription(request.getDescription());
        foodItem.setPrice(request.getPrice());
        foodItem.setDiscountPrice(request.getDiscountPrice());
        foodItem.setImageUrl(request.getImageUrl());
        foodItem.setAvailable(request.getAvailable());
        foodItem.setVeg(request.getVeg());

        foodItem.setRestaurant(restaurant);
        foodItem.setCategory(category);

        FoodItem updatedFoodItem = foodItemRepository.save(foodItem);

        return mapToResponse(updatedFoodItem);
    }

    @Override
    public void deleteFoodItem(Long id) {

        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Food Item not found with id : " + id));

        foodItemRepository.delete(foodItem);
    }
    @Override
    public FoodItemResponse toggleFoodItemAvailability(Long id) {

        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Food Item not found with id : " + id));

        foodItem.setAvailable(
                !Boolean.TRUE.equals(foodItem.getAvailable())
        );

        FoodItem updatedFoodItem =
                foodItemRepository.save(foodItem);

        return mapToResponse(updatedFoodItem);
    }

    private FoodItemResponse mapToResponse(FoodItem foodItem) {

        FoodItemResponse response = new FoodItemResponse();

        response.setId(foodItem.getId());
        response.setName(foodItem.getName());
        response.setDescription(foodItem.getDescription());
        response.setPrice(foodItem.getPrice());
        response.setDiscountPrice(foodItem.getDiscountPrice());
        response.setImageUrl(foodItem.getImageUrl());
        response.setAvailable(foodItem.getAvailable());
        response.setVeg(foodItem.getVeg());
        response.setRating(foodItem.getRating());

        response.setRestaurantId(foodItem.getRestaurant().getId());
        response.setRestaurantName(foodItem.getRestaurant().getName());

        response.setCategoryId(foodItem.getCategory().getId());
        response.setCategoryName(foodItem.getCategory().getName());

        return response;
    }
}