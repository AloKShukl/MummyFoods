package com.mummyfoods.service.impl;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.mummyfoods.entity.FoodItem;
import com.mummyfoods.entity.User;
import com.mummyfoods.entity.WishlistItem;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.FoodItemRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.repository.WishlistRepository;
import com.mummyfoods.service.WishlistService;
import com.mummyfoods.dto.WishlistResponse;

@Service
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final FoodItemRepository foodItemRepository;

    public WishlistServiceImpl(
            WishlistRepository wishlistRepository,
            UserRepository userRepository,
            FoodItemRepository foodItemRepository) {

        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.foodItemRepository = foodItemRepository;
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    @Override
    public WishlistItem addToWishlist(Long foodItemId) {

        User user = getLoggedInUser();

        FoodItem foodItem = foodItemRepository.findById(foodItemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Food item not found"));

        boolean alreadyExists =
                wishlistRepository.existsByUserIdAndFoodItemId(
                        user.getId(),
                        foodItemId
                );

        if (alreadyExists) {
            return wishlistRepository
                    .findByUserIdAndFoodItemId(
                            user.getId(),
                            foodItemId
                    )
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Wishlist item not found"));
        }

        WishlistItem wishlistItem = new WishlistItem();

        wishlistItem.setUser(user);
        wishlistItem.setFoodItem(foodItem);

        return wishlistRepository.save(wishlistItem);
    }

    @Override
    public List<WishlistResponse> getMyWishlist() {

        User user = getLoggedInUser();

        List<WishlistItem> wishlistItems =
                wishlistRepository.findByUserId(user.getId());

        return wishlistItems.stream()
                .map(item -> {

                    FoodItem food = item.getFoodItem();

                    String restaurantName = "MummyFoods Restaurant";

                    if (food.getRestaurant() != null) {
                        restaurantName =
                                food.getRestaurant().getName();
                    }

                    return new WishlistResponse(
                            item.getId(),
                            food.getId(),
                            food.getName(),
                            food.getPrice(),
                            food.getDiscountPrice(),
                            food.getRating(),
                            food.getImageUrl(),
                            restaurantName
                    );
                })
                .toList();
    }

    @Override
    public void removeFromWishlist(Long foodItemId) {

        User user = getLoggedInUser();

        WishlistItem wishlistItem =
                wishlistRepository.findByUserIdAndFoodItemId(
                        user.getId(),
                        foodItemId
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Wishlist item not found"));

        wishlistRepository.delete(wishlistItem);
    }

    @Override
    public boolean isInWishlist(Long foodItemId) {

        User user = getLoggedInUser();

        return wishlistRepository.existsByUserIdAndFoodItemId(
                user.getId(),
                foodItemId
        );
    }
}