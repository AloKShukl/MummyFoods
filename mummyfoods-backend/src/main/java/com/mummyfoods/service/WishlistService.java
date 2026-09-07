package com.mummyfoods.service;

import java.util.List;

import com.mummyfoods.dto.WishlistResponse;
import com.mummyfoods.entity.WishlistItem;

public interface WishlistService {

    WishlistItem addToWishlist(Long foodItemId);

    List<WishlistResponse> getMyWishlist();

    void removeFromWishlist(Long foodItemId);

    boolean isInWishlist(Long foodItemId);
}