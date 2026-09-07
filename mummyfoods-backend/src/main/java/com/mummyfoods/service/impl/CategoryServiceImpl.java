package com.mummyfoods.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.mummyfoods.dto.CategoryRequest;
import com.mummyfoods.dto.CategoryResponse;
import com.mummyfoods.entity.Category;
import com.mummyfoods.entity.Restaurant;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.CategoryRepository;
import com.mummyfoods.repository.RestaurantRepository;
import com.mummyfoods.service.CategoryService;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final RestaurantRepository restaurantRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository,
                               RestaurantRepository restaurantRepository) {
        this.categoryRepository = categoryRepository;
        this.restaurantRepository = restaurantRepository;
    }

    @Override
    public CategoryResponse createCategory(CategoryRequest request) {

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Restaurant not found with id : " + request.getRestaurantId()));

        if (categoryRepository.existsByNameAndRestaurantId(request.getName(), request.getRestaurantId())) {
            throw new RuntimeException("Category already exists for this restaurant");
        }

        Category category = new Category();
        category.setName(request.getName());
        category.setImageUrl(request.getImageUrl());
        category.setRestaurant(restaurant);

        Category savedCategory = categoryRepository.save(category);

        return mapToResponse(savedCategory);
    }

    @Override
    public List<CategoryResponse> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryResponse getCategoryById(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        return mapToResponse(category);
    }

    @Override
    public List<CategoryResponse> getCategoriesByRestaurant(Long restaurantId) {

        return categoryRepository.findByRestaurantId(restaurantId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        Restaurant restaurant = restaurantRepository.findById(request.getRestaurantId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Restaurant not found with id : " + request.getRestaurantId()));

        category.setName(request.getName());
        category.setImageUrl(request.getImageUrl());
        category.setRestaurant(restaurant);

        Category updatedCategory = categoryRepository.save(category);

        return mapToResponse(updatedCategory);
    }

    @Override
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found with id : " + id));

        categoryRepository.delete(category);
    }
    @Override
    public CategoryResponse toggleCategoryStatus(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found with id : " + id));

        category.setActive(
                !Boolean.TRUE.equals(category.getActive())
        );

        Category updatedCategory =
                categoryRepository.save(category);

        return mapToResponse(updatedCategory);
    }

    private CategoryResponse mapToResponse(Category category) {

        CategoryResponse response = new CategoryResponse();

        response.setId(category.getId());
        response.setName(category.getName());
        response.setImageUrl(category.getImageUrl());
        response.setActive(category.getActive());

        response.setRestaurantId(category.getRestaurant().getId());
        response.setRestaurantName(category.getRestaurant().getName());

        return response;
    }
}