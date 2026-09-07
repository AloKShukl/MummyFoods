package com.mummyfoods.service.impl;

import java.math.BigDecimal;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.mummyfoods.dto.AddToCartRequest;
import com.mummyfoods.dto.CartResponse;
import com.mummyfoods.entity.Cart;
import com.mummyfoods.entity.CartItem;
import com.mummyfoods.entity.FoodItem;
import com.mummyfoods.entity.User;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.CartItemRepository;
import com.mummyfoods.repository.CartRepository;
import com.mummyfoods.repository.FoodItemRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.service.CartService;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;

    public CartServiceImpl(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            FoodItemRepository foodItemRepository,
            UserRepository userRepository) {

        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.foodItemRepository = foodItemRepository;
        this.userRepository = userRepository;
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    private Cart getOrCreateCart(User user) {

        return cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {

                    Cart cart = new Cart();
                    cart.setUser(user);
                    cart.setTotalAmount(BigDecimal.ZERO);

                    return cartRepository.save(cart);
                });
    }

    @Override
    public CartResponse addToCart(AddToCartRequest request) {

        User user = getLoggedInUser();

        Cart cart = getOrCreateCart(user);

        FoodItem foodItem = foodItemRepository.findById(request.getFoodItemId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Food Item not found"));

        CartItem cartItem = cartItemRepository
                .findByCartIdAndFoodItemId(cart.getId(), foodItem.getId())
                .orElse(null);

        if (cartItem == null) {

            cartItem = new CartItem();
            cartItem.setCart(cart);
            cartItem.setFoodItem(foodItem);
            cartItem.setQuantity(request.getQuantity());

        } else {

            cartItem.setQuantity(
                    cartItem.getQuantity() + request.getQuantity());
        }

        cartItem.setTotalPrice(
                foodItem.getPrice()
                        .multiply(BigDecimal.valueOf(cartItem.getQuantity())));

        cartItemRepository.save(cartItem);

        if (!cart.getCartItems().contains(cartItem)) {
            cart.getCartItems().add(cartItem);
        }

        cartRepository.save(cart);

        return getMyCart();
    }
    @Override
    public CartResponse getMyCart() {

        User user = getLoggedInUser();

        Cart cart = getOrCreateCart(user);

        BigDecimal totalAmount = BigDecimal.ZERO;

        CartResponse response = new CartResponse();

        response.setCartId(cart.getId());

        java.util.List<com.mummyfoods.dto.CartItemResponse> items =
                new java.util.ArrayList<>();

        for (CartItem item : cart.getCartItems()) {

            com.mummyfoods.dto.CartItemResponse dto =
                    new com.mummyfoods.dto.CartItemResponse();

            dto.setCartItemId(item.getId());
            dto.setFoodItemId(item.getFoodItem().getId());
            dto.setFoodName(item.getFoodItem().getName());
            dto.setImageUrl(item.getFoodItem().getImageUrl());

            dto.setQuantity(item.getQuantity());
            dto.setPrice(item.getFoodItem().getPrice());
            dto.setTotalPrice(item.getTotalPrice());

            totalAmount = totalAmount.add(item.getTotalPrice());

            items.add(dto);
        }

        cart.setTotalAmount(totalAmount);
        cartRepository.save(cart);

        response.setItems(items);
        response.setTotalAmount(totalAmount);

        return response;
    }

    @Override
    public CartResponse updateCartItem(Long cartItemId, Integer quantity) {

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Cart Item not found"));

        cartItem.setQuantity(quantity);

        cartItem.setTotalPrice(
                cartItem.getFoodItem()
                        .getPrice()
                        .multiply(BigDecimal.valueOf(quantity)));

        cartItemRepository.save(cartItem);

        return getMyCart();
    }

    @Override
    public void removeCartItem(Long cartItemId) {

        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Cart Item not found"));

        cartItemRepository.delete(cartItem);
    }

    @Override
    public void clearCart() {

        User user = getLoggedInUser();

        Cart cart = getOrCreateCart(user);

        cartItemRepository.deleteAll(cart.getCartItems());

        cart.getCartItems().clear();

        cart.setTotalAmount(BigDecimal.ZERO);

        cartRepository.save(cart);
    }
}