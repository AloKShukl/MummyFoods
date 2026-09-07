package com.mummyfoods.service;

import com.mummyfoods.dto.AddToCartRequest;
import com.mummyfoods.dto.CartResponse;

public interface CartService {

    CartResponse addToCart(AddToCartRequest request);

    CartResponse getMyCart();

    CartResponse updateCartItem(Long cartItemId, Integer quantity);

    void removeCartItem(Long cartItemId);

    void clearCart();
}