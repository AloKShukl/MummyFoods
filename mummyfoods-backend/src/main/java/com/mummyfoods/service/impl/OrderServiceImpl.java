package com.mummyfoods.service.impl;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.mummyfoods.dto.CartResponse;
import com.mummyfoods.dto.OrderItemResponse;
import com.mummyfoods.dto.OrderResponse;
import com.mummyfoods.dto.PlaceOrderResponse;
import com.mummyfoods.entity.Cart;
import com.mummyfoods.entity.CartItem;
import com.mummyfoods.entity.Order;
import com.mummyfoods.entity.OrderItem;
import com.mummyfoods.entity.OrderStatus;
import com.mummyfoods.entity.User;
import com.mummyfoods.exception.ResourceNotFoundException;
import com.mummyfoods.repository.CartItemRepository;
import com.mummyfoods.repository.CartRepository;
import com.mummyfoods.repository.OrderItemRepository;
import com.mummyfoods.repository.OrderRepository;
import com.mummyfoods.repository.UserRepository;
import com.mummyfoods.service.CartService;
import com.mummyfoods.service.OrderService;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final CartService cartService;

    public OrderServiceImpl(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            UserRepository userRepository,
            CartService cartService) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.cartService = cartService;
    }

    private User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }

    @Override
    public PlaceOrderResponse placeOrder() {

        User user = getLoggedInUser();

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Cart not found"));

        if (cart.getCartItems().isEmpty()) {
            throw new IllegalStateException("Cart is empty");
        }

        Order order = new Order();

        order.setUser(user);
        order.setStatus(OrderStatus.PENDING_PAYMENT);
        order.setTotalAmount(cart.getTotalAmount());

        order = orderRepository.save(order);

        for (CartItem cartItem : cart.getCartItems()) {

            OrderItem orderItem = new OrderItem();

            orderItem.setOrder(order);
            orderItem.setFoodItem(cartItem.getFoodItem());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(cartItem.getFoodItem().getPrice());
            orderItem.setTotalPrice(cartItem.getTotalPrice());

            orderItemRepository.save(orderItem);

            order.getOrderItems().add(orderItem);
        }

        orderRepository.save(order);

        cartItemRepository.deleteAll(cart.getCartItems());

        cart.getCartItems().clear();

        cart.setTotalAmount(BigDecimal.ZERO);

        cartRepository.save(cart);

        PlaceOrderResponse response = new PlaceOrderResponse();

        response.setOrderId(order.getId());
        response.setMessage("Order created successfully");
        response.setTotalAmount(order.getTotalAmount());

        return response;
    }

    @Override
    public List<OrderResponse> getMyOrders() {

        User user = getLoggedInUser();

        List<Order> orders =
                orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId());

        List<OrderResponse> responseList = new ArrayList<>();

        for (Order order : orders) {

            OrderResponse response = new OrderResponse();

            response.setOrderId(order.getId());
            response.setTotalAmount(order.getTotalAmount());
            response.setStatus(order.getStatus());
            response.setCreatedAt(order.getCreatedAt());

            List<OrderItemResponse> itemResponses = new ArrayList<>();

            for (OrderItem orderItem : order.getOrderItems()) {

                OrderItemResponse itemResponse = new OrderItemResponse();

                itemResponse.setFoodItemId(orderItem.getFoodItem().getId());
                itemResponse.setFoodName(orderItem.getFoodItem().getName());
                itemResponse.setQuantity(orderItem.getQuantity());
                itemResponse.setPrice(orderItem.getPrice());
                itemResponse.setTotalPrice(orderItem.getTotalPrice());

                itemResponses.add(itemResponse);
            }

            response.setItems(itemResponses);

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public List<OrderResponse> getAllOrders() {

        List<Order> orders =
                orderRepository.findAll(
                        org.springframework.data.domain.Sort.by(
                                org.springframework.data.domain.Sort.Direction.DESC,
                                "createdAt"
                        )
                );

        List<OrderResponse> responseList = new ArrayList<>();

        for (Order order : orders) {

            OrderResponse response = new OrderResponse();

            response.setOrderId(order.getId());
            response.setTotalAmount(order.getTotalAmount());
            response.setStatus(order.getStatus());
            response.setCreatedAt(order.getCreatedAt());

            List<OrderItemResponse> itemResponses = new ArrayList<>();

            for (OrderItem orderItem : order.getOrderItems()) {

                OrderItemResponse itemResponse = new OrderItemResponse();

                itemResponse.setFoodItemId(orderItem.getFoodItem().getId());
                itemResponse.setFoodName(orderItem.getFoodItem().getName());
                itemResponse.setQuantity(orderItem.getQuantity());
                itemResponse.setPrice(orderItem.getPrice());
                itemResponse.setTotalPrice(orderItem.getTotalPrice());

                itemResponses.add(itemResponse);
            }

            response.setItems(itemResponses);

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public OrderResponse getOrderById(Long orderId) {

        User user = getLoggedInUser();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found");
        }

        OrderResponse response = new OrderResponse();

        response.setOrderId(order.getId());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());
        response.setCreatedAt(order.getCreatedAt());

        List<OrderItemResponse> itemResponses = new ArrayList<>();

        for (OrderItem orderItem : order.getOrderItems()) {

            OrderItemResponse itemResponse = new OrderItemResponse();

            itemResponse.setFoodItemId(orderItem.getFoodItem().getId());
            itemResponse.setFoodName(orderItem.getFoodItem().getName());
            itemResponse.setQuantity(orderItem.getQuantity());
            itemResponse.setPrice(orderItem.getPrice());
            itemResponse.setTotalPrice(orderItem.getTotalPrice());

            itemResponses.add(itemResponse);
        }

        response.setItems(itemResponses);

        return response;
    }

    @Override
    public OrderResponse updateOrderStatus(Long orderId, OrderStatus status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Order not found"));

        OrderStatus currentStatus = order.getStatus();

        switch (currentStatus) {

            case PENDING_PAYMENT:

                if (status != OrderStatus.CONFIRMED &&
                    status != OrderStatus.CANCELLED) {

                    throw new IllegalStateException(
                            "Order must be CONFIRMED or CANCELLED first.");
                }

                break;

            case CONFIRMED:

                if (status != OrderStatus.PREPARING &&
                    status != OrderStatus.CANCELLED) {

                    throw new IllegalStateException(
                            "Order must move to PREPARING.");
                }

                break;

            case PREPARING:

                if (status != OrderStatus.READY_FOR_PICKUP &&
                    status != OrderStatus.CANCELLED) {

                    throw new IllegalStateException(
                            "Order must move to READY_FOR_PICKUP.");
                }

                break;

            case READY_FOR_PICKUP:

                if (status != OrderStatus.OUT_FOR_DELIVERY) {

                    throw new IllegalStateException(
                            "Order must move to OUT_FOR_DELIVERY.");
                }

                break;

            case OUT_FOR_DELIVERY:

                if (status != OrderStatus.DELIVERED) {

                    throw new IllegalStateException(
                            "Order must move to DELIVERED.");
                }

                break;

            case DELIVERED:

                throw new IllegalStateException(
                        "Delivered order cannot be updated.");

            case CANCELLED:

                throw new IllegalStateException(
                        "Cancelled order cannot be updated.");

            default:
                break;
        }

        order.setStatus(status);

        order = orderRepository.save(order);

        OrderResponse response = new OrderResponse();

        response.setOrderId(order.getId());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());
        response.setCreatedAt(order.getCreatedAt());

        return response;
    }

    @Override
    public void cancelOrder(Long orderId) {

        User user = getLoggedInUser();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found");
        }

        if (order.getStatus() == OrderStatus.DELIVERED) {

            throw new IllegalStateException(
                    "Delivered order cannot be cancelled");
        }

        order.setStatus(OrderStatus.CANCELLED);

        orderRepository.save(order);
    }

    @Override
    public CartResponse reorder(Long orderId) {

        User user = getLoggedInUser();

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new ResourceNotFoundException("Order not found");
        }

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {

                    Cart newCart = new Cart();

                    newCart.setUser(user);
                    newCart.setTotalAmount(BigDecimal.ZERO);

                    return cartRepository.save(newCart);
                });

        for (OrderItem orderItem : order.getOrderItems()) {

            CartItem cartItem =
                    cartItemRepository.findByCartIdAndFoodItemId(
                            cart.getId(),
                            orderItem.getFoodItem().getId()
                    ).orElse(null);

            if (cartItem == null) {

                cartItem = new CartItem();

                cartItem.setCart(cart);
                cartItem.setFoodItem(orderItem.getFoodItem());
                cartItem.setQuantity(orderItem.getQuantity());

            } else {

                cartItem.setQuantity(
                        cartItem.getQuantity() + orderItem.getQuantity()
                );
            }

            cartItem.setTotalPrice(
                    orderItem.getFoodItem()
                            .getPrice()
                            .multiply(
                                    BigDecimal.valueOf(
                                            cartItem.getQuantity()
                                    )
                            )
            );

            cartItemRepository.save(cartItem);

            if (!cart.getCartItems().contains(cartItem)) {
                cart.getCartItems().add(cartItem);
            }
        }

        cartRepository.save(cart);

        return cartService.getMyCart();
    }
}