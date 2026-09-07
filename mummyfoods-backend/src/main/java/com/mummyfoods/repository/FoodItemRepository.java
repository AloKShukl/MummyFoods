package com.mummyfoods.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mummyfoods.entity.FoodItem;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {

    List<FoodItem> findByRestaurantId(Long restaurantId);

    List<FoodItem> findByCategoryId(Long categoryId);

    List<FoodItem> findByRestaurantIdAndCategoryId(Long restaurantId, Long categoryId);

    List<FoodItem> findByAvailableTrue();
}