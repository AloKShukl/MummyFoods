package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.CategoryRequest;
import com.mummyfoods.dto.CategoryResponse;

public interface CategoryService {

	CategoryResponse createCategory(CategoryRequest request);

	List<CategoryResponse> getAllCategories();

	CategoryResponse getCategoryById(Long id);

	List<CategoryResponse> getCategoriesByRestaurant(Long restaurantId);

	CategoryResponse updateCategory(Long id, CategoryRequest request);

	void deleteCategory(Long id);
	CategoryResponse toggleCategoryStatus(Long id);
}