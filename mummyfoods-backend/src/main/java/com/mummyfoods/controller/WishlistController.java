package com.mummyfoods.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.mummyfoods.dto.WishlistResponse;
import com.mummyfoods.service.WishlistService;

@RestController
@RequestMapping("/api/v1/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

 // Add food to wishlist
    @PostMapping("/{foodItemId}")
    public ResponseEntity<String> addToWishlist(
            @PathVariable Long foodItemId) {

        wishlistService.addToWishlist(foodItemId);

        return ResponseEntity.ok(
                "Item added to wishlist."
        );
    }

    // Get logged-in user's wishlist
    @GetMapping
    public ResponseEntity<List<WishlistResponse>> getMyWishlist() {

        return ResponseEntity.ok(
                wishlistService.getMyWishlist()
        );
    }

    // Remove food from wishlist
    @DeleteMapping("/{foodItemId}")
    public ResponseEntity<String> removeFromWishlist(
            @PathVariable Long foodItemId) {

        wishlistService.removeFromWishlist(foodItemId);

        return ResponseEntity.ok(
                "Item removed from wishlist."
        );
    }

    // Check whether food is already in wishlist
    @GetMapping("/check/{foodItemId}")
    public ResponseEntity<Boolean> isInWishlist(
            @PathVariable Long foodItemId) {

        return ResponseEntity.ok(
                wishlistService.isInWishlist(foodItemId)
        );
    }
}